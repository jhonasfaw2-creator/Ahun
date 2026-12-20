import { closeDb } from "@/db/client";
import { readyDb } from "@/db/ready";
import { userTopics } from "@/db/schema";
import { ingestAll } from "@/ingest/run";
import type { RawItem } from "@/ingest/parse";
import { resolveUserId } from "./user-arg";

/**
 * Fills the database with made-up stories so you can look around Ahun without a network.
 * Every place and company below is invented. Use a separate database:
 *   npm run seed-demo   (into the database in AHUN_DATABASE_URL)
 * Optional: --images http://127.0.0.1:8099 gives the stories pictures from that address (files 1.svg, 2.svg, ...).
 */
const imagesArg = process.argv.indexOf("--images");
const imageBase = imagesArg > -1 ? process.argv[imagesArg + 1] : undefined;

const now = Date.now();
const h = (hours: number) => now - hours * 3_600_000;

interface Cover {
  source: string; // packKey
  title: string;
  ago: number; // hours
  summary?: string;
  video?: boolean;
  points?: number;
}
interface Demo {
  covers: Cover[];
  image?: number;
}

const DEMOS: Demo[] = [
  {
    image: 1,
    covers: [
      { source: "world:bbc", ago: 6.2, title: "Nordvik election: coalition talks begin after narrow vote", summary: "Party leaders met on Sunday to start coalition negotiations after the closest result in 30 years left no group with a majority." },
      { source: "world:guardian", ago: 5.6, title: "Nordvik coalition talks begin after narrow election result" },
      { source: "world:npr", ago: 5.1, title: "Nordvik election result sends parties into coalition talks" },
      { source: "world:aljazeera", ago: 4.5, title: "Nordvik parties start coalition talks after narrow election" },
      { source: "world:dw", ago: 3.9, title: "Narrow Nordvik election vote opens coalition talks" },
      { source: "world:france24", ago: 2.4, title: "Nordvik: coalition talks start after narrow election win" },
      { source: "world:africanews", ago: 0.8, title: "Nordvik election: coalition talks begin after narrow vote" },
    ],
  },
  {
    covers: [
      { source: "world:bbc", ago: 3.4, title: "Flooding closes main rail line between Verano and the coast", summary: "Heavy overnight rain has washed out a section of track. Operators say services will not resume before Thursday." },
      { source: "world:sky", ago: 3.1, title: "Verano coast rail line closed by flooding" },
      { source: "world:dw", ago: 1.2, title: "Flooding closes rail line between Verano and the coast" },
    ],
  },
  {
    image: 2,
    covers: [
      { source: "business:bbc", ago: 9, title: "Halcyon Motors cuts 4,000 jobs as electric car sales stall", summary: "The carmaker said it would close one assembly line and pause a battery plant after sales fell for a third quarter." },
      { source: "business:cnbc", ago: 8.6, title: "Halcyon Motors to cut 4,000 jobs as electric sales stall" },
      { source: "business:guardian", ago: 7.9, title: "Halcyon Motors cuts 4,000 jobs after electric car sales stall" },
      { source: "business:marketwatch", ago: 7.4, title: "Halcyon Motors stock falls as it cuts 4,000 jobs" },
      { source: "business:fortune", ago: 4.1, title: "Halcyon Motors cuts 4,000 jobs: what it says about electric cars" },
    ],
  },
  {
    covers: [
      { source: "business:cnbc", ago: 12, title: "Central bank holds rates, signals cuts could come in spring", summary: "Policymakers voted to leave the benchmark rate unchanged and said inflation is moving back toward target." },
      { source: "business:bbc", ago: 11.5, title: "Central bank holds interest rates and hints at spring cuts" },
      { source: "business:marketwatch", ago: 11, title: "Central bank holds rates, signals spring cuts possible" },
    ],
  },
  {
    image: 3,
    covers: [
      { source: "technology:verge", ago: 14, title: "Lumen Labs unveils open-weight model that runs on a laptop", summary: "The 8-billion-parameter model matches last year's hosted systems on most benchmarks and ships with a permissive licence." },
      { source: "technology:ars", ago: 13.4, title: "Lumen Labs releases open-weight model that runs on a laptop" },
      { source: "technology:techcrunch", ago: 13.1, title: "Lumen Labs unveils laptop-sized open-weight model" },
      { source: "technology:hn", ago: 12.2, title: "Lumen Labs unveils open-weight model that runs on a laptop", points: 640 },
      { source: "technology:wired", ago: 9.8, title: "Lumen Labs model runs on a laptop, and that changes who can build" },
      { source: "technology:r-technology", ago: 6.5, title: "Lumen Labs unveils open-weight model that runs on a laptop" },
    ],
  },
  {
    covers: [
      { source: "technology:verge", ago: 5.2, title: "Pinewood phones will get seven years of updates under new rules", summary: "New regional rules force manufacturers to offer security updates for much longer than most do today." },
      { source: "technology:engadget", ago: 4.8, title: "New rules give Pinewood phones seven years of updates" },
      { source: "technology:ars", ago: 2.3, title: "Pinewood phones to get seven years of updates under rules" },
    ],
  },
  {
    covers: [
      { source: "technology:mkbhd", ago: 10, video: true, title: "Why this tablet keyboard actually works", summary: "A long look at the new detachable keyboard and what changed in the hinge." },
    ],
  },
  {
    image: 4,
    covers: [
      { source: "cybersecurity:bleeping", ago: 7.3, title: "Ransomware group leaks data from Kestrel Health after failed negotiations", summary: "The gang posted what it says are patient records after the hospital operator refused to pay." },
      { source: "cybersecurity:krebs", ago: 6.8, title: "Kestrel Health data leaked by ransomware group after talks fail" },
      { source: "cybersecurity:thn", ago: 6.1, title: "Ransomware gang leaks Kestrel Health data after failed negotiations" },
      { source: "cybersecurity:darkreading", ago: 3.3, title: "Kestrel Health ransomware leak shows limits of refusing to pay" },
    ],
  },
  {
    covers: [
      { source: "cybersecurity:bleeping", ago: 2.2, title: "Critical flaw in Forgebox VPN is being exploited, patch now", summary: "Attackers are using an authentication bypass to reach internal networks. A fixed build is available." },
      { source: "cybersecurity:cisa", ago: 1.7, title: "Forgebox VPN critical flaw exploited in attacks, CISA says" },
      { source: "cybersecurity:thn", ago: 1.4, title: "Forgebox VPN critical flaw exploited, patch released" },
    ],
  },
  {
    image: 5,
    covers: [
      { source: "science:nasa", ago: 20, title: "Probe finds water ice beneath Ceres crater, researchers say", summary: "Radar data from the orbiter show a buried layer of ice about 40 metres thick under the floor of the crater." },
      { source: "science:sciencedaily", ago: 19, title: "Water ice found beneath Ceres crater by probe" },
      { source: "science:physorg", ago: 18.5, title: "Probe finds buried water ice under Ceres crater" },
      { source: "science:newscientist", ago: 15, title: "Ceres crater hides thick layer of water ice, probe finds" },
    ],
  },
  {
    covers: [
      { source: "sports:bbc-football", ago: 15.5, title: "Late goal sends Riverside past Dunmore in cup thriller", summary: "A header in the 89th minute settled a game that had swung both ways." },
      { source: "sports:espn", ago: 15.2, title: "Riverside beat Dunmore with late goal in cup thriller" },
      { source: "sports:sky", ago: 15, title: "Riverside edge Dunmore in cup thriller after late goal" },
      { source: "sports:guardian", ago: 14, title: "Late goal sees Riverside past Dunmore in thrilling cup tie" },
    ],
  },
  {
    covers: [
      { source: "dev:pragmatic", ago: 8, title: "Notes on migrating a 400,000-line codebase to strict TypeScript", summary: "What worked, what we would skip, and how we kept shipping while the migration ran for eleven months." },
      { source: "dev:lobsters", ago: 6, title: "Notes on migrating a 400,000-line codebase to strict TypeScript" },
    ],
  },
];

const db = await readyDb();
const userId = await resolveUserId(db);
const wanted = new Set(DEMOS.flatMap((d) => d.covers.map((c) => c.source.split(":")[0])));
for (const id of wanted) {
  await db
    .insert(userTopics)
    .values({ userId, topicId: id, enabled: true, boost: 1 })
    .onConflictDoUpdate({ target: [userTopics.userId, userTopics.topicId], set: { enabled: true } });
}

let n = 0;
const bySource = new Map<string, RawItem[]>();
for (const demo of DEMOS) {
  for (const c of demo.covers) {
    n += 1;
    const list = bySource.get(c.source) ?? [];
    list.push({
      guid: `demo-${n}`,
      url: `https://example.com/demo/${n}`,
      title: c.title,
      summary: c.summary,
      publishedAt: h(c.ago),
      isVideo: c.video,
      points: c.points,
      commentsUrl: c.points ? `https://example.com/demo/${n}/comments` : undefined,
      imageUrl: imageBase && demo.image && c === demo.covers[0] ? `${imageBase}/${demo.image}.svg` : undefined,
    });
    bySource.set(c.source, list);
  }
}

const result = await ingestAll({
  db,
  trigger: "demo",
  hostDelayMs: 0,
  fetcher: async (source) => ({ notModified: false, items: bySource.get(source.packKey ?? "") ?? [] }),
});
console.log(`Sample data added: ${result.newItems} items in ${result.storiesCreated} stories (${result.storiesMerged} merges).`);
console.log("These stories are made up. Run `npm run dev` or `npm start` to look around.");
await closeDb();
