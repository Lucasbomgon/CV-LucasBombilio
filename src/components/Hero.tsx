import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="section hero-section animate-fade-up">
      <div className="container">
        <div className="glass-panel" style={{ padding: '60px', textAlign: 'center' }}>
          <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '20px' }}>
            Olá, eu sou o Lucas Bombilio
          </h1>
          <h2 style={{ fontSize: '2rem', marginBottom: '15px' }}>Desenvolvedor Full Stack (.NET & React)</h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '40px', maxWidth: '700px', margin: '0 auto 40px' }}>
            Estudante de Tecnologia focado na criação de APIs RESTful robustas com C# e ASP.NET Core, integradas a aplicações Front-End modernas e responsivas utilizando React.
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <a href="#projects" className="btn btn-primary">Ver Projetos</a>
            <a href="#contact" className="btn btn-outline">Entre em Contato</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
