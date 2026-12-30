export interface Tag {
  name: string;
  class: string;
  icon: "code" | "tailwind";
}

export const TAGS = {
  MAPBOX: { name: "Mapbox", class: "bg-black text-white", icon: "code" },
  OPENWEATHERMAP: { name: "OpenWeatherMap API", class: "bg-black text-white", icon: "code" },
  REACT: { name: "React", class: "bg-[#003159] text-white", icon: "code" },
  NEXT: { name: "Next.js", class: "bg-black text-white", icon: "code" },
  TAILWIND: { name: "Tailwind CSS", class: "bg-[#0b4f6c] text-white", icon: "tailwind" },
  SASS: { name: "Sass", class: "bg-[#7a2e55] text-white", icon: "code" },
  PWA: { name: "PWA", class: "bg-black text-white", icon: "code" },
  NODE: { name: "Node.js", class: "bg-[#215732] text-white", icon: "code" },
  EXPRESS: { name: "Express", class: "bg-black text-white", icon: "code" },
  WEBSOCKETS: { name: "WebSockets", class: "bg-black text-white", icon: "code" },
  D3: { name: "D3.js", class: "bg-[#8a3b12] text-white", icon: "code" },
} satisfies Record<string, Tag>;
