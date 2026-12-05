/*
 * IMÁGENES
 * 1. Guarda tus archivos dentro de src/assets.
 * 2. Importa cada imagen aquí.
 * 3. Asígnala a la portada, una habilidad o un proyecto en los datos de abajo.
 *
 * Ejemplo:
 * import miFoto from './assets/mi-foto.jpg'
 */
import placeholderImage from './assets/cinema-camera.png'

/*
 * CONTENIDO EDITABLE
 * Puedes cambiar todos los textos y enlaces desde este bloque sin modificar
 * la estructura HTML que aparece más abajo.
 */
const portfolio = {
  name: 'Juan Llevot Antolin',
  role: 'Portfolio audiovisual',
  specialties: 'Realización · Cámara · Edición',
  availability: 'Disponible para nuevos proyectos',
  heroImage: placeholderImage,
  email: 'correo@correo.com',
  phone: '+34 000 000 000',
  phoneLink: '+34000000000',
  instagram: 'https://instagram.com',
  tiktok: 'https://tiktok.com',
}

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className={diagonal ? 'icon icon-diagonal' : 'icon'}
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

const Play = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="play-icon">
    <path d="m9 7 8 5-8 5V7Z" />
  </svg>
)

const Instagram = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="social-icon">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" className="fill-current" />
  </svg>
)

const TikTok = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="social-icon">
    <path d="M15 4v10.5a4.5 4.5 0 1 1-3.4-4.36" />
    <path d="M15 4c.45 2.38 1.83 3.63 4 4" />
  </svg>
)

const skills = [
  {
    number: '01',
    title: 'Edición de vídeo',
    text: 'Montaje, ritmo, color y sonido para que cada historia encuentre su forma.',
    image: placeholderImage,
  },
  {
    number: '02',
    title: 'Operación de cámara',
    text: 'Soltura en rodaje, mirada cinematográfica y atención precisa al encuadre.',
    image: placeholderImage,
  },
  {
    number: '03',
    title: 'Equipo propio',
    text: 'Preparado para producciones ágiles, desde la idea hasta la entrega final.',
    image: placeholderImage,
  },
]

const projects = [
  {
    number: '01',
    title: 'Instantes',
    type: 'Cortometraje',
    description: 'Una pieza íntima construida alrededor de la luz, la espera y los pequeños gestos.',
    image: placeholderImage,
    position: 'project-image-one',
  },
  {
    number: '02',
    title: 'En movimiento',
    type: 'Videoclip',
    description: 'Energía, ritmo y cámara en mano para acompañar una identidad sonora propia.',
    image: placeholderImage,
    position: 'project-image-two',
  },
  {
    number: '03',
    title: 'La otra mirada',
    type: 'Documental',
    description: 'Un retrato honesto donde la imagen observa antes de intervenir.',
    image: placeholderImage,
    position: 'project-image-three',
  },
  {
    number: '04',
    title: 'Materia viva',
    type: 'Pieza de marca',
    description: 'Texturas, proceso y detalle al servicio de una historia de producto.',
    image: placeholderImage,
    position: 'project-image-four',
  },
]

export default function App() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Ir al inicio">
          JL<span>.</span>
        </a>
        <nav aria-label="Navegación principal">
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#proyectos">Proyectos</a>
        </nav>
        <a className="contact-link" href="#contacto">
          Contacto <Arrow diagonal />
        </a>
      </header>

      <section className="hero" id="inicio">
        <img src={portfolio.heroImage} alt="" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">{portfolio.specialties}</p>
          <h1>
            Juan Llevot
            <br />
            <span>Antolin</span>
          </h1>
          <div className="hero-bottom">
            <p>{portfolio.role}</p>
            <a href="#proyectos" aria-label="Ver proyectos">
              <span>Ver proyectos</span>
              <Arrow />
            </a>
          </div>
        </div>
        <span className="side-note">{portfolio.availability}</span>
      </section>

      <section className="about section-pad" id="sobre-mi">
        <div className="section-label">
          <span>01</span>
          <p>Sobre mí</p>
        </div>
        <div className="about-copy">
          <h2>
            Historias que se <em>ven</em>,
            <br /> imágenes que se <em>sienten</em>.
          </h2>
          <div className="about-details">
            <p>
              Soy Juan, creador audiovisual especializado en convertir ideas en piezas con intención.
              Trabajo cada proyecto desde la curiosidad, cuidando la luz, el ritmo y la emoción.
            </p>
            <p>
              Me interesa lo auténtico: encontrar ese instante, gesto o encuadre que hace que una
              historia permanezca.
            </p>
          </div>
        </div>
      </section>

      <section className="skills section-pad" id="habilidades">
        <div className="section-label light">
          <span>02</span>
          <p>Habilidades</p>
        </div>
        <div className="skills-heading">
          <h2>Del concepto al último corte.</h2>
          <p>Una mirada completa para desarrollar cada fase de la producción audiovisual.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <article key={skill.number} className="skill-card">
              <span>{skill.number}</span>
              <div className="skill-visual">
                <img src={skill.image} alt="" />
              </div>
              <h3>{skill.title}</h3>
              <p>{skill.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="projects section-pad" id="proyectos">
        <div className="section-label">
          <span>03</span>
          <p>Proyectos seleccionados</p>
        </div>
        <div className="projects-intro">
          <h2>Trabajo reciente</h2>
          <p>Una selección de narrativas, formatos y maneras de mirar.</p>
        </div>
        <div className="projects-list">
          {projects.map((project) => (
            <a className="project-card" href="#contacto" key={project.number}>
              <div className={`project-image ${project.position}`}>
                <img src={project.image} alt="" />
                <span className="play-button">
                  <Play />
                </span>
              </div>
              <div className="project-meta">
                <span>{project.number}</span>
                <div>
                  <p>{project.type}</p>
                  <h3>{project.title}</h3>
                  <span>{project.description}</span>
                </div>
                <Arrow diagonal />
              </div>
            </a>
          ))}
        </div>
      </section>

      <footer id="contacto">
        <div className="footer-top">
          <p className="eyebrow">¿Tienes una historia en mente?</p>
          <h2>Hagámosla realidad.</h2>
          <a className="email-link" href={`mailto:${portfolio.email}`}>
            {portfolio.email} <Arrow diagonal />
          </a>
        </div>
        <div className="footer-bottom">
          <p>{portfolio.name} © 2026</p>
          <a href={`tel:${portfolio.phoneLink}`}>{portfolio.phone}</a>
          <div className="socials">
            <a href={portfolio.instagram} aria-label="Instagram">
              <Instagram />
            </a>
            <a href={portfolio.tiktok} aria-label="TikTok">
              <TikTok />
            </a>
          </div>
          <a href="#inicio">Volver arriba ↑</a>
        </div>
      </footer>
    </main>
  )
}
