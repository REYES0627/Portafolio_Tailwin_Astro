export interface SkillCategory {
  id: string;
  titulo: string;
  icono: string;
  habilidades: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "desarrollo-web",
    titulo: "Desarrollo Web y Arquitectura",
    icono: "lucide:monitor",
    habilidades: ["Frontend", "Backend", "Diseño e integración de APIs REST"],
  },
  {
    id: "lenguajes",
    titulo: "Lenguajes de Programación",
    icono: "lucide:code",
    habilidades: ["Python", "JavaScript", "TypeScript", "SQL", "C++", "Java"],
  },
  {
    id: "frameworks",
    titulo: "Frameworks y Librerías",
    icono: "lucide:blocks",
    habilidades: [
      "React",
      "Vite",
      "FastAPI",
      "Astro",
      "Tailwind CSS",
      "Bootstrap",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "bases-datos-ia",
    titulo: "Bases de Datos e IA",
    icono: "lucide:database",
    habilidades: [
      "PostgreSQL",
      "Supabase",
      "SQL Server (SSMS)",
      "Gemini API",
      "Ollama (modelos locales)",
      "Agentes de IA para desarrollo (OpenCode)",
    ],
  },
  {
    id: "herramientas",
    titulo: "Herramientas y Entorno",
    icono: "lucide:wrench",
    habilidades: [
      "Git",
      "GitHub",
      "Render",
      "Vercel",
      "Figma",
      "Visual Studio Code",
      "NetBeans",
    ],
  },
  {
    id: "idiomas",
    titulo: "Idiomas",
    icono: "lucide:languages",
    habilidades: ["Español (Nativo)", "Inglés (Básico A3 – En curso)"],
  },
];
