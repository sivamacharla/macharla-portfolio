import { Activity, ArrowRight, Database, MonitorSmartphone, Search, Server, Workflow } from 'lucide-react';
import Link from 'next/link';
import { layers, type Layer } from '@/content/architecture';
import { findProject } from '@/content/projects';
import { SkillName } from './skill-groups';

const ICON: Record<Layer['id'], typeof Server> = { interface: MonitorSmartphone, api: Server, agent: Workflow, retrieval: Search, data: Database, evaluation: Activity };

/**
 * The layers of an AI application. Choosing one shows what it does, with what, and in which project.
 * These are radio buttons, so it needs no script and the arrow keys work. globals.css shows the chosen panel.
 */
export function SkillArchitecture() {
  return (
    <div className="architecture">
      <fieldset data-reveal="flow" className="flow">
        <legend className="sr-only">Choose a layer of the system</legend>
        {layers.map((layer, i) => {
          const Icon = ICON[layer.id];
          return (
            <div key={layer.id} className="flow-step" style={{ '--i': i }}>
              <label className="flow-node">
                <input type="radio" name="layer" value={layer.id} defaultChecked={i === 2} className="sr-only" />
                <Icon className="size-5 shrink-0" aria-hidden="true" />
                <span>{layer.name}</span>
              </label>
              {layer.passes ? <span className="flow-link" aria-hidden="true"><span>{layer.passes}</span></span> : null}
            </div>
          );
        })}
      </fieldset>
      <div className="flow-panels">
        {layers.map((layer) => (
          <section key={layer.id} data-layer={layer.id} aria-label={layer.name} className="flow-panel">
            <div>
              <h3 className="text-xl">{layer.name}</h3>
              <p className="mt-3 max-w-[30rem] text-pretty">{layer.role}</p>
              <ul className="mt-5 flex max-w-[32rem] flex-wrap gap-x-5 gap-y-2">
                {layer.technologies.map((name) => <li key={name}><SkillName name={name} /></li>)}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-normal text-muted">Where I have done this</h4>
              <ul className="mt-2 divide-y divide-line">
                {layer.examples.map(({ project, text }) => (
                  <li key={project}>
                    <Link href={`/projects/${project}`} className="group block py-3">
                      <span className="flex items-center gap-2 font-medium group-hover:text-accent">
                        {findProject(project)?.name}
                        <ArrowRight className="arrow size-4" aria-hidden="true" />
                      </span>
                      <span className="mt-0.5 block text-muted">{text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
