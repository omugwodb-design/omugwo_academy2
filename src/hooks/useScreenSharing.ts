import { useState, useCallback, useRef } from 'react';
import { toast } from 'react-hot-toast';

export function useScreenSharing() {
  const [isSharing, setIsSharing] = useState(false);
  const [shareType, setShareType] = useState<'screen' | 'window' | 'tab' | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startSharing = useCallback(async (
    type: 'screen' | 'window' | 'tab' = 'screen'
  ): Promise<MediaStream | null> => {
    try {
      const constraints: DisplayMediaStreamOptions = {
        video: {
          cursor: 'always',
          displaySurface: type,
        } as any,
        audio: false,
      };

      const stream = await navigator.mediaDevices.getDisplayMedia(constraints);
      streamRef.current = stream;
      setIsSharing(true);
      setShareType(type);

      // Handle user stopping share via browser UI
      stream.getVideoTracks()[0].onended = () => {
        stopSharing();
      };

      toast.success('Screen sharing started');
      return stream;
    } catch (err) {
      console.error('Error starting screen share:', err);
      toast.error('Failed to start screen sharing');
      return null;
    }
  }, []);

  const stopSharing = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsSharing(false);
    setShareType(null);
    toast.success('Screen sharing stopped');
  }, []);

  const getVideoElement = useCallback((): HTMLVideoElement | null => {
    if (!streamRef.current) return null;

    const video = document.createElement('video');
    video.srcObject = streamRef.current;
    video.autoplay = true;
    video.muted = true;
    return video;
  }, []);

  return {
    isSharing,
    shareType,
    startSharing,
    stopSharing,
    getVideoElement,
    stream: streamRef.current,
  };
}
