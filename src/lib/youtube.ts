const YOUTUBE_API_KEY = 'AIzaSyCfqtiXcQlW5ejYjn4vmsnRHb1bgqEA1T4';
const CHANNEL_HANDLE = '@skeditz1110';

export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  viewCount: number;
}

// Get channel ID from handle using YouTube API
async function getChannelId(): Promise<string | null> {
  try {
    // Use the search endpoint to find the channel by handle
    const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&q=${encodeURIComponent(CHANNEL_HANDLE)}&key=${YOUTUBE_API_KEY}`;

    const response = await fetch(searchUrl);
    const data = await response.json();

    console.log('YouTube Search Response:', data);

    if (data.error) {
      console.error('YouTube API Error:', data.error);
      return null;
    }

    if (data.items && data.items.length > 0) {
      // The channel ID is in the snippet
      return data.items[0].snippet.channelId;
    }

    return null;
  } catch (error) {
    console.error('Error fetching channel ID:', error);
    return null;
  }
}

export async function fetchChannelVideos(maxResults: number = 12): Promise<YouTubeVideo[]> {
  try {
    // First get the channel ID
    console.log('Fetching channel ID for:', CHANNEL_HANDLE);
    const channelId = await getChannelId();

    if (!channelId) {
      console.error('Could not find channel - falling back to direct channel lookup');
      return [];
    }

    console.log('Found channel ID:', channelId);

    // Get uploads playlist ID
    const channelResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/channels?part=contentDetails,snippet&id=${channelId}&key=${YOUTUBE_API_KEY}`
    );
    const channelData = await channelResponse.json();

    console.log('Channel data:', channelData);

    if (!channelData.items || channelData.items.length === 0) {
      console.error('No channel items found');
      return [];
    }

    const uploadsPlaylistId = channelData.items[0].contentDetails.relatedPlaylists.uploads;
    console.log('Uploads playlist ID:', uploadsPlaylistId);

    // Get videos from uploads playlist
    const playlistResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&playlistId=${uploadsPlaylistId}&maxResults=${maxResults}&key=${YOUTUBE_API_KEY}`
    );
    const playlistData = await playlistResponse.json();

    console.log('Playlist data:', playlistData);

    if (!playlistData.items || playlistData.items.length === 0) {
      console.error('No playlist items found');
      return [];
    }

    // Get video IDs for statistics
    const videoIds = playlistData.items.map((item: any) => item.contentDetails.videoId).join(',');

    const videosResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=statistics,contentDetails&id=${videoIds}&key=${YOUTUBE_API_KEY}`
    );
    const videosData = await videosResponse.json();

    // Create a map of video stats
    const statsMap = new Map();
    if (videosData.items) {
      videosData.items.forEach((item: any) => {
        statsMap.set(item.id, item.statistics);
      });
    }

    const videos = playlistData.items.map((item: any) => ({
      id: item.contentDetails.videoId,
      title: item.snippet.title,
      description: item.snippet.description || '',
      thumbnail: item.snippet.thumbnails.maxres?.url ||
                 item.snippet.thumbnails.high?.url ||
                 item.snippet.thumbnails.medium?.url ||
                 item.snippet.thumbnails.default?.url,
      publishedAt: item.snippet.publishedAt,
      viewCount: parseInt(statsMap.get(item.contentDetails.videoId)?.viewCount || '0'),
    }));

    console.log('Fetched videos:', videos.length);
    return videos;
  } catch (error) {
    console.error('Error fetching videos:', error);
    return [];
  }
}
