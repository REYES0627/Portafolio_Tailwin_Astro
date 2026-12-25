export interface Project {
  id: string;
  titulo: string;
  etiquetas: string[];
  rol: string;
  periodo: string;
  imagen: string;
  imagenAlt: string;
  imagenPosicion?: "top" | "center";
  descripcion: string;
  aporte: string;
  reto: string;
  stack: string[];
}

export const projects: Project[] = [
  {
    id: "convalidaciones",
    titulo: "Sistema de Convalidaciones Académicas",
    etiquetas: [
      "Proyecto real",
      "Uso administrativo universitario",
      "Código y despliegue privados",
    ],
    rol: "Desarrollador / Analista Funcional",
    periodo: "Inicios 2025 – Diciembre 2026",
    imagen: "/img/proyectos/convalidaciones.webp",
    imagenAlt: "Captura del Sistema de Convalidaciones Académicas",
    descripcion:
      "Sistema web desarrollado para apoyar la gestión y seguimiento de solicitudes de convalidación académica utilizado por personal administrativo de la universidad.",
    aporte:
      "Participé en el levantamiento de requerimientos y reglas de negocio, y en el desarrollo del frontend con React y Vite, backend con FastAPI (Python) y base de datos relacional en PostgreSQL / Supabase, desplegado en Render.",
    reto: "Integración de inteligencia artificial mediante la API de Gemini y un modelo local con Ollama para asistir en el procesamiento y validación de información.",
    stack: [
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
    titulo: "Crónicas de Resistencia",
    etiquetas: [
      "Proyecto real",
      "Encargo para docente de colegio público",
      "Código y despliegue privados",
    ],
    rol: "Desarrollador Web Full Stack",
    periodo: "Septiembre 2026 – Diciembre 2026",
    imagen: "/img/proyectos/cronicas.webp",
    imagenAlt: "Captura de la aplicación Crónicas de Resistencia",
    descripcion:
      "Aplicación web interactiva tipo juego de preguntas y respuestas creada como iniciativa de innovación educativa para fomentar la participación de estudiantes en un colegio público.",
    aporte:
      "Desarrollo web full stack con frontend en HTML, CSS y JavaScript, backend con FastAPI (Python) y persistencia en Supabase, desplegado en Render. Primera versión entregada y utilizada en aula.",
    reto: "Estructurar la dinámica de preguntas y el flujo de interacción de forma sencilla para que el docente pueda aplicarlo en clase sin fricciones.",
    stack: ["HTML5", "CSS3", "JavaScript", "FastAPI", "Python", "Supabase", "Render"],
  },
];
