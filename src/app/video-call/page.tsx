
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Mic, MicOff, Video, VideoOff, PhoneOff, User, AlertTriangle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function VideoCallPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [hasCameraPermission, setHasCameraPermission] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        streamRef.current = stream;
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera and microphone permissions in your browser settings.',
        });
      }
    };

    getCameraPermission();

    return () => {
      // Cleanup: stop media tracks when component unmounts
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [toast]);

  const handleEndCall = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    router.back(); // Go back to the previous page
  };

  const toggleMute = () => {
    if (streamRef.current) {
      streamRef.current.getAudioTracks().forEach(track => {
        track.enabled = !track.enabled;
      });
      setIsMuted(!isMuted);
    }
  };

  const toggleCamera = () => {
    if (streamRef.current) {
      streamRef.current.getVideoTracks().forEach(track => {
        track.enabled = !track.enabled;
      });
      setIsCameraOff(!isCameraOff);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white p-4">
      <div className="relative w-full h-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Remote participant video (placeholder) */}
        <div className="relative md:col-span-2 bg-black rounded-lg overflow-hidden flex items-center justify-center">
            <Avatar className="h-32 w-32">
                <AvatarImage src="https://picsum.photos/seed/remote-user/200/200" />
                <AvatarFallback>RU</AvatarFallback>
            </Avatar>
            <div className="absolute bottom-4 left-4 bg-black/50 p-2 rounded">
                <p>Remote User</p>
            </div>
        </div>

        {/* Local participant video */}
        <div className="relative bg-black rounded-lg overflow-hidden flex items-center justify-center">
          <video ref={videoRef} className={cn("w-full h-full object-cover", isCameraOff && "hidden")} autoPlay muted />
          {isCameraOff && (
            <div className="flex flex-col items-center gap-2">
              <Avatar className="h-24 w-24">
                <AvatarImage src="https://picsum.photos/seed/local-user/200/200" />
                <AvatarFallback>ME</AvatarFallback>
              </Avatar>
              <p>Camera is off</p>
            </div>
          )}
          <div className="absolute bottom-4 left-4 bg-black/50 p-2 rounded">
            <p>You</p>
          </div>
        </div>

      </div>

      {!hasCameraPermission && (
        <Alert variant="destructive" className="absolute top-4 max-w-md">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Permissions Required</AlertTitle>
          <AlertDescription>
            Camera and microphone access is needed for video calls. Please update your browser settings.
          </AlertDescription>
        </Alert>
      )}

      {/* Call controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/50 p-4 rounded-full">
        <Button variant="secondary" size="icon" className="rounded-full h-12 w-12" onClick={toggleMute}>
          {isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
          <span className="sr-only">{isMuted ? 'Unmute' : 'Mute'}</span>
        </Button>
        <Button variant="secondary" size="icon" className="rounded-full h-12 w-12" onClick={toggleCamera}>
          {isCameraOff ? <VideoOff className="h-6 w-6" /> : <Video className="h-6 w-6" />}
          <span className="sr-only">{isCameraOff ? 'Turn Camera On' : 'Turn Camera Off'}</span>
        </Button>
        <Button variant="destructive" size="icon" className="rounded-full h-16 w-16" onClick={handleEndCall}>
          <PhoneOff className="h-8 w-8" />
          <span className="sr-only">End Call</span>
        </Button>
      </div>
    </main>
  );
}
