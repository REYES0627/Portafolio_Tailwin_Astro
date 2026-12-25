export type ArchitectureLayer = "cliente" | "api" | "datos" | "ia";

export interface ArchitectureNode {
  id: string;
  titulo: string;
  sub?: string;
  capa: ArchitectureLayer;
  detalle: string;
  x: number;
  y: number;
  xm: number;
  ym: number;
}

export interface ArchitectureEdge {
  de: string;
  a: string;
}

export interface MobileViewBox {
  ancho: number;
  alto: number;
}

export interface Architecture {
  id: string;
  tab: string;
  titulo: string;
  nodos: ArchitectureNode[];
  aristas: ArchitectureEdge[];
  chips: string[];
  viewBoxMovil: MobileViewBox;
}

export const layerColors: Record<ArchitectureLayer, string> = {
  cliente: "#22d3ee",
  api: "#818cf8",
  datos: "#34d399",
  ia: "#fbbf24",
};

export const architectures: Architecture[] = [
  {
    id: "convalidaciones",
    tab: "Convalidaciones",
    titulo: "Sistema de Convalidaciones Académicas",
    viewBoxMovil: { ancho: 360, alto: 420 },
    nodos: [
      {
        id: "frontend",
        titulo: "React + Vite",
        capa: "cliente",
        detalle: "Interfaz web para el seguimiento de solicitudes de convalidación.",
        x: 100,
        y: 180,
        xm: 180,
        ym: 76,
      },
      {
        id: "api",
        titulo: "FastAPI",
        sub: "Python · API REST",
        capa: "api",
        detalle:
          "API REST: reglas de negocio y coordinación entre la interfaz, la base de datos y la IA.",
        x: 320,
        y: 180,
        xm: 180,
        ym: 210,
      },
      {
        id: "bd",
        titulo: "PostgreSQL / Supabase",
        capa: "datos",
        detalle: "Base de datos relacional de las solicitudes.",
        x: 540,
        y: 48,
        xm: 60,
        ym: 344,
      },
      {
        id: "gemini",
        titulo: "Gemini API",
        capa: "ia",
        detalle: "Asiste en el procesamiento y validación de información.",
        x: 540,
        y: 180,
        xm: 180,
        ym: 344,
      },
      {
        id: "ollama",
        titulo: "Ollama",
        sub: "modelo local",
        capa: "ia",
        detalle:
          "Modelo local que asiste en el procesamiento y validación de información.",
        x: 540,
        y: 312,
        xm: 300,
        ym: 344,
      },
    ],
    aristas: [
      { de: "frontend", a: "api" },
      { de: "api", a: "bd" },
      { de: "api", a: "gemini" },
      { de: "api", a: "ollama" },
    ],
    chips: [
      "React",
      "Vite",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "Supabase",
      "Gemini API",
      "Ollama",
      "Render",
    ],
  },
  {
    id: "cronicas",
    tab: "Crónicas de Resistencia",
    titulo: "Crónicas de Resistencia",
    viewBoxMovil: { ancho: 360, alto: 300 },
    nodos: [
      {
        id: "frontend",
        titulo: "HTML · CSS · JS",
        capa: "cliente",
        detalle: "Interfaz del juego de preguntas y respuestas usada en aula.",
        x: 100,
        y: 180,
        xm: 180,
        ym: 50,
      },
      {
        id: "api",
        titulo: "FastAPI",
        sub: "Python",
        capa: "api",
        detalle: "Backend que sostiene la dinámica de preguntas.",
        x: 320,
        y: 180,
        xm: 180,
        ym: 150,
      },
      {
        id: "bd",
        titulo: "Supabase",
        capa: "datos",
        detalle: "Persistencia de los datos de la aplicación.",
        x: 540,
        y: 180,
        xm: 180,
        ym: 250,
      },
    ],
    aristas: [
      { de: "frontend", a: "api" },
      { de: "api", a: "bd" },
    ],
    chips: ["HTML5", "CSS3", "JavaScript", "FastAPI", "Python", "Supabase", "Render"],
  },
];
