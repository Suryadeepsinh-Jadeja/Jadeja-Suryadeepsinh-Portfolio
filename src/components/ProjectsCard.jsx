import Card from "./Card";
import { projects } from "../data/projects";

export default function ProjectsCard() {
  return (
    <Card icon="🗂" title="Projects" className="md:row-span-2">
      <ul className="flex flex-col gap-5">
        {projects.map((project) => (
          <li key={project.name} className="border-b border-space-border pb-5 last:border-0 last:pb-0">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-medium text-white">{project.name}</span>
              <span className="text-xs text-space-muted">{project.period}</span>
            </div>
            <p className="mt-1 text-sm text-space-muted">{project.description}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-space-border px-2 py-0.5 text-xs text-space-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
            {(project.repoUrl || project.demoUrl) && (
              <div className="mt-2 flex gap-3 text-xs">
                {project.repoUrl && (
                  <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-space-accent hover:underline">
                    Code
                  </a>
                )}
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noreferrer" className="text-space-accent hover:underline">
                    Live
                  </a>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}
