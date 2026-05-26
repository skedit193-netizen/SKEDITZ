import { useState, useEffect } from 'react';
import { Play, Monitor, Zap, BookOpen, Download, TrendingUp } from 'lucide-react';
import { VideoCard } from '../components/VideoCard';
import { VideoPlayerModal } from '../components/VideoPlayerModal';
import { fetchChannelVideos, YouTubeVideo } from '../lib/youtube';
import { supabase, getUserSession } from '../lib/supabase';
import { VideoWithStats } from '../types/database';

export function HomePage() {
  const [videos, setVideos] = useState<VideoWithStats[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<VideoWithStats | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    try {
      setLoading(true);
      const youtubeVideos = await fetchChannelVideos(12);

      if (youtubeVideos.length === 0) {
        setError('No videos found. Check back soon!');
        setLoading(false);
        return;
      }

      // Fetch ratings and comments for each video
      const videosWithStats: VideoWithStats[] = await Promise.all(
        youtubeVideos.map(async (video) => {
          // Check if video has ratings in database
          const { data: videoData } = await supabase
            .from('videos')
            .select('id')
            .eq('youtube_id', video.id)
            .maybeSingle();

          let averageRating = 0;
          let totalRatings = 0;
          let userRating = 0;

          if (videoData) {
            const { data: ratings } = await supabase
              .from('video_ratings')
              .select('rating, user_session')
              .eq('video_id', videoData.id);

            if (ratings && ratings.length > 0) {
              totalRatings = ratings.length;
              averageRating = ratings.reduce((sum, r) => sum + r.rating, 0) / totalRatings;
              const sessionId = getUserSession();
              const userRatingRecord = ratings.find(r => r.user_session === sessionId);
              if (userRatingRecord) {
                userRating = userRatingRecord.rating;
              }
            }
          }

          return {
            id: video.id,
            title: video.title,
            thumbnail: video.thumbnail,
            viewCount: video.viewCount,
            publishedAt: video.publishedAt,
            description: video.description,
            averageRating,
            totalRatings,
            userRating,
          };
        })
      );

      setVideos(videosWithStats);
    } catch (err) {
      console.error('Error loading videos:', err);
      setError('Failed to load videos. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleWatchNow = (video: VideoWithStats) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
  };

  const features = [
    {
      icon: BookOpen,
      title: 'Editing Tutorials',
      description: 'Step-by-step guides for video editing',
    },
    {
      icon: Zap,
      title: 'Pro Tips & Tricks',
      description: 'Professional editing shortcuts',
    },
    {
      icon: Download,
      title: 'Free Presets',
      description: 'Download premium editing presets',
    },
    {
      icon: TrendingUp,
      title: 'Latest Trends',
      description: 'Stay updated with editing trends',
    },
  ];

  return (
    <div className="min-h-screen bg-cyber-darker relative">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-teal/5 rounded-full blur-3xl animate-pulse-slow animation-delay-2000" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-cyber-cyan/5 via-transparent to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center space-y-8">
            {/* Logo Badge */}
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-cyber-dark/50 border border-cyber-cyan/30 backdrop-blur-sm animate-float">
              <Monitor className="w-5 h-5 text-cyber-cyan animate-pulse" />
              <span className="text-sm font-medium text-cyber-cyan">Premium Video Editing Tutorials</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-8xl font-display font-bold tracking-tight">
                <span className="text-white">SK</span>
                <span className="gradient-text">EDITZ</span>
              </h1>
              <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-400 leading-relaxed">
                Master the art of video editing with professional tutorials,
                tips, tricks, and free presets. Transform your videos into masterpieces.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#videos"
                className="cyber-button flex items-center gap-2 text-lg"
              >
                <Play className="w-5 h-5" />
                Watch Tutorials
              </a>
              <a
                href="https://youtube.com/@skeditz1110"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-transparent border-2 border-cyber-cyan/50 text-cyber-cyan font-semibold rounded-lg hover:bg-cyber-cyan/10 hover:border-cyber-cyan transition-all duration-300 flex items-center gap-2"
              >
                Subscribe on YouTube
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-12 max-w-3xl mx-auto">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-cyber-dark/30 border border-cyber-cyan/10 hover:border-cyber-cyan/30 transition-all duration-300"
                >
                  <feature.icon className="w-8 h-8 mx-auto mb-2 text-cyber-cyan" />
                  <h3 className="text-sm font-semibold text-white">{feature.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs text-gray-500">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-cyber-cyan/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-cyber-cyan rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section id="videos" className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
              Latest <span className="gradient-text">Tutorials</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Watch our latest video editing tutorials and level up your editing skills
            </p>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-16 h-16 border-4 border-cyber-cyan/20 border-t-cyber-cyan rounded-full animate-spin mb-4" />
              <p className="text-gray-400">Loading videos...</p>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-cyber-cyan/10 flex items-center justify-center">
                <Play className="w-10 h-10 text-cyber-cyan" />
              </div>
              <p className="text-gray-400 text-lg">{error}</p>
              <button
                onClick={loadVideos}
                className="mt-4 px-6 py-2 bg-cyber-cyan/20 text-cyber-cyan rounded-lg hover:bg-cyber-cyan/30 transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Videos Grid */}
          {!loading && !error && videos.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {videos.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onWatchNow={() => handleWatchNow(video)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Video Player Modal */}
      <VideoPlayerModal
        video={selectedVideo}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedVideo(null);
        }}
      />
    </div>
  );
}
