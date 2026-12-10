// src/data/sistemas.ts
// OJO: los textos son de EJEMPLO. Ajustalos a lo que realmente ofrecen,
// porque es lo que va a leer el cliente. Las secciones vacías no se muestran.

export type Item = { titulo: string; descripcion: string };

export type Slide = { src: string; alt: string; titulo: string };

const slide = (carpeta: string, archivo: string, titulo: string, sistema: string): Slide => ({
  src: `/sistemas/${carpeta}/${archivo}`,
  titulo,
  alt: `${sistema}: ${titulo}`,
});

export type SistemaData = {
  slug: string;
  nombre: string;
  badge?: string;
  destacado?: boolean;
  tagline?: string;
  descripcionCorta: string;
  puntosClave?: string[];
  tags?: string[];
  imagen?: string; // respaldo: ruta en /public
  imagenes?: Slide[]; // slider
  paraQuien?: string;
  rubros?: string[];
  problemas?: Item[];
  beneficios?: Item[];
  funcionalidades?: Item[];
  etapas?: (Item & { duracion?: string })[];
  incluye?: string[];
  noIncluye?: string[];
  especificaciones?: { label: string; valor: string }[];
  soporte?: string;
  notaPrecio?: string;
  demoUrl?: string;
  preguntas?: { pregunta: string; respuesta: string }[];
  relacionados?: string[]; // slugs
};

export const SISTEMAS: SistemaData[] = [
  {
    slug: "pcx-taller",
    nombre: "PCX Taller",
    imagen: "/sistemas/taller/01-listado-equipos.png",
    imagenes: [
      slide("taller", "01-listado-equipos.png", "Listado de equipos", "PCX Taller"),
      slide("taller", "02-ficha-reparacion.png", "Ficha de reparación", "PCX Taller"),
      slide("taller", "03-historial-clientes.png", "Historial de clientes", "PCX Taller"),
    ],
    badge: "Para talleres",
    destacado: true,
    tagline: "Todo lo que entra a tu taller, registrado y con su estado al día.",
    descripcionCorta:
      "Anotá cada trabajo que ingresa, seguí en qué etapa está y tené a mano el historial de tus clientes.",
      puntosClave: [
        "Ficha por trabajo con problema y estado",
        "Clientes con trabajos activos e historial",
        "Búsqueda y filtros por mes y estado",
      ],
      tags: ["Acceso con usuario y contraseña", "Desde PC y celular"],
      paraQuien:
        "Talleres de cualquier rubro que hoy llevan el seguimiento en papeles, chats o planillas sueltas.",
      rubros: ["Electrónica", "Electrodomésticos", "Bicicletas y motos", "Herramientas", "Instrumentos", "Y más"],
      problemas: [
        { titulo: "Trabajos sin seguimiento", descripcion: "Se pierde de quién es cada cosa o en qué etapa está." },
        { titulo: "Clientes que preguntan y nadie sabe", descripcion: "Responder cómo va un trabajo lleva tiempo de buscar entre notas y mensajes." },
        { titulo: "Datos repartidos", descripcion: "Contactos, problemas y fechas quedan en lugares distintos." },
      ],
      beneficios: [
        { titulo: "Todo en un lugar", descripcion: "Cliente, trabajo, problema y estado en una misma ficha." },
        { titulo: "Menos consultas perdidas", descripcion: "Ves rápido qué trabajos están activos y en qué estado." },
        { titulo: "Historial del cliente", descripcion: "Cuántos trabajos te encargó y cuáles tiene hoy en el taller." },
      ],
      funcionalidades: [
        { titulo: "Fichas de trabajo", descripcion: "Alta de cada ingreso con el problema a resolver, la fecha y el importe." },
        { titulo: "Clientes", descripcion: "Contacto principal y secundario, trabajos activos y total histórico." },
        { titulo: "Estados del trabajo", descripcion: "Actualizás el estado a medida que avanza, desde el ingreso hasta la entrega." },
        { titulo: "Búsqueda y filtros", descripcion: "Encontrá fichas por texto, por mes o por estado." },
        { titulo: "Comprobante en PDF", descripcion: "Exportá la ficha y enviásela al cliente como constancia de ingreso." },
        { titulo: "Acceso protegido", descripcion: "Ingreso con usuario y contraseña para quienes administran el local." },
      ],
      etapas: [
        { titulo: "Conversamos", descripcion: "Entendemos cómo trabaja tu taller hoy y qué querés ordenar." },
        { titulo: "Adaptamos", descripcion: "Ajustamos estados y datos a tu rubro y forma de trabajar." },
        { titulo: "Ponemos en marcha", descripcion: "Configuración, carga inicial y acompañamiento al empezar." },
      ],
      especificaciones: [
        { label: "Acceso", valor: "Usuario y contraseña" },
        { label: "Funciona en", valor: "PC y celular" },
      ],
      notaPrecio: "Alcance y presupuesto a convenir según tu taller.",
      preguntas: [
        { pregunta: "¿Sirve para mi rubro?", respuesta: "Está pensado para cualquier taller que reciba trabajos de clientes. Contanos qué reparás y vemos qué datos hay que adaptar." },
        { pregunta: "¿Se adapta a cómo trabajo?", respuesta: "Sí. Antes de empezar definimos juntos los estados y los datos que necesitás registrar." },
        { pregunta: "¿Puedo usarlo desde el celular?", respuesta: "Sí, se puede acceder desde PC y celular." },
      ],
      relacionados: ["pcx-gestion", "pcx-web"],
    }, 
  {
    slug: "pcx-gestion",
    nombre: "PCX Gestión",
    imagen: "/sistemas/gestion/01-ventas.png",
    imagenes: [
      slide("gestion", "01-ventas.png", "Registro de ventas", "PCX Gestión"),
      slide("gestion", "02-stock.png", "Control de stock", "PCX Gestión"),
    ],
    badge: "Para comercios",
    tagline: "Ventas, productos y clientes en un mismo lugar.",
    descripcionCorta:
      "Una propuesta para simplificar la administración diaria de tu comercio.",
    puntosClave: ["Registro de ventas", "Control de stock", "Clientes y reportes"],
    tags: ["A medida"],
    paraQuien: "Comercios que quieren ordenar ventas, stock y clientes.",
    relacionados: ["pcx-taller"],
  },
  {
    slug: "pcx-web",
    nombre: "PCX Web",
    imagen: "/sistemas/web/01-inicio.png",
    imagenes: [
      slide("web", "01-inicio.png", "Página de inicio", "PCX Web"),
      slide("web", "02-catalogo-servicios.png", "Catálogo de servicios", "PCX Web"),
      slide("web", "03-contacto-whatsapp.png", "Contacto por WhatsApp", "PCX Web"),
    ],
    badge: "Negocios y profesionales",
    tagline: "Una web clara, pensada para mostrar lo que hacés y facilitar el contacto.",
    descripcionCorta:
      "Una web clara, adaptable a celulares y centrada en mostrar lo que hacés y facilitar el contacto.",
    puntosClave: ["Diseño responsive", "Catálogo de servicios", "Contacto por WhatsApp"],
    tags: ["Diseño responsive", "Catálogo de servicios", "Contacto por WhatsApp"],
    relacionados: ["pcx-taller"],
  },
];

export const SECCION_SISTEMAS = {
  etiqueta: "SOFTWARE PARA NEGOCIOS",
  titulo: ["Menos tareas sueltas.", "Más control de tu negocio."],
  bajada:
    "Propuestas para organizar ventas, turnos y operaciones. Elegí un punto de partida y conversemos sobre lo que necesitás.",
  notas: ["Adaptación según tu actividad", "Alcance y presupuesto a convenir"],
  pasos: [
    { titulo: "Conversamos", descripcion: "Nos contás tu actividad, tus tareas y qué querés mejorar." },
    { titulo: "Definimos el alcance", descripcion: "Acordamos funciones, plazos, costos e integraciones antes de comenzar." },
    { titulo: "Coordinamos la implementación", descripcion: "Planificamos configuración, capacitación y soporte según tu propuesta." },
  ],
  // TODO: escribí las respuestas con lo que sea verdad hoy jejeje
  preguntas: [
  { pregunta: "¿Estos sistemas ya están disponibles para usar?", respuesta: "Son propuestas de solución que tomamos como punto de partida. Conversamos sobre lo que necesitás y te contamos qué está listo, qué hay que adaptar y en qué plazos." },
  { pregunta: "¿Se puede adaptar a mi negocio?", respuesta: "Sí. Primero vemos cómo trabajás hoy y, a partir de eso, definimos las funciones, los datos a registrar y el alcance del sistema." },
  { pregunta: "¿Qué incluye el precio y el soporte?", respuesta: "Depende del alcance de cada proyecto. Antes de empezar te pasamos un presupuesto que detalla qué incluye, cómo es la puesta en marcha y qué soporte vas a tener después." },
  { pregunta: "¿Busco instalar Windows o configurar un programa?", respuesta: "Eso lo resolvemos en el servicio técnico: pedí tu reparación desde la web." },
  ],
  ctaTitulo: "Contanos qué querés resolver.",
  ctaBajada: "Podemos evaluar una solución a medida, sin compromiso de contratación.",
  ctaBoton: "Hablar sobre mi proyecto",
};

export const listarSistemas = () =>
  [...SISTEMAS].sort((a, b) => Number(!!b.destacado) - Number(!!a.destacado));

export const buscarSistema = (slug: string) => SISTEMAS.find((s) => s.slug === slug);

export function consultaUrl(whatsapp: string | undefined, mensaje: string, fallback = "/") {
  if (!whatsapp) return fallback;
  return `${whatsapp}${whatsapp.includes("?") ? "&" : "?"}text=${encodeURIComponent(mensaje)}`;
}