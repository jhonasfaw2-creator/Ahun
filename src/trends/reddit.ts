/** Reddit rising posts fetcher.
 *  pulls from Reddit's rising endpoint for a subreddit.
 *  API: https://www.reddit.com/r/${subreddit}/rising.json?limit=10
 */

export interface RedditPost {
  title: string;
  score: number;
  url: string;
  subreddit: string;
  author: string | null;
  total_awards: number;
}

/** Fetch rising posts from a subreddit. */
export async function fetchRedditRising(subreddit: string, limit: number = 10): Promise<RedditPost[]> {
  const url = `https://www.reddit.com/r/${subreddit}/rising.json?limit=${limit}`;

  const res = await fetch(url, {
    headers: {
      "User-Agent": "Ahun/1.0 (https://ahun.org; contact@ahun.org)",
      "Accept": "application/json",
    },
  });

  if (!res.ok) {
    console.warn(`[ahun] Reddit rising fetch failed for r/${subreddit}: ${res.status}`);
    return [];
  }

  const data = await res.json();
  const posts = data.data?.children ?? [];

  return posts.map((post: { data: RedditPost }) => post.data) as RedditPost[];
}

/** Get rising posts for multiple subreddits. */
export async function fetchRedditRisingMany(subreddits: string[], limit: number = 5): Promise<Array<{ subreddit: string; posts: RedditPost[] }>> {
  const results: Array<{ subreddit: string; posts: RedditPost[] }> = [];

  for (const sub of subreddits) {
    const posts = await fetchRedditRising(sub, limit);
    results.push({ subreddit: sub, posts });
  }

  return results;
}