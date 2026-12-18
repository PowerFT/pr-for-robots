export type Webinar = {
  id: string;
  title: string;
  description: string;
  /** Thumbnail in /public/images. */
  thumbnail: string;
  /** Watch URL on YouTube. */
  url: string;
};

export type LatestWebinar = {
  title: string;
  /** Shown above the title, e.g. the air date. */
  label: string;
  description: string;
  /** YouTube video ID, used for the embedded player. */
  youtubeId: string;
  /** Watch URL on YouTube. */
  url: string;
};

/** Featured at the top of the webinars section with an embedded player. */
export const latestVideo: LatestWebinar = {
  title: "PR for Robots: How to Win the AI Search Game in 2027",
  label: "Latest webinar · 17 December 2026",
  description:
    "AI now hands customers a shortlist of three or four names. John Rose and Samson Ogbu answer the 14 questions marketers asked most about AI search in 2026, from why AI recommends your competitors to AI agents that book and buy, and set out what actually works in 2027.",
  youtubeId: "gKJXb6wkztI",
  url: "https://youtu.be/gKJXb6wkztI",
};

export const videos: Webinar[] = [
  {
    id: "healthcare",
    title: "PR for Robots: How Publicity Fuels Patient AI Searches for Healthcare",
    description:
      "See how publicity and trusted third-party coverage help healthcare organisations stay visible and credible when patients turn to AI for answers about their care.",
    thumbnail: "/images/webinar-4.jpg",
    url: "https://youtu.be/vpkeBV71UDc",
  },
  {
    id: "seo-world-run-by-machines",
    title: "PR for Robots: How Publicity Fuels SEO in a World Run by Machines",
    description:
      "Discover why earned media, authority and reputation have become powerful signals for both traditional search engines and AI-driven search.",
    thumbnail: "/images/webinar-1.jpg",
    url: "https://youtu.be/TwYef8cyfrk",
  },
  {
    id: "travel-disrupted",
    title: "PR for Robots: Managing AI Search While Travel Is Disrupted",
    description:
      "Learn how travel and tourism brands can protect their visibility and reputation when AI is increasingly influencing traveler decisions during periods of disruption.",
    thumbnail: "/images/webinar-2.jpg",
    url: "https://youtu.be/KZP80f1_h7k",
  },
  {
    id: "real-estate",
    title: "PR for Robots: How Publicity Fuels Customer AI Searches for Real Estate",
    description:
      "Explore how publicity and third-party credibility help real estate brands become more discoverable and trustworthy when buyers turn to AI for advice.",
    thumbnail: "/images/webinar-3.jpg",
    url: "https://youtu.be/mDy9KJSm1do",
  },
];
