import { useEffect, useRef } from 'react';
import RFB from '@novnc/novnc/lib/rfb';

interface VncViewerProps {
  url: string;
}

export function VncViewer({ url }: VncViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rfbRef = useRef<RFB | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    try {
      rfbRef.current = new RFB(containerRef.current, url);

      if (rfbRef.current) {
        rfbRef.current.scaleViewport = true;
        rfbRef.current.resizeSession = true;
      }

    } catch (e) {
      console.error("Failed to connect to VNC:", e);
    }

    return () => {
      if (rfbRef.current) {
        rfbRef.current.disconnect();
      }
    };
  }, [url]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full bg-black/50 overflow-hidden flex items-center justify-center relative z-0"
    >
      {/* Fallback styling for when VNC isn't connected */}
      <div className="absolute inset-0 scanline opacity-20 pointer-events-none z-10"></div>
    </div>
  );
}
