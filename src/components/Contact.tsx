import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="section" style={{ paddingBottom: '120px' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        <h2 className="section-title">Entre em <span className="text-gradient">Contato</span></h2>
        
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          
          {/* Informações de Contato */}
          <div className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', maxWidth: '500px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '10px' }}>Informações</h3>
            
            <div>
              <strong style={{ color: 'var(--text-main)' }}>Localização:</strong>
              <p style={{ color: 'var(--text-secondary)' }}>Curitiba – PR</p>
            </div>
            
            <div>
              <strong style={{ color: 'var(--text-main)' }}>Telefone / WhatsApp:</strong>
              <p style={{ color: 'var(--text-secondary)' }}>+55 41 99770-6438</p>
            </div>
            
            <div>
              <strong style={{ color: 'var(--text-main)' }}>E-mail:</strong>
              <p style={{ color: 'var(--text-secondary)' }}>
                <a href="mailto:lucas.bom.gon2132@gmail.com" style={{ textDecoration: 'underline' }}>
                  lucas.bom.gon2132@gmail.com
                </a>
              </p>
            </div>
            
            <div>
              <strong style={{ color: 'var(--text-main)' }}>LinkedIn:</strong>
              <p style={{ color: 'var(--text-secondary)' }}>
                <a href="https://linkedin.com/in/lucasbombilio" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>
                  linkedin.com/in/lucasbombilio
                </a>
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
