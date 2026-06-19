import React from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaDocker, FaDatabase, FaCode } from 'react-icons/fa';
import { SiTypescript, SiVite, SiWebpack, SiJest, SiEslint, SiPostgresql, SiMysql, SiSwagger } from 'react-icons/si';

const skillsData = [
  // Front-End
  { name: 'React', icon: <FaReact color="#61DAFB" size={40} /> },
  { name: 'JavaScript', icon: <FaJs color="#F7DF1E" size={40} /> },
  { name: 'TypeScript', icon: <SiTypescript color="#3178C6" size={40} /> },
  { name: 'HTML5', icon: <FaHtml5 color="#E34F26" size={40} /> },
  { name: 'CSS3', icon: <FaCss3Alt color="#1572B6" size={40} /> },
  // Back-End
  { name: 'C#', icon: <FaCode color="#239120" size={40} /> },
  { name: '.NET Core', icon: <FaCode color="#512BD4" size={40} /> },
  { name: 'EF Core', icon: <FaDatabase color="#A0A0A0" size={40} /> },
  { name: 'Node.js', icon: <FaNodeJs color="#339933" size={40} /> },
  // Banco de Dados & Ferramentas
  { name: 'PostgreSQL', icon: <SiPostgresql color="#336791" size={40} /> },
  { name: 'MySQL', icon: <SiMysql color="#4479A1" size={40} /> },
  { name: 'Docker', icon: <FaDocker color="#2496ED" size={40} /> },
  { name: 'Swagger', icon: <SiSwagger color="#85EA2D" size={40} /> },
  // Build & Qualidade
  { name: 'Vite', icon: <SiVite color="#646CFF" size={40} /> },
  { name: 'Webpack', icon: <SiWebpack color="#8DD6F9" size={40} /> },
  { name: 'Jest', icon: <SiJest color="#C21325" size={40} /> },
  { name: 'ESLint', icon: <SiEslint color="#4B32C3" size={40} /> },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Minhas <span className="text-gradient">Habilidades</span></h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px' }}>
          {skillsData.map((skill, index) => (
            <div key={index} className="glass-panel" style={{ padding: '30px 20px', textAlign: 'center', transition: 'var(--transition-bounce)' }}>
              <div style={{ marginBottom: '15px' }}>{skill.icon}</div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{skill.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
