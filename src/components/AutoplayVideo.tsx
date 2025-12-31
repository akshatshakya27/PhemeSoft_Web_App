import { useEffect, useRef } from 'react';

interface AutoplayVideoProps {
  src: string;
  poster?: string;
  className?: string;
}

export const AutoplayVideo = ({ src, poster, className = '' }: AutoplayVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (videoRef.current) {
          if (entry.isIntersecting) {
            // When video comes into view, play it
            videoRef.current.play().catch(() => {
              // Handle autoplay policy restrictions gracefully
              console.log('Autoplay was prevented');
            });
          } else {
            // When video leaves view, pause it
            videoRef.current.pause();
          }
        }
      },
      {
        threshold: 0.5, // Trigger when 50% of the video is visible
      }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  return (
    <div className={`relative w-full h-full rounded-3xl overflow-hidden shadow-brand-lg ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        className="w-full h-full object-cover"
        loop
        playsInline
        controls
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent pointer-events-none" />
    </div>
  );
};
