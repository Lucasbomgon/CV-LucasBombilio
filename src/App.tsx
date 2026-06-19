import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <header style={{ padding: '20px 0', borderBottom: '1px solid var(--border-light)', position: 'sticky', top: 0, background: 'var(--glass-bg)', backdropFilter: 'var(--glass-backdrop)', zIndex: 100 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Meu<span className="text-gradient">Portfólio</span></h2>
          <nav>
            <ul style={{ display: 'flex', gap: '30px', fontWeight: 500 }}>
              <li><a href="#about" style={{ transition: 'color 0.3s' }} onMouseOver={e => (e.currentTarget.style.color = 'var(--accent-primary)')} onMouseOut={e => (e.currentTarget.style.color = '')}>Sobre</a></li>
              <li><a href="#skills" style={{ transition: 'color 0.3s' }} onMouseOver={e => (e.currentTarget.style.color = 'var(--accent-primary)')} onMouseOut={e => (e.currentTarget.style.color = '')}>Habilidades</a></li>
              <li><a href="#projects" style={{ transition: 'color 0.3s' }} onMouseOver={e => (e.currentTarget.style.color = 'var(--accent-primary)')} onMouseOut={e => (e.currentTarget.style.color = '')}>Projetos</a></li>
              <li><a href="#contact" style={{ transition: 'color 0.3s' }} onMouseOver={e => (e.currentTarget.style.color = 'var(--accent-primary)')} onMouseOut={e => (e.currentTarget.style.color = '')}>Contato</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <footer style={{ padding: '40px 0', textAlign: 'center', borderTop: '1px solid var(--border-light)', marginTop: 'auto' }}>
        <p style={{ color: 'var(--text-secondary)' }}>© {new Date().getFullYear()} Desenvolvido com React & Vite.</p>
      </footer>
    </>
  );
}

export default App;
