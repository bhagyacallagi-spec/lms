import React from 'react';
import { cn } from '@/lib/utils';

interface VideoPlayerProps {
  videoUrl?: string;
  title?: string;
  className?: string;
  onVideoEnd?: () => void;
}

export function VideoPlayer({ videoUrl, title, className, onVideoEnd }: VideoPlayerProps) {
  const getEmbedUrl = (url?: string) => {
    if (!url) return null;
    
    // Extract YouTube video ID
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    
    if (match && match[2].length === 11) {
      return `https://www.youtube.com/embed/${match[2]}`;
    }
    
    return url;
  };
  
  const embedUrl = getEmbedUrl(videoUrl);
  
  if (!embedUrl) {
    return (
      <div className={cn('bg-gray-900 rounded-lg flex items-center justify-center', className)}>
        <div className="text-center text-gray-400 p-8">
          <svg className="mx-auto h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <p className="text-lg font-medium">No video available</p>
          <p className="text-sm mt-2">This lesson doesn&apos;t have a video yet.</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className={cn('relative w-full aspect-video bg-gray-900 rounded-lg overflow-hidden', className)}>
      <iframe
        src={embedUrl}
        title={title || 'Lesson video'}
        className="absolute top-0 left-0 w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        onEnded={onVideoEnd}
      />
    </div>
  );
}
