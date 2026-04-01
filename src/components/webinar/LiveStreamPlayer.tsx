import React, { useEffect, useRef, useState, useCallback } from 'react';
import Hls from 'hls.js';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/stores/authStore';
import { toast } from 'react-hot-toast';
import { Loader2, Radio, Users, MessageSquare, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';

// Mux configuration
const MUX_TOKEN_ID = import.meta.env.VITE_MUX_TOKEN_ID;
const MUX_TOKEN_SECRET = import.meta.env.VITE_MUX_TOKEN_SECRET;

interface LiveStreamPlayerProps {
  webinarId: string;
  playbackId: string;
  streamStatus: 'idle' | 'active' | 'disabled';
  onStreamStart?: () => void;
  onStreamEnd?: () => void;
}

interface ChatMessage {
  id: string;
  user_id: string;
  user_name: string;
  user_avatar?: string;
  message: string;
  created_at: string;
  is_host?: boolean;
}

export const LiveStreamPlayer: React.FC<LiveStreamPlayerProps> = ({
  webinarId,
  playbackId,
  streamStatus,
  onStreamStart,
  onStreamEnd,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { user } = useAuthStore();
  
  const [isLoading, setIsLoading] = useState(true);
  const [viewerCount, setViewerCount] = useState(0);
  const [isLive, setIsLive] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [showChat, setShowChat] = useState(true);
  const [joinedAt] = useState(new Date().toISOString());
  const wsRef = useRef<WebSocket | null>(null);

  // Initialize HLS player
  useEffect(() => {
    if (!videoRef.current || !playbackId) return;

    const video = videoRef.current;
    const streamUrl = `https://stream.mux.com/${playbackId}.m3u8`;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });
      
      hls.loadSource(streamUrl);
      hls.attachMedia(video);
      
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setIsLoading(false);
        video.play().catch(() => {
          // Autoplay blocked
        });
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hls?.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls?.recoverMediaError();
              break;
            default:
              hls?.destroy();
              break;
          }
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = streamUrl;
      video.addEventListener('loadedmetadata', () => {
        setIsLoading(false);
        video.play().catch(() => {});
      });
    }

    return () => {
      hls?.destroy();
    };
  }, [playbackId]);

  // Track viewer and handle stream status
  useEffect(() => {
    if (!webinarId || !user) return;

    // Record attendance
    recordAttendance();

    // Set up Supabase realtime for stream status
    const subscription = supabase
      .channel(`webinar-${webinarId}`)
      .on('broadcast', { event: 'stream_status' }, (payload) => {
        setIsLive(payload.payload.status === 'active');
        if (payload.payload.status === 'active') {
          onStreamStart?.();
        } else {
          onStreamEnd?.();
        }
      })
      .subscribe();

    // Fetch viewer count periodically
    const viewerInterval = setInterval(fetchViewerCount, 30000);
    fetchViewerCount();

    return () => {
      subscription.unsubscribe();
      clearInterval(viewerInterval);
      recordStreamEnd();
    };
  }, [webinarId, user]);

  // WebSocket chat connection
  useEffect(() => {
    if (!webinarId || !user) return;

    // Connect to Supabase realtime for chat
    const chatChannel = supabase
      .channel(`webinar-chat-${webinarId}`)
      .on('broadcast', { event: 'chat_message' }, (payload) => {
        const message = payload.payload as ChatMessage;
        setChatMessages((prev) => [...prev, message]);
        
        // Auto-scroll to bottom
        setTimeout(() => {
          chatContainerRef.current?.scrollTo({
            top: chatContainerRef.current.scrollHeight,
            behavior: 'smooth',
          });
        }, 100);
      })
      .subscribe();

    // Load existing chat messages
    loadChatHistory();

    return () => {
      chatChannel.unsubscribe();
    };
  }, [webinarId, user]);

  const recordAttendance = async () => {
    try {
      await supabase
        .from('webinar_engagement')
        .upsert({
          webinar_id: webinarId,
          user_id: user?.id,
          joined_at: joinedAt,
        }, { onConflict: 'webinar_id,user_id' });
    } catch (error) {
      console.error('Failed to record attendance:', error);
    }
  };

  const recordStreamEnd = async () => {
    try {
      await supabase
        .from('webinar_engagement')
        .update({
          left_at: new Date().toISOString(),
        })
        .eq('webinar_id', webinarId)
        .eq('user_id', user?.id);
    } catch (error) {
      console.error('Failed to record stream end:', error);
    }
  };

  const fetchViewerCount = async () => {
    try {
      const { count } = await supabase
        .from('webinar_engagement')
        .select('*', { count: 'exact' })
        .eq('webinar_id', webinarId)
        .is('left_at', null);

      setViewerCount(count || 0);
    } catch (error) {
      console.error('Failed to fetch viewer count:', error);
    }
  };

  const loadChatHistory = async () => {
    try {
      const { data, error } = await supabase
        .from('webinar_chat_messages')
        .select(`
          *,
          user:users(full_name, avatar_url)
        `)
        .eq('webinar_id', webinarId)
        .order('created_at', { ascending: true })
        .limit(100);

      if (error) throw error;

      const messages = (data || []).map((msg) => ({
        id: msg.id,
        user_id: msg.user_id,
        user_name: msg.user?.full_name || 'Unknown',
        user_avatar: msg.user?.avatar_url,
        message: msg.message,
        created_at: msg.created_at,
        is_host: msg.is_host,
      }));

      setChatMessages(messages);
    } catch (error) {
      console.error('Failed to load chat history:', error);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !user) return;

    try {
      // Save to database
      const { error } = await supabase.from('webinar_chat_messages').insert({
        webinar_id: webinarId,
        user_id: user.id,
        message: newMessage.trim(),
      });

      if (error) throw error;

      // Broadcast to other viewers
      await supabase.channel(`webinar-chat-${webinarId}`).send({
        type: 'broadcast',
        event: 'chat_message',
        payload: {
          id: Math.random().toString(36).substr(2, 9),
          user_id: user.id,
          user_name: user.full_name || 'Anonymous',
          user_avatar: user.avatar_url,
          message: newMessage.trim(),
          created_at: new Date().toISOString(),
        },
      });

      // Update engagement stats
      await supabase.rpc('increment_chat_count', {
        webinar_id: webinarId,
        user_id: user.id,
      });

      setNewMessage('');
    } catch (error) {
      toast.error('Failed to send message');
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex h-full bg-black rounded-lg overflow-hidden">
      {/* Video Player */}
      <div className={`flex-1 relative ${showChat ? 'mr-80' : ''}`}>
        {/* Loading State */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900 z-20">
            <div className="text-center">
              <Loader2 className="w-12 h-12 text-white animate-spin mx-auto mb-4" />
              <p className="text-white font-medium">Loading stream...</p>
            </div>
          </div>
        )}

        {/* Stream Status Overlay */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-3">
          {isLive ? (
            <div className="flex items-center gap-2 bg-red-600 text-white px-3 py-1.5 rounded-full animate-pulse">
              <Radio className="w-4 h-4" />
              <span className="font-semibold text-sm">LIVE</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 bg-gray-800 text-white px-3 py-1.5 rounded-full">
              <span className="text-sm">Stream offline</span>
            </div>
          )}
          
          <div className="flex items-center gap-2 bg-gray-800/80 text-white px-3 py-1.5 rounded-full">
            <Users className="w-4 h-4" />
            <span className="text-sm font-medium">{viewerCount} watching</span>
          </div>
        </div>

        {/* Video Element */}
        <video
          ref={videoRef}
          className="w-full h-full object-contain"
          playsInline
          controls
          muted={false}
        />

        {/* Toggle Chat Button */}
        <button
          onClick={() => setShowChat(!showChat)}
          className="absolute top-4 right-4 z-10 bg-gray-800/80 text-white p-2 rounded-full hover:bg-gray-700 transition-colors"
        >
          <MessageSquare className="w-5 h-5" />
        </button>
      </div>

      {/* Chat Sidebar */}
      {showChat && (
        <div className="absolute right-0 top-0 bottom-0 w-80 bg-white border-l border-gray-200 flex flex-col">
          {/* Chat Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Live Chat
            </h3>
            <button
              onClick={() => setShowChat(false)}
              className="text-gray-500 hover:text-gray-700 lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages */}
          <div
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto p-4 space-y-3"
          >
            {chatMessages.length === 0 ? (
              <p className="text-center text-gray-400 text-sm py-8">
                No messages yet. Say hello!
              </p>
            ) : (
              chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 ${
                    msg.user_id === user?.id ? 'flex-row-reverse' : ''
                  }`}
                >
                  <Avatar
                    src={msg.user_avatar}
                    fallback={msg.user_name[0]}
                    size="xs"
                  />
                  <div
                    className={`max-w-[80%] ${
                      msg.user_id === user?.id ? 'items-end' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-xs font-medium ${
                          msg.is_host
                            ? 'text-red-600'
                            : msg.user_id === user?.id
                            ? 'text-indigo-600'
                            : 'text-gray-600'
                        }`}
                      >
                        {msg.user_name}
                        {msg.is_host && (
                          <span className="ml-1 px-1.5 py-0.5 bg-red-100 text-red-600 rounded text-[10px]">
                            HOST
                          </span>
                        )}
                      </span>
                      <span className="text-[10px] text-gray-400">
                        {formatTime(msg.created_at)}
                      </span>
                    </div>
                    <div
                      className={`px-3 py-2 rounded-lg text-sm ${
                        msg.user_id === user?.id
                          ? 'bg-indigo-500 text-white'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {msg.message}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Chat Input */}
          {user ? (
            <div className="p-4 border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                />
                <Button
                  onClick={sendMessage}
                  disabled={!newMessage.trim()}
                  size="sm"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="p-4 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-500 mb-2">Sign in to chat</p>
              <Button size="sm" variant="outline">Sign In</Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Webinar Broadcast Controls (for hosts)
interface BroadcastControlsProps {
  streamKey: string;
  streamStatus: 'idle' | 'active' | 'disabled';
  onStartStream: () => void;
  onEndStream: () => void;
}

export const BroadcastControls: React.FC<BroadcastControlsProps> = ({
  streamKey,
  streamStatus,
  onStartStream,
  onEndStream,
}) => {
  const [showStreamKey, setShowStreamKey] = useState(false);

  const copyStreamUrl = () => {
    navigator.clipboard.writeText(`rtmps://global-live.mux.com:443/app/${streamKey}`);
    toast.success('Stream URL copied!');
  };

  return (
    <div className="bg-gray-900 text-white p-4 rounded-lg">
      <h3 className="font-semibold mb-4">Broadcast Controls</h3>

      {/* Stream URL */}
      <div className="mb-4">
        <label className="text-sm text-gray-400 mb-1 block">Stream URL</label>
        <div className="flex gap-2">
          <code className="flex-1 bg-gray-800 px-3 py-2 rounded text-sm font-mono truncate">
            rtmps://global-live.mux.com:443/app/
          </code>
          <Button size="sm" variant="secondary" onClick={copyStreamUrl}>
            Copy
          </Button>
        </div>
      </div>

      {/* Stream Key */}
      <div className="mb-4">
        <label className="text-sm text-gray-400 mb-1 block">Stream Key</label>
        <div className="flex gap-2">
          <code className="flex-1 bg-gray-800 px-3 py-2 rounded text-sm font-mono">
            {showStreamKey ? streamKey : '••••••••••••••••'}
          </code>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setShowStreamKey(!showStreamKey)}
          >
            {showStreamKey ? 'Hide' : 'Show'}
          </Button>
        </div>
      </div>

      {/* Stream Controls */}
      <div className="flex gap-3">
        {streamStatus === 'idle' ? (
          <Button onClick={onStartStream} className="flex-1 bg-red-600 hover:bg-red-700">
            <Radio className="w-4 h-4 mr-2" />
            Go Live
          </Button>
        ) : streamStatus === 'active' ? (
          <Button onClick={onEndStream} className="flex-1 bg-gray-600 hover:bg-gray-700">
            End Stream
          </Button>
        ) : (
          <Button disabled className="flex-1">
            Stream Disabled
          </Button>
        )}
      </div>

      {/* OBS Instructions */}
      <div className="mt-4 p-3 bg-gray-800 rounded text-sm text-gray-300">
        <p className="font-medium text-white mb-1">OBS Settings:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Service: Custom</li>
          <li>Server: rtmps://global-live.mux.com:443/app</li>
          <li>Stream Key: (shown above)</li>
        </ul>
      </div>
    </div>
  );
};

export default LiveStreamPlayer;
