const fallbackProjects = [
  { id: 'fallback-1', title: 'Renovación residencial', detail: 'Pintura interior · Bogotá' },
  { id: 'fallback-2', title: 'Fachada renovada', detail: 'Pintura exterior · Bogotá' },
  { id: 'fallback-3', title: 'Detalles decorativos', detail: 'Acabado especial · Bogotá' },
];

// Opcional: personaliza título y descripción usando el nombre exacto del archivo en src/assets/galeria/
const projectDetails = {
  'Acabados decorativos para espacios únicos.png': {
    title: 'Acabados decorativos',
    detail: 'Efecto veneciano, concreto, piedra decorativa y texturas modernas',
  },
  'Acabados en Drywall para Espacios Modernos.png': {
    title: 'Acabados en Drywall',
    detail: 'Cielos rasos, falsos techos y divisiones con diseños modernos',
  },
  'Enchapes con calidad profesional.png': {
    title: 'Enchapes profesionales',
    detail: 'Acabados de alta resistencia para interiores y exteriores',
  },
  'Estuco tradicional_ acabados perfectos y duraderos.png': {
    title: 'Estuco tradicional',
    detail: 'Superficies lisas, texturizadas y de excelente adherencia',
  },
  'Estuco y reparación de superficies.png': {
    title: 'Estuco y reparación de superficies',
    detail: 'Corrección de grietas y preparación para paredes más resistentes',
  },
  'Pintura interior y exterior.png': {
    title: 'Pintura interior y exterior',
    detail: 'Color, protección y acabados duraderos para cada espacio',
  },
};

function formatTitleFromFilename(filename) {
  const baseName = filename.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
  if (!baseName) return 'Proyecto realizado';
  return baseName.charAt(0).toUpperCase() + baseName.slice(1);
}

function loadGalleryProjects() {
  let context;
  try {
    context = require.context('./assets/galeria', false, /\.(png|jpe?g|webp|avif|gif)$/i);
  } catch {
    return fallbackProjects;
  }

  const keys = context.keys().sort((a, b) => a.localeCompare(b, 'es', { numeric: true }));

  if (keys.length === 0) {
    return fallbackProjects;
  }

  return keys.map((key) => {
    const filename = key.replace(/^\.\//, '');
    const asset = context(key);
    const src = asset.default || asset;
    const custom = projectDetails[filename];

    return {
      id: filename,
      src,
      title: custom?.title ?? formatTitleFromFilename(filename),
      detail: custom?.detail ?? 'Proyecto realizado · Bogotá',
    };
  });
}

function Galeria() {
  const projects = loadGalleryProjects();

  return (
    <main className="page-content">
      <p className="eyebrow">Nuestro trabajo</p>
      <h1>Ideas que toman forma</h1>
      <p className="page-intro">Cada proyecto refleja nuestro cuidado por los detalles y los buenos acabados.</p>
      <div className="gallery-grid">
        {projects.map((project, index) => (
          <article className={`project-card project-card-${(index % 3) + 1}`} key={project.id}>
            <div
              className={`project-art${project.src ? ' project-art--image' : ''}`}
              aria-hidden={project.src ? undefined : true}
            >
              {project.src ? (
                <img className="project-image" src={project.src} alt={project.title} loading="lazy" />
              ) : (
                <span>{String(index + 1).padStart(2, '0')}</span>
              )}
            </div>
            <div className="project-caption"><h2>{project.title}</h2><p>{project.detail}</p></div>
          </article>
        ))}
      </div>
    </main>
  );
}

export default Galeria;
