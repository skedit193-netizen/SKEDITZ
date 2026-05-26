export interface Video {
  id: string;
  youtube_id: string;
  title: string;
  description: string;
  thumbnail_url: string;
  published_at: string;
  view_count: number;
  created_at: string;
}

export interface VideoRating {
  id: string;
  video_id: string;
  user_session: string;
  rating: number;
  created_at: string;
}

export interface VideoComment {
  id: string;
  video_id: string;
  user_name: string;
  user_session: string;
  comment: string;
  created_at: string;
}

export interface VideoWithStats {
  id: string;
  title: string;
  thumbnail: string;
  viewCount: number;
  publishedAt: string;
  description: string;
  averageRating?: number;
  totalRatings?: number;
  comments?: VideoComment[];
  userRating?: number;
}
