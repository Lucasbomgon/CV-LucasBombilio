import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Repository {
  id: number;
  name: string;
  description: string;
  html_url: string;
  language: string;
}

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Repository[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Exemplo usando axios para consumir a API pública do GitHub.
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://api.github.com/users/Lucasbomgon/repos?sort=updated&per_page=6');
        setProjects(response.data);
      } catch (err) {
        setError('Não foi possível carregar os projetos no momento.');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Meus <span className="text-gradient">Projetos</span></h2>
        
        {loading && <p style={{ textAlign: 'center' }}>Carregando projetos...</p>}
        {error && <p style={{ textAlign: 'center', color: 'red' }}>{error}</p>}
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {!loading && !error && projects.map(repo => (
            <div key={repo.id} className="glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)' }}>{repo.name}</h3>
              <p style={{ color: 'var(--text-secondary)', flexGrow: 1 }}>{repo.description || 'Sem descrição disponível.'}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
                <span style={{ fontSize: '0.9rem', padding: '4px 10px', background: 'hsla(0,0%,100%,0.1)', borderRadius: '20px' }}>
                  {repo.language || 'N/A'}
                </span>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                  Ver Código
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
