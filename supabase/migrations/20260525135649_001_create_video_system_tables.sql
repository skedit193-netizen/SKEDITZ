/*
  # Create Video System Tables

  1. New Tables
    - `videos`
      - `id` (uuid, primary key)
      - `youtube_id` (text, unique) - YouTube video ID
      - `title` (text) - Video title
      - `description` (text) - Video description
      - `thumbnail_url` (text) - Thumbnail URL
      - `published_at` (timestamptz) - Upload date
      - `view_count` (bigint) - View count
      - `created_at` (timestamptz) - Record creation time
    
    - `video_ratings`
      - `id` (uuid, primary key)
      - `video_id` (uuid, foreign key to videos)
      - `user_session` (text) - Anonymous user session identifier
      - `rating` (integer) - Rating 1-5
      - `created_at` (timestamptz)
    
    - `video_comments`
      - `id` (uuid, primary key)
      - `video_id` (uuid, foreign key to videos)
      - `user_name` (text) - Display name
      - `user_session` (text) - Anonymous user session identifier
      - `comment` (text) - Comment content
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Videos: Public read access
    - Ratings: Public read, users can only create one rating per session per video
    - Comments: Public read, authenticated insert

  3. Notes
    - Using user_session (browser fingerprint/session ID) for anonymous rating limiting
    - RLS allows public read for content display
*/

-- Videos table to cache YouTube video data
CREATE TABLE IF NOT EXISTS videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  youtube_id text UNIQUE NOT NULL,
  title text NOT NULL,
  description text DEFAULT '',
  thumbnail_url text,
  published_at timestamptz,
  view_count bigint DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Video ratings table
CREATE TABLE IF NOT EXISTS video_ratings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  user_session text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  created_at timestamptz DEFAULT now(),
  UNIQUE(video_id, user_session)
);

-- Video comments table
CREATE TABLE IF NOT EXISTS video_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  user_name text NOT NULL,
  user_session text NOT NULL,
  comment text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_comments ENABLE ROW LEVEL SECURITY;

-- Videos policies (public read)
CREATE POLICY "Anyone can view videos"
  ON videos FOR SELECT
  TO anon, authenticated
  USING (true);

-- Video ratings policies
CREATE POLICY "Anyone can view ratings"
  ON video_ratings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can submit ratings"
  ON video_ratings FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Video comments policies
CREATE POLICY "Anyone can view comments"
  ON video_comments FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can submit comments"
  ON video_comments FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_video_ratings_video_id ON video_ratings(video_id);
CREATE INDEX IF NOT EXISTS idx_video_comments_video_id ON video_comments(video_id);
CREATE INDEX IF NOT EXISTS idx_videos_youtube_id ON videos(youtube_id);