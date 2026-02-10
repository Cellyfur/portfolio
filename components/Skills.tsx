'use client';

import { useEffect, useRef, useState } from 'react';

interface Skill {
  icon: string;
  name: string;
  level: number;
}

const skills: Skill[] = [
  { icon: '💻', name: 'Développement Web', level: 90 },
  { icon: '🎨', name: 'Design UI/UX', level: 85 },
  { icon: '📱', name: 'Apps Mobile', level: 75 },
  { icon: '✨', name: 'Créativité', level: 95 },
  { icon: '🚀', name: 'Innovation', level: 88 },
  { icon: '☕', name: 'Expertise Café', level: 100 },
];

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="section" ref={sectionRef}>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div key={index} className="skill-item">
            <div className="skill-icon">{skill.icon}</div>
            <div className="skill-name">{skill.name}</div>
            <div className="skill-level">
              <div
                className="skill-progress"
                style={{
                  width: isVisible ? `${skill.level}%` : '0%',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
