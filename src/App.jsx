import './App.css';
import React from 'react';

const cvs = [
  {
    id: 'repositor',
    number: '01',
    title: 'Repositor',
    subtitle: 'Reposición · Mercadería · Organización',
    description:
      'Experiencia en reposición y control de mercadería, orden de góndolas y depósito, limpieza y atención al cliente.',
    file: '/cvs/CV_Agustin_Gomez_Repositor.pdf',
    icon: '▤',
    tag: 'Operativo',
    type: 'PDF',
  },
  {
    id: 'oficina',
    number: '02',
    title: 'Oficina / Termas',
    subtitle: 'Recepción · Administración · Atención al público',
    description:
      'Perfil orientado a recepción y asistencia administrativa, con manejo de computadora, Microsoft Office y sistemas electrónicos.',
    file: '/cvs/CV_Agustin_Gomez_Oficina_Termas.pdf',
    icon: '▣',
    tag: 'Administrativo',
    type: 'PDF',
  },
  {
    id: 'programacion',
    number: '03',
    title: 'Programación',
    subtitle: 'Desarrollo · Código · Software',
    description:
      'Perfil orientado al desarrollo de software, resolución de problemas y trabajo con código.',
    file: '/cvs/CV_Programación.png',
    icon: '▦',
    tag: 'Tecnología',
    type: 'PNG',
  },
  {
    id: 'general',
    number: '04',
    title: 'General',
    subtitle: 'Perfil integral · Trayectoria · Habilidades',
    description:
      'Currículum general con un resumen completo de mi trayectoria, habilidades y experiencia.',
    file: '/cvs/CV_Agustin_Gomez.pdf',
    icon: '▥',
    tag: 'General',
    type: 'PDF',
  },
];

function App() {
  return (
    <main className="page-shell">
      <nav className="topbar" aria-label="Navegación principal">
        <a className="brand" href="#" aria-label="Inicio">
          <span className="brand-mark">AG</span>
          <span>PORTFOLIO <span className="brand-muted">/ CV</span></span>
        </a>
        <span className="topbar-note"><span className="status-dot" /> Documentos disponibles</span>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span /> CURRÍCULUMS VITALES</div>
        <h1>Agustín<br /><span>Gómez.</span></h1>
        <p className="hero-copy">
          Bienvenido. Desde esta página podés consultar y descargar mis
          currículums en PDF para imprimir.
        </p>
        <div className="hero-foot">
          <span className="line" />
          <span>SELECCIONÁ EL PERFIL QUE NECESITÁS</span>
        </div>
      </section>

      <section className="cv-section" aria-labelledby="cv-heading">
        <div className="section-heading">
          <div>
            <p className="section-kicker">ARCHIVOS</p>
            <h2 id="cv-heading">Mis currículums</h2>
          </div>
            <span className="file-count">04 DOCUMENTOS</span>
        </div>

        <div className="cv-grid">
          {cvs.map((cv) => (
            <article className="cv-card" key={cv.id}>
              <div className="card-top">
                <span className="card-number">{cv.number} / {cv.type}</span>
                <span className="card-icon" aria-hidden="true">{cv.icon}</span>
              </div>
              <div className="card-content">
                <span className="tag">{cv.tag}</span>
                <h3>{cv.title}</h3>
                <p className="card-subtitle">{cv.subtitle}</p>
                <p className="card-description">{cv.description}</p>
              </div>
              <div className="card-actions">
                <a className="download-button" href={cv.file} download>
                  <span>Descargar {cv.type}</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a className="preview-link" href={cv.file} target="_blank" rel="noreferrer">
                  Ver documento <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>AG <span className="footer-muted">© {new Date().getFullYear()}</span></span>
        <span>Gracias por tu tiempo.</span>
      </footer>
    </main>
  );
}

export default App;
