import React, { useRef, useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, SkipBack, SkipForward } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface VideoPlayerProps {
  videoUrl: string;
  lessonId: string;
  userId: string;
  courseId: string;
  duration?: number; // in seconds
  onProgress?: (progress: number) => void;
  onComplete?: () => void;
  autoPlay?: boolean;
}

interface VideoProgress {
  watchTimeSeconds: number;
  isCompleted: boolean;
  lastPosition: number;
  completedAt?: string;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoUrl,
  lessonId,
  userId,
  courseId,
  duration,
  onProgress,
  onComplete,
  autoPlay = false,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressSaveInterval = useRef<NodeJS.Timeout | null>(null);
  const lastSavedPosition = useRef<number>(0);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(duration || 0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showControls, setShowControls] = useState(true);
  const [loading, setLoading] = useState(true);
  const [buffered, setBuffered] = useState(0);
  const [savedProgress, setSavedProgress] = useState<VideoProgress | null>(null);

  // Load saved progress on mount
  useEffect(() => {
    loadSavedProgress();
    return () => {
      if (progressSaveInterval.current) {
        clearInterval(progressSaveInterval.current);
      }
    };
  }, [lessonId, userId]);

  const loadSavedProgress = async () => {
    if (!userId || !lessonId) return;

    try {
      // Try to load progress, handling both TEXT and UUID types
      let query = supabase
        .from('lesson_progress')
        .select('*')
        .eq('user_id', userId)
        .eq('lesson_id', lessonId)
        .single();

      const { data, error } = await query;

      if (error && error.code !== 'PGRST116') {
        console.error('Error loading progress:', error);
        return;
      }

      if (data) {
        setSavedProgress(data);
        // Resume from last position (within 5 seconds of end, start from beginning)
        const resumePosition = data.is_completed ? 0 : (data.watch_time_seconds || 0);
        if (videoRef.current && resumePosition > 0 && resumePosition < (videoDuration - 5)) {
          videoRef.current.currentTime = resumePosition;
          setCurrentTime(resumePosition);
        }
      }
    } catch (err) {
      console.error('Failed to load progress:', err);
    }
  };

  const saveProgress = useCallback(async (force = false) => {
    if (!userId || !lessonId || !videoRef.current) return;

    const currentVideoTime = videoRef.current.currentTime;
    const videoDuration = videoRef.current.duration || 1;
    
    // Only save if position changed significantly (5+ seconds) or forced
    if (!force && Math.abs(currentVideoTime - lastSavedPosition.current) < 5) return;

    lastSavedPosition.current = currentVideoTime;

    // Calculate completion (must watch 90% to be considered complete)
    const progressPercentage = (currentVideoTime / videoDuration) * 100;
    const isCompleted = progressPercentage >= 90;

    try {
      // Try to upsert progress, handling potential type mismatches
      const { error } = await supabase
        .from('lesson_progress')
        .upsert({
          user_id: userId,
          lesson_id: lessonId,
          watch_time_seconds: Math.floor(currentVideoTime),
          is_completed: isCompleted,
          completed_at: isCompleted ? new Date().toISOString() : null,
          updated_at: new Date().toISOString(),
        }, {
          onConflict: 'user_id,lesson_id'
        });

      if (error) {
        console.error('Error saving progress:', error);
        // If the error is about column not existing, we'll handle it gracefully
        if (error.message?.includes('column') && error.message?.includes('does not exist')) {
          console.warn('lesson_progress table schema needs to be updated');
        }
        return;
      }

      // Update enrollment progress
      await updateCourseProgress();

      // Callbacks
      onProgress?.(progressPercentage);
      
      if (isCompleted && onComplete) {
        onComplete();
        toast.success('Lesson completed! 🎉');
      }
    } catch (err) {
      console.error('Failed to save progress:', err);
    }
  }, [userId, lessonId, onProgress, onComplete]);

  const updateCourseProgress = async () => {
    if (!userId || !courseId) return;

    try {
      // Get total lessons and completed lessons
      const { data: lessons } = await supabase
        .from('lessons')
        .select('id, modules!inner(course_id)')
        .eq('modules.course_id', courseId);

      const { data: completedLessons } = await supabase
        .from('lesson_progress')
        .select('lesson_id')
        .eq('user_id', userId)
        .eq('is_completed', true)
        .in('lesson_id', lessons?.map(l => l.id) || []);

      const totalLessons = lessons?.length || 0;
      const completedCount = completedLessons?.length || 0;
      const progressPercentage = totalLessons > 0 ? (completedCount / totalLessons) * 100 : 0;

      // Update enrollment
      await supabase
        .from('enrollments')
        .update({
          progress_percentage: progressPercentage,
          completed_at: progressPercentage >= 100 ? new Date().toISOString() : null,
          status: progressPercentage >= 100 ? 'completed' : 'active',
        })
        .eq('user_id', userId)
        .eq('course_id', courseId);
    } catch (err) {
      console.error('Failed to update course progress:', err);
    }
  };

  // Setup periodic progress saving
  useEffect(() => {
    if (isPlaying) {
      progressSaveInterval.current = setInterval(() => {
        saveProgress();
      }, 10000); // Save every 10 seconds while playing
    } else {
      if (progressSaveInterval.current) {
        clearInterval(progressSaveInterval.current);
        saveProgress(true); // Force save when pausing
      }
    }

    return () => {
      if (progressSaveInterval.current) {
        clearInterval(progressSaveInterval.current);
      }
    };
  }, [isPlaying, saveProgress]);

  // Video event handlers
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setBuffered(videoRef.current.buffered.length > 0 
        ? videoRef.current.buffered.end(videoRef.current.buffered.length - 1) 
        : 0);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setVideoDuration(videoRef.current.duration);
      setLoading(false);
    }
  };

  const handleWaiting = () => {
    setLoading(true);
  };

  const handleCanPlay = () => {
    setLoading(false);
    if (autoPlay && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay blocked by browser
      });
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      setIsMuted(newVolume === 0);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!isFullscreen) {
      containerRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
    setIsFullscreen(!isFullscreen);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const skip = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  const changePlaybackRate = () => {
    const rates = [0.5, 0.75, 1, 1.25, 1.5, 2];
    const currentIndex = rates.indexOf(playbackRate);
    const nextRate = rates[(currentIndex + 1) % rates.length];
    
    if (videoRef.current) {
      videoRef.current.playbackRate = nextRate;
    }
    setPlaybackRate(nextRate);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      switch (e.key.toLowerCase()) {
        case ' ':
        case 'k':
          e.preventDefault();
          togglePlay();
          break;
        case 'arrowright':
          skip(10);
          break;
        case 'arrowleft':
          skip(-10);
          break;
        case 'f':
          toggleFullscreen();
          break;
        case 'm':
          toggleMute();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, isFullscreen, isMuted]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-video bg-black rounded-lg overflow-hidden group"
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      <video
        ref={videoRef}
        src={videoUrl}
        className="w-full h-full"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onWaiting={handleWaiting}
        onCanPlay={handleCanPlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          saveProgress(true);
        }}
        playsInline
      />

      {/* Loading spinner */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
        </div>
      )}

      {/* Big play button (center) */}
      {!isPlaying && !loading && (
        <button
          onClick={togglePlay}
          className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors"
        >
          <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
            <Play className="w-8 h-8 text-black ml-1" fill="currentColor" />
          </div>
        </button>
      )}

      {/* Controls overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        {/* Progress bar */}
        <div className="absolute bottom-16 left-4 right-4">
          <div className="relative h-1 bg-white/30 rounded-full cursor-pointer group/progress">
            {/* Buffered bar */}
            <div 
              className="absolute h-full bg-white/40 rounded-full"
              style={{ width: `${(buffered / videoDuration) * 100}%` }}
            />
            {/* Progress bar */}
            <div 
              className="absolute h-full bg-indigo-500 rounded-full"
              style={{ width: `${(currentTime / videoDuration) * 100}%` }}
            />
            {/* Seek input */}
            <input
              type="range"
              min={0}
              max={videoDuration}
              value={currentTime}
              onChange={handleSeek}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            {/* Hover preview */}
            <div className="absolute -top-8 left-0 bg-black/80 px-2 py-1 rounded text-xs text-white opacity-0 group-hover/progress:opacity-100 transition-opacity">
              {formatTime(currentTime)} / {formatTime(videoDuration)}
            </div>
          </div>
        </div>

        {/* Control buttons */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Play/Pause */}
            <button onClick={togglePlay} className="text-white hover:text-indigo-400 transition-colors">
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </button>

            {/* Skip buttons */}
            <button onClick={() => skip(-10)} className="text-white/70 hover:text-white transition-colors">
              <SkipBack className="w-5 h-5" />
            </button>
            <button onClick={() => skip(10)} className="text-white/70 hover:text-white transition-colors">
              <SkipForward className="w-5 h-5" />
            </button>

            {/* Volume */}
            <div className="flex items-center gap-2 group/volume">
              <button onClick={toggleMute} className="text-white hover:text-indigo-400 transition-colors">
                {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.1}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-0 group-hover/volume:w-20 transition-all h-1 bg-white/30 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full"
              />
            </div>

            {/* Time display */}
            <span className="text-white/80 text-sm font-medium">
              {formatTime(currentTime)} / {formatTime(videoDuration)}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Playback rate */}
            <button 
              onClick={changePlaybackRate}
              className="text-white/80 hover:text-white text-sm font-medium px-2 py-1 rounded hover:bg-white/10 transition-colors"
            >
              {playbackRate}x
            </button>

            {/* Fullscreen */}
            <button onClick={toggleFullscreen} className="text-white hover:text-indigo-400 transition-colors">
              <Maximize className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Completion badge */}
      {savedProgress?.is_completed && (
        <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Completed
        </div>
      )}

      {/* Resume prompt */}
      {savedProgress && !savedProgress.is_completed && savedProgress.watch_time_seconds > 10 && currentTime < 5 && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded-lg flex items-center gap-3">
          <span className="text-sm">Resume from {formatTime(savedProgress.watch_time_seconds)}?</span>
          <button 
            onClick={() => {
              if (videoRef.current) {
                videoRef.current.currentTime = savedProgress.watch_time_seconds;
              }
            }}
            className="text-indigo-400 hover:text-indigo-300 text-sm font-medium"
          >
            Resume
          </button>
          <button 
            onClick={() => setSavedProgress(null)}
            className="text-white/60 hover:text-white text-sm"
          >
            Start Over
          </button>
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;
