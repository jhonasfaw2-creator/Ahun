/**
 * Built-in topic packs.
 *
 * A topic is just a named list of sources. Anyone can add a pack: append an entry here
 * (or open a pull request). Feed URLs change over time, so run `npm run verify-sources`
 * to check every feed from your own machine; sources that keep failing pause themselves.
 *
 * Source `type` labels describe ownership/format only:
 *   wire | public (public broadcaster) | state | government | independent | blog | community | video
 */

export type SourceType = "wire" | "public" | "state" | "government" | "independent" | "blog" | "community" | "video";
export type SourceKind = "rss" | "youtube" | "hackernews" | "reddit" | "gdelt" | "telegram" | "bluesky" | "mastodon";

export interface PackSource {
  /** Stable key, unique within the topic. Never change it once shipped. */
  key: string;
  name: string;
  url: string;
  kind?: SourceKind;
  site?: string;
  /** ISO 3166-1 alpha-2 */
  country: string;
  type: SourceType;
  weight?: number;
  config?: Record<string, unknown>;
}

export interface PackTopic {
  id: string;
  name: string;
  description: string;
  sources: PackSource[];
}

const yt = (id: string) => `https://www.youtube.com/feeds/videos.xml?channel_id=${id}`;
const reddit = (sub: string) => `https://www.reddit.com/r/${sub}/top/.rss?t=day`;
const HN = "https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=60";

export const TOPIC_PACKS: PackTopic[] = [
  {
    id: "world",
    name: "World",
    description: "Top international news from outlets around the world.",
    sources: [
      { key: "bbc", name: "BBC News", url: "https://feeds.bbci.co.uk/news/world/rss.xml", site: "https://www.bbc.com/news", country: "GB", type: "public", weight: 1.2 },
      { key: "guardian", name: "The Guardian", url: "https://www.theguardian.com/world/rss", site: "https://www.theguardian.com", country: "GB", type: "independent" },
      { key: "npr", name: "NPR", url: "https://feeds.npr.org/1001/rss.xml", site: "https://www.npr.org", country: "US", type: "public" },
      { key: "aljazeera", name: "Al Jazeera", url: "https://www.aljazeera.com/xml/rss/all.xml", site: "https://www.aljazeera.com", country: "QA", type: "state" },
      { key: "dw", name: "DW", url: "https://rss.dw.com/xml/rss-en-world", site: "https://www.dw.com", country: "DE", type: "public" },
      { key: "france24", name: "France 24", url: "https://www.france24.com/en/rss", site: "https://www.france24.com", country: "FR", type: "state" },
      { key: "sky", name: "Sky News", url: "https://feeds.skynews.com/feeds/rss/world.xml", site: "https://news.sky.com", country: "GB", type: "independent" },
      { key: "africanews", name: "Africanews", url: "https://www.africanews.com/feed/rss", site: "https://www.africanews.com", country: "FR", type: "independent" },
      { key: "aljazeera-yt", name: "Al Jazeera English (YouTube)", url: yt("UCNye-wNBqNL5ZzHSJj3l8Bg"), kind: "youtube", country: "QA", type: "video", weight: 0.9 },
      { key: "dw-yt", name: "DW News (YouTube)", url: yt("UCknLrEdhRCp1aegoMqRaCZg"), kind: "youtube", country: "DE", type: "video", weight: 0.9 },
      // GDELT-filtered global news (event signal)
      { key: "gdelt", name: "GDELT Global News", url: "https://api.gdeltproject.org/api/v2/doc/doc?queries=THEME:news&mode=Artlist&lang=en-US&format=rss", country: "US", type: "wire", weight: 1.0 },
      // Bluesky
      { key: "bsky", name: "Bluesky", url: "https://bsky.app/feed", country: "US", type: "community", weight: 0.8 },
      // Mastodon
      { key: "mstdn", name: "Mastodon", url: "https://mastodon.social/@news", country: "US", type: "community", weight: 0.8 },
    ],
  },
  {
    id: "politics",
    name: "Politics",
    description: "Politics and government, read across a wide range of outlets.",
    sources: [
      { key: "bbc", name: "BBC Politics", url: "https://feeds.bbci.co.uk/news/politics/rss.xml", country: "GB", type: "public", weight: 1.2 },
      { key: "guardian", name: "The Guardian (US politics)", url: "https://www.theguardian.com/us-news/us-politics/rss", country: "GB", type: "independent" },
      { key: "npr", name: "NPR Politics", url: "https://feeds.npr.org/1014/rss.xml", country: "US", type: "public" },
      { key: "politico", name: "Politico", url: "https://rss.politico.com/politics-news.xml", country: "US", type: "independent" },
      { key: "thehill", name: "The Hill", url: "https://thehill.com/feed/", country: "US", type: "independent" },
      { key: "vox", name: "Vox", url: "https://www.vox.com/rss/index.xml", country: "US", type: "independent" },
      { key: "fox", name: "Fox News Politics", url: "https://moxie.foxnews.com/google-publisher/politics.xml", country: "US", type: "independent" },
      { key: "nationalreview", name: "National Review", url: "https://www.nationalreview.com/feed/", country: "US", type: "independent" },
      { key: "reason", name: "Reason", url: "https://reason.com/feed/", country: "US", type: "independent" },
      { key: "dw", name: "DW (Europe)", url: "https://rss.dw.com/xml/rss-en-eu", country: "DE", type: "public" },
    ],
  },
  {
    id: "business",
    name: "Business",
    description: "Markets, companies and the economy.",
    sources: [
      { key: "bbc", name: "BBC Business", url: "https://feeds.bbci.co.uk/news/business/rss.xml", country: "GB", type: "public", weight: 1.2 },
      { key: "cnbc", name: "CNBC", url: "https://www.cnbc.com/id/10001147/device/rss/rss.html", country: "US", type: "independent" },
      { key: "guardian", name: "The Guardian Business", url: "https://www.theguardian.com/uk/business/rss", country: "GB", type: "independent" },
      { key: "npr", name: "NPR Business", url: "https://feeds.npr.org/1006/rss.xml", country: "US", type: "public" },
      { key: "marketwatch", name: "MarketWatch", url: "https://feeds.content.dowjones.io/public/rss/mw_topstories", country: "US", type: "independent" },
      { key: "fortune", name: "Fortune", url: "https://fortune.com/feed/", country: "US", type: "independent" },
      { key: "bi", name: "Business Insider", url: "https://feeds.businessinsider.com/custom/all", country: "US", type: "independent" },
      { key: "dw", name: "DW Business", url: "https://rss.dw.com/xml/rss-en-bus", country: "DE", type: "public" },
    ],
  },
  {
    id: "technology",
    name: "Technology",
    description: "Gadgets, software, the internet and the tech industry.",
    sources: [
      { key: "hn", name: "Hacker News", url: HN, kind: "hackernews", site: "https://news.ycombinator.com", country: "US", type: "community", config: { minPoints: 100 } },
      { key: "verge", name: "The Verge", url: "https://www.theverge.com/rss/index.xml", country: "US", type: "independent" },
      { key: "ars", name: "Ars Technica", url: "https://feeds.arstechnica.com/arstechnica/index", country: "US", type: "independent", weight: 1.1 },
      { key: "techcrunch", name: "TechCrunch", url: "https://techcrunch.com/feed/", country: "US", type: "independent" },
      { key: "wired", name: "WIRED", url: "https://www.wired.com/feed/rss", country: "US", type: "independent" },
      { key: "bbc", name: "BBC Technology", url: "https://feeds.bbci.co.uk/news/technology/rss.xml", country: "GB", type: "public", weight: 1.2 },
      { key: "engadget", name: "Engadget", url: "https://www.engadget.com/rss.xml", country: "US", type: "independent" },
      { key: "techmeme", name: "Techmeme", url: "https://www.techmeme.com/feed.xml", country: "US", type: "independent" },
      { key: "mittr", name: "MIT Technology Review", url: "https://www.technologyreview.com/feed/", country: "US", type: "independent" },
      { key: "r-technology", name: "r/technology", url: reddit("technology"), kind: "reddit", country: "US", type: "community", weight: 0.8 },
      { key: "mkbhd", name: "MKBHD (YouTube)", url: yt("UCBJycsmduvYEL83R_U4JriQ"), kind: "youtube", country: "US", type: "video", weight: 0.9 },
    ],
  },
  {
    id: "ai",
    name: "AI",
    description: "Artificial intelligence research, products and policy.",
    sources: [
      { key: "mittr", name: "MIT Technology Review (AI)", url: "https://www.technologyreview.com/topic/artificial-intelligence/feed", country: "US", type: "independent" },
      { key: "verge", name: "The Verge (AI)", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml", country: "US", type: "independent" },
      { key: "techcrunch", name: "TechCrunch (AI)", url: "https://techcrunch.com/category/artificial-intelligence/feed/", country: "US", type: "independent" },
      { key: "ars", name: "Ars Technica (AI)", url: "https://arstechnica.com/ai/feed/", country: "US", type: "independent" },
      { key: "openai", name: "OpenAI", url: "https://openai.com/news/rss.xml", country: "US", type: "blog", weight: 0.9 },
      { key: "deepmind", name: "Google DeepMind", url: "https://deepmind.google/blog/rss.xml", country: "US", type: "blog", weight: 0.9 },
      { key: "huggingface", name: "Hugging Face", url: "https://huggingface.co/blog/feed.xml", country: "US", type: "blog", weight: 0.9 },
      { key: "importai", name: "Import AI", url: "https://importai.substack.com/feed", country: "US", type: "blog", weight: 0.9 },
      { key: "r-ml", name: "r/MachineLearning", url: reddit("MachineLearning"), kind: "reddit", country: "US", type: "community", weight: 0.8 },
      { key: "r-localllama", name: "r/LocalLLaMA", url: reddit("LocalLLaMA"), kind: "reddit", country: "US", type: "community", weight: 0.8 },
    ],
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    description: "Breaches, vulnerabilities, threat research and security news.",
    sources: [
      { key: "krebs", name: "Krebs on Security", url: "https://krebsonsecurity.com/feed/", country: "US", type: "blog", weight: 1.1 },
      { key: "bleeping", name: "BleepingComputer", url: "https://www.bleepingcomputer.com/feed/", country: "US", type: "independent", weight: 1.1 },
      { key: "thn", name: "The Hacker News", url: "https://feeds.feedburner.com/TheHackersNews", country: "IN", type: "independent" },
      { key: "darkreading", name: "Dark Reading", url: "https://www.darkreading.com/rss.xml", country: "US", type: "independent" },
      { key: "securityweek", name: "SecurityWeek", url: "https://www.securityweek.com/feed/", country: "US", type: "independent" },
      { key: "ars-security", name: "Ars Technica (Security)", url: "https://arstechnica.com/security/feed/", country: "US", type: "independent" },
      { key: "schneier", name: "Schneier on Security", url: "https://www.schneier.com/feed/atom/", country: "US", type: "blog", weight: 0.9 },
      { key: "cisa", name: "CISA Advisories", url: "https://www.cisa.gov/cybersecurity-advisories/all.xml", country: "US", type: "government", weight: 1.1 },
      { key: "projectzero", name: "Google Project Zero", url: "https://googleprojectzero.blogspot.com/feeds/posts/default", country: "US", type: "blog", weight: 0.9 },
      { key: "r-netsec", name: "r/netsec", url: reddit("netsec"), kind: "reddit", country: "US", type: "community", weight: 0.8 },
      { key: "networkchuck", name: "NetworkChuck (YouTube)", url: yt("UC9x0AN7BWHpCDHSm9NiJFJQ"), kind: "youtube", country: "US", type: "video", weight: 0.8 },
    ],
  },
  {
    id: "dev",
    name: "Software Dev",
    description: "Programming, tooling, engineering practice and open source.",
    sources: [
      { key: "lobsters", name: "Lobsters", url: "https://lobste.rs/rss", country: "US", type: "community" },
      { key: "devto", name: "DEV Community", url: "https://dev.to/feed", country: "US", type: "community", weight: 0.8 },
      { key: "github", name: "GitHub Blog", url: "https://github.blog/feed/", country: "US", type: "blog" },
      { key: "stackoverflow", name: "Stack Overflow Blog", url: "https://stackoverflow.blog/feed/", country: "US", type: "blog" },
      { key: "pragmatic", name: "The Pragmatic Engineer", url: "https://newsletter.pragmaticengineer.com/feed", country: "NL", type: "blog" },
      { key: "fowler", name: "Martin Fowler", url: "https://martinfowler.com/feed.atom", country: "US", type: "blog", weight: 0.9 },
      { key: "nodejs", name: "Node.js Blog", url: "https://nodejs.org/en/feed/blog.xml", country: "US", type: "blog", weight: 0.9 },
      { key: "smashing", name: "Smashing Magazine", url: "https://www.smashingmagazine.com/feed/", country: "DE", type: "independent" },
      { key: "r-programming", name: "r/programming", url: reddit("programming"), kind: "reddit", country: "US", type: "community", weight: 0.8 },
      { key: "fireship", name: "Fireship (YouTube)", url: yt("UCsBjURrPoezykLs9EqgamOA"), kind: "youtube", country: "US", type: "video", weight: 0.9 },
    ],
  },
  {
    id: "science",
    name: "Science",
    description: "Discoveries in space, health, climate and research.",
    sources: [
      { key: "bbc", name: "BBC Science & Environment", url: "https://feeds.bbci.co.uk/news/science_and_environment/rss.xml", country: "GB", type: "public", weight: 1.2 },
      { key: "nasa", name: "NASA", url: "https://www.nasa.gov/feed/", country: "US", type: "government" },
      { key: "nature", name: "Nature", url: "https://www.nature.com/nature.rss", country: "GB", type: "independent", weight: 1.1 },
      { key: "sciencedaily", name: "ScienceDaily", url: "https://www.sciencedaily.com/rss/top/science.xml", country: "US", type: "independent" },
      { key: "quanta", name: "Quanta Magazine", url: "https://www.quantamagazine.org/feed/", country: "US", type: "independent" },
      { key: "physorg", name: "Phys.org", url: "https://phys.org/rss-feed/", country: "GB", type: "independent", weight: 0.9 },
      { key: "newscientist", name: "New Scientist", url: "https://www.newscientist.com/feed/home/", country: "GB", type: "independent" },
      { key: "guardian", name: "The Guardian Science", url: "https://www.theguardian.com/science/rss", country: "GB", type: "independent" },
      { key: "veritasium", name: "Veritasium (YouTube)", url: yt("UCHnyfMqiRRG1u-2MsSQLbXA"), kind: "youtube", country: "AU", type: "video", weight: 0.8 },
    ],
  },
  {
    id: "sports",
    name: "Sports",
    description: "Football and the big stories across sport.",
    sources: [
      { key: "bbc", name: "BBC Sport", url: "https://feeds.bbci.co.uk/sport/rss.xml", country: "GB", type: "public", weight: 1.2 },
      { key: "espn", name: "ESPN", url: "https://www.espn.com/espn/rss/news", country: "US", type: "independent" },
      { key: "guardian", name: "The Guardian Sport", url: "https://www.theguardian.com/sport/rss", country: "GB", type: "independent" },
      { key: "bbc-football", name: "BBC Football", url: "https://feeds.bbci.co.uk/sport/football/rss.xml", country: "GB", type: "public" },
      { key: "sky", name: "Sky Sports", url: "https://www.skysports.com/rss/12040", country: "GB", type: "independent" },
      { key: "aljazeera", name: "Al Jazeera Sports", url: "https://www.aljazeera.com/xml/rss/all.xml?topic=sports", country: "QA", type: "state", weight: 0.8 },
    ],
  },
  {
    id: "ethiopia",
    name: "Ethiopia & the Horn",
    description: "News from Ethiopia and the region, in English.",
    sources: [
      { key: "addisstandard", name: "Addis Standard", url: "https://addisstandard.com/feed/", country: "ET", type: "independent" },
      { key: "ethiopiainsight", name: "Ethiopia Insight", url: "https://www.ethiopia-insight.com/feed/", country: "ET", type: "independent" },
      { key: "capital", name: "Capital Ethiopia", url: "https://www.capitalethiopia.com/feed/", country: "ET", type: "independent" },
      { key: "fana", name: "Fana Broadcasting", url: "https://www.fanabc.com/english/feed/", country: "ET", type: "state" },
      { key: "bbc-africa", name: "BBC Africa", url: "https://feeds.bbci.co.uk/news/world/africa/rss.xml", country: "GB", type: "public", weight: 1.2 },
      { key: "africanews", name: "Africanews", url: "https://www.africanews.com/feed/rss", country: "FR", type: "independent" },
    ],
  },
];

/** Topics suggested on first run. */
export const DEFAULT_TOPIC_IDS = ["world", "technology", "business"];
