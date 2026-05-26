import { useState } from 'react';
import { Play, Eye, Calendar, Star } from 'lucide-react';
import { VideoWithStats } from '../types/database';

interface VideoCardProps {
  video: VideoWithStats;
  onWatchNow: () => void;
}

export function VideoCard({ video, onWatchNow }: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatViewCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <div
      className="video-card group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onWatchNow}
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={video.thumbnail}
          alt={video.title}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
          loading="lazy"
        />

        {/* Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-300 ${
          isHovered ? 'opacity-80' : 'opacity-60'
        }`} />

        {/* Play Button */}
        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
          isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
        }`}>
          <div className="w-16 h-16 rounded-full bg-cyber-cyan/90 flex items-center justify-center backdrop-blur-sm animate-glow">
            <Play className="w-8 h-8 text-cyber-dark fill-current ml-1" />
          </div>
        </div>

        {/* Duration Badge */}
        <div className="absolute top-3 right-3 px-2 py-1 rounded bg-black/70 backdrop-blur-sm text-xs font-medium text-white border border-cyber-cyan/30">
          HD
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <h3 className="text-white font-medium leading-snug line-clamp-2 group-hover:text-cyber-cyan transition-colors duration-300">
          {video.title}
        </h3>

        {/* Stats Row */}
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            <span>{formatViewCount(video.viewCount)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(video.publishedAt)}</span>
          </div>
        </div>

        {/* Rating */}
        {video.averageRating !== undefined && video.totalRatings !== undefined && (
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${
                    star <= Math.round(video.averageRating || 0)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-600'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">
              ({video.totalRatings})
            </span>
          </div>
        )}

        {/* Watch Now Button */}
        <button
          className={`w-full py-2.5 px-4 bg-gradient-to-r from-cyber-cyan/20 to-cyber-teal/20 border border-cyber-cyan/50 rounded-lg font-medium text-cyber-cyan transition-all duration-300 ${
            isHovered
              ? 'bg-gradient-to-r from-cyber-cyan to-cyber-teal text-cyber-dark shadow-lg shadow-cyber-cyan/30'
              : ''
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onWatchNow();
          }}
        >
          Watch Now
        </button>
      </div>
    </div>
  );
}
