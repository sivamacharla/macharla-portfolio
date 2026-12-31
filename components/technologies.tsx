import { technologies } from '@/content/technologies';
import { TechLogo } from './tech-logo';

export function Technologies() {
  return (
    <ul data-reveal="group" className="tech-list">
      {technologies.map(({ name, icon, tint }, i) => (
        <li key={name} style={{ '--i': i }}>
          <TechLogo icon={icon} tint={tint} />
          {name}
        </li>
      ))}
    </ul>
  );
}
