import { TAGS, type Tag } from "./tags";

interface Project {
  title: string;
  description: string;
  link?: string;
  github?: string;
  tags: Tag[];
}

export interface FeaturedProject extends Project {
  date?: string;
  // Smaller heading and text, with the image and diagram collapsed.
  compact?: boolean;
  image?: { src: string; width: number; height: number; alt: string };
  diagram?: "telemetry";
}

// Shown in full, in this order: the first entry leads the section.
export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    title: "Self-Hosted Home Automation Server",
    date: "2018 – Present",
    description:
      "Started on a Raspberry Pi 3B, now running on a Raspberry Pi 5. Linux, SSH and networking, plus a Docker-based Home Assistant stack with Mosquitto (MQTT), Frigate (camera), Piper (text-to-speech) and MPD (audio), rebuilt and improved over several iterations. Automations include spoken calendar announcements and presence-based motion detection. Since 2026 it also runs the open-source Hermes AI agent, integrated with Home Assistant and Discord, with remote access through Tailscale.",
    tags: [TAGS.RASPBERRY_PI, TAGS.LINUX, TAGS.DOCKER, TAGS.HOME_ASSISTANT, TAGS.MQTT, TAGS.TAILSCALE],
  },
  {
    title: "AI-Orchestrated Game Development",
    date: "Jul 2026 – Present",
    description:
      "Wrote the foundations of two 3D game prototypes in Godot, a dungeon deduction game (By Sign And Seal) and a warehouse management simulator (Oh My Logistics), then directed AI coding agents (Claude Code, Codex) to develop them. Agents are organized in five roles with specific permissions, project rules, work plans and automated tests. 124 pull requests merged. By Sign And Seal is in private Steam playtest.",
    tags: [TAGS.GODOT, TAGS.CLAUDE_CODE, TAGS.CODEX],
  },
  {
    title: "The Last Tower",
    date: "Dec 2025 – Present",
    description:
      "3D tower defense with deck building. Programmed by hand in Go, then ported and extended in Odin. Later ported to Godot by AI agents under my direction, following a 16-step plan with automated tests.",
    github: "https://github.com/juandserrano/tlt",
    tags: [TAGS.GO, TAGS.ODIN, TAGS.GODOT],
  },
  {
    title: "Telemetry",
    compact: true,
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
];
