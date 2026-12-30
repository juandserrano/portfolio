import { TAGS, type Tag } from "./tags";

interface Project {
  title: string;
  description: string;
  link: string;
  github: string;
  tags: Tag[];
}

export interface FeaturedProject extends Project {
  image: { src: string; width: number; height: number; alt: string };
  diagram?: "telemetry";
}

// Shown in full, in this order: the first entry leads the section.
export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    title: "Telemetry",
    description:
      "Live dashboard for simulated CPU, RAM, power and temperature readings. A Node.js server uses Express to serve the front end and, on the same port, WebSockets to broadcast a new sample to every connected client every 5 seconds. The vanilla JavaScript client keeps the latest 50 samples and charts them with D3.js.",
    link: "https://telemetry.juanserrano.net/",
    github: "https://github.com/juandserrano/telemetry",
    image: {
      src: "/projects/telemetry.webp",
      width: 960,
      height: 461,
      alt: "Telemetry dashboard with line charts of simulated CPU, RAM and power readings next to a list of recent samples",
    },
    diagram: "telemetry",
    tags: [TAGS.NODE, TAGS.EXPRESS, TAGS.WEBSOCKETS, TAGS.D3],
  },
];

export const OTHER_PROJECTS: Project[] = [
  {
    title: "SweetStays",
    description: "Airbnb-style stay search with a date picker and a map of sample listings.",
    link: "https://ss.juanserrano.net/",
    github: "https://github.com/juandserrano/sweetstays",
    tags: [TAGS.NEXT, TAGS.REACT, TAGS.TAILWIND, TAGS.MAPBOX],
  },
  {
    title: "Serra",
    description: "Music player with a song library, playback controls and a seek bar.",
    link: "https://music.juanserrano.net/",
    github: "https://github.com/juandserrano/serra-music-app",
    tags: [TAGS.REACT, TAGS.SASS],
  },
  {
    title: "Weather",
    description: "Search a city to see its current temperature and conditions.",
    link: "https://weather.juanserrano.net/",
    github: "https://github.com/juandserrano/weatherapp_pwa",
    tags: [TAGS.REACT, TAGS.PWA, TAGS.OPENWEATHERMAP],
  },
];
