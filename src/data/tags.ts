export interface Tag {
  name: string;
  class: string;
  icon: "code" | "tailwind";
}

export const TAGS = {
  MAPBOX: { name: "Mapbox", class: "bg-black text-white", icon: "code" },
  REACT: { name: "React", class: "bg-[#003159] text-white", icon: "code" },
  NEXT: { name: "Next.js", class: "bg-black text-white", icon: "code" },
  TAILWIND: { name: "Tailwind CSS", class: "bg-[#0b4f6c] text-white", icon: "tailwind" },
  SASS: { name: "Sass", class: "bg-[#7a2e55] text-white", icon: "code" },
  NODE: { name: "Node.js", class: "bg-[#215732] text-white", icon: "code" },
  EXPRESS: { name: "Express", class: "bg-black text-white", icon: "code" },
  WEBSOCKETS: { name: "WebSockets", class: "bg-black text-white", icon: "code" },
  RASPBERRY_PI: { name: "Raspberry Pi", class: "bg-[#7d1535] text-white", icon: "code" },
  LINUX: { name: "Linux", class: "bg-black text-white", icon: "code" },
  DOCKER: { name: "Docker", class: "bg-[#0b4a8f] text-white", icon: "code" },
  HOME_ASSISTANT: { name: "Home Assistant", class: "bg-[#0b4f6c] text-white", icon: "code" },
  MQTT: { name: "MQTT", class: "bg-[#4f2260] text-white", icon: "code" },
  TAILSCALE: { name: "Tailscale", class: "bg-black text-white", icon: "code" },
  GODOT: { name: "Godot", class: "bg-[#2b5876] text-white", icon: "code" },
  CLAUDE_CODE: { name: "Claude Code", class: "bg-[#8a3b12] text-white", icon: "code" },
  CODEX: { name: "Codex", class: "bg-black text-white", icon: "code" },
  GO: { name: "Go", class: "bg-[#00566b] text-white", icon: "code" },
  ODIN: { name: "Odin", class: "bg-[#1f4b99] text-white", icon: "code" },
  D3: { name: "D3.js", class: "bg-[#8a3b12] text-white", icon: "code" },
} satisfies Record<string, Tag>;
