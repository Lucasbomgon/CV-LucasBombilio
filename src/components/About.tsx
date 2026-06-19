import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">Sobre <span className="text-gradient">Mim</span></h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {/* Perfil Profissional */}
          <div className="glass-panel animate-fade-up" style={{ padding: '30px' }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '15px' }}>Perfil Profissional</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Desenvolvedor Back-end em formação, com foco em C# e ASP.NET Core (.NET 8), aliado ao conhecimento Front-End em React. Tenho experiência na criação de APIs RESTful, integração com bancos de dados relacionais usando Entity Framework Core e aplicação de boas práticas como testes unitários e autenticação JWT.
              <br /><br />
              Busco evoluir tecnicamente em ambientes corporativos, contribuindo no desenvolvimento de sistemas reais, prezando pela qualidade do código e metodologias modernas.
            </p>

            <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-secondary)', marginTop: '30px', marginBottom: '15px' }}>Experiência Profissional</h3>
            <div style={{ color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--text-main)' }}>CCONET - Estágio em Suporte (2025-2026)</strong>
              <ul style={{ listStyleType: 'disc', paddingLeft: '20px', marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <li>Manutenção e suporte a sistemas internos.</li>
                <li>Correção de bugs e implementação de melhorias em funcionalidades.</li>
                <li>Execução e validação de testes unitários.</li>
                <li>Atendimento e suporte a clientes para resolução de dúvidas e problemas técnicos.</li>
              </ul>
            </div>
          </div>

          {/* Formação e Competências */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div className="glass-panel animate-fade-up" style={{ padding: '30px', animationDelay: '0.2s' }}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginBottom: '15px' }}>Formação Acadêmica</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                <strong>Tecnólogo em Análise e Desenvolvimento de Sistemas</strong><br />
                Estácio – Cursando
              </p>
            </div>

            <div className="glass-panel animate-fade-up" style={{ padding: '30px', animationDelay: '0.4s' }}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginBottom: '15px' }}>Competências</h3>
              <ul style={{ color: 'var(--text-secondary)', listStyleType: 'disc', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li>Facilidade para aprender novas tecnologias e ferramentas.</li>
                <li>Boa comunicação e trabalho em equipe.</li>
                <li>Proatividade e interesse em evolução contínua.</li>
                <li>Transparência na comunicação de impedimentos.</li>
                <li>Compromisso com boas práticas de desenvolvimento.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
