import { useState, useEffect } from 'react';
import { X, Star, Send, User, MessageCircle } from 'lucide-react';
import { supabase, getUserSession } from '../lib/supabase';
import { VideoWithStats, VideoComment } from '../types/database';

interface VideoPlayerModalProps {
  video: VideoWithStats | null;
  isOpen: boolean;
  onClose: () => void;
}

export function VideoPlayerModal({ video, isOpen, onClose }: VideoPlayerModalProps) {
  const [userRating, setUserRating] = useState<number>(0);
  const [averageRating, setAverageRating] = useState<number>(0);
  const [totalRatings, setTotalRatings] = useState<number>(0);
  const [comments, setComments] = useState<VideoComment[]>([]);
  const [newComment, setNewComment] = useState<string>('');
  const [userName, setUserName] = useState<string>('');
  const [hasRated, setHasRated] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (video && isOpen) {
      fetchRatingsAndComments();
    }
  }, [video, isOpen]);

  const fetchRatingsAndComments = async () => {
    if (!video) return;

    const sessionId = getUserSession();

    // Fetch ratings
    const { data: ratings } = await supabase
      .from('video_ratings')
      .select('rating, user_session')
      .eq('video_id', video.id);

    if (ratings && ratings.length > 0) {
      const total = ratings.length;
      const avg = ratings.reduce((sum, r) => sum + r.rating, 0) / total;
      setAverageRating(Math.round(avg * 10) / 10);
      setTotalRatings(total);

      const userRatingRecord = ratings.find(r => r.user_session === sessionId);
      if (userRatingRecord) {
        setUserRating(userRatingRecord.rating);
        setHasRated(true);
      }
    }

    // Fetch comments
    const { data: commentsData } = await supabase
      .from('video_comments')
      .select('*')
      .eq('video_id', video.id)
      .order('created_at', { ascending: false });

    if (commentsData) {
      setComments(commentsData);
    }
  };

  const handleRating = async (rating: number) => {
    if (!video || hasRated || loading) return;

    setLoading(true);
    const sessionId = getUserSession();

    // First ensure video exists in database
    await supabase.from('videos').upsert({
      id: video.id,
      youtube_id: video.id,
      title: video.title,
      description: video.description,
      thumbnail_url: video.thumbnail,
      published_at: video.publishedAt,
      view_count: video.viewCount,
    }, { onConflict: 'youtube_id' });

    // Submit rating
    const { error } = await supabase
      .from('video_ratings')
      .insert({
        video_id: video.id,
        user_session: sessionId,
        rating,
      });

    if (!error) {
      setUserRating(rating);
      setHasRated(true);
      fetchRatingsAndComments();
    }
    setLoading(false);
  };

  const handleSubmitComment = async () => {
    if (!video || !newComment.trim() || !userName.trim() || loading) return;

    setLoading(true);
    const sessionId = getUserSession();

    // Ensure video exists
    await supabase.from('videos').upsert({
      id: video.id,
      youtube_id: video.id,
      title: video.title,
      description: video.description,
      thumbnail_url: video.thumbnail,
      published_at: video.publishedAt,
      view_count: video.viewCount,
    }, { onConflict: 'youtube_id' });

    const { error } = await supabase
      .from('video_comments')
      .insert({
        video_id: video.id,
        user_name: userName,
        user_session: sessionId,
        comment: newComment.trim(),
      });

    if (!error) {
      setNewComment('');
      fetchRatingsAndComments();
    }
    setLoading(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (!isOpen || !video) return null;

  return (
    <div className="modal-backdrop flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div
        className="modal-content w-full max-w-5xl max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-cyber-dark/80 backdrop-blur-sm border border-cyber-cyan/30 flex items-center justify-center text-gray-400 hover:text-cyber-cyan hover:border-cyber-cyan transition-all duration-300"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid lg:grid-cols-5 gap-0">
          {/* Video Player Section */}
          <div className="lg:col-span-3">
            {/* YouTube Embed */}
            <div className="aspect-video bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
                title={video.title}
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Video Info */}
            <div className="p-5 space-y-4">
              <h2 className="text-xl font-semibold text-white leading-snug">
                {video.title}
              </h2>

              {/* Rating Section */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400">Rate this video:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-6 h-6 cursor-pointer transition-all duration-200 ${
                          star <= userRating
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-600 hover:text-yellow-400'
                        } ${hasRated ? 'cursor-default' : ''}`}
                        onClick={() => !hasRated && handleRating(star)}
                      />
                    ))}
                  </div>
                </div>
                <div className="text-sm text-gray-400">
                  {totalRatings > 0 && (
                    <span>
                      {averageRating.toFixed(1)} / 5 ({totalRatings} ratings)
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="lg:col-span-2 border-l border-cyber-cyan/20 bg-cyber-darker/50 flex flex-col max-h-[50vh] lg:max-h-[70vh]">
            <div className="p-4 border-b border-cyber-cyan/20">
              <div className="flex items-center gap-2 text-cyber-cyan">
                <MessageCircle className="w-5 h-5" />
                <h3 className="font-semibold">Comments ({comments.length})</h3>
              </div>
            </div>

            {/* Comments List */}
            <div className="flex-1 overflow-y-auto scrollbar-cyber p-4 space-y-4">
              {comments.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  No comments yet. Be the first to comment!
                </p>
              ) : (
                comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="p-3 rounded-lg bg-cyber-dark/50 border border-white/5 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyber-cyan/30 to-cyber-teal/30 flex items-center justify-center">
                        <User className="w-4 h-4 text-cyber-cyan" />
                      </div>
                      <div>
                        <span className="text-sm font-medium text-white">
                          {comment.user_name}
                        </span>
                        <p className="text-xs text-gray-500">
                          {formatDate(comment.created_at)}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-300 pl-10">{comment.comment}</p>
                  </div>
                ))
              )}
            </div>

            {/* Comment Input */}
            <div className="p-4 border-t border-cyber-cyan/20 space-y-3">
              <input
                type="text"
                placeholder="Your name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-4 py-2.5 bg-cyber-dark/50 border border-cyber-cyan/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyber-cyan/50 transition-colors"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmitComment()}
                  className="flex-1 px-4 py-2.5 bg-cyber-dark/50 border border-cyber-cyan/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyber-cyan/50 transition-colors"
                />
                <button
                  onClick={handleSubmitComment}
                  disabled={!newComment.trim() || !userName.trim() || loading}
                  className="px-4 py-2.5 bg-cyber-cyan/20 border border-cyber-cyan/50 rounded-lg text-cyber-cyan hover:bg-cyber-cyan hover:text-cyber-dark transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
