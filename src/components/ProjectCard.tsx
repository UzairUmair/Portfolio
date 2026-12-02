import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {cover800, type Project} from '@/data/projects';

/** Web project tile shared by the homepage showcase and the projects page. */
export default function ProjectCard({project, className = '', sizes = '(max-width: 600px) 92vw, 45vw', eager = false, off}: {project: Project; className?: string; sizes?: string; eager?: boolean; off?: boolean}) {
  return <Link className={`featured-project ${className}`} href={`/work/${project.slug}`} data-cursor="View" data-off={off}>
    <div>
      <img src={project.cover} srcSet={`${cover800(project.cover)} 800w, ${project.cover} 1600w`} sizes={sizes} alt={`${project.title} interface`} width="1600" height="1100" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      <span className="project-open" aria-hidden="true"><ArrowUpRight /></span>
    </div>
    <span className="featured-label"><strong>{project.title}</strong><small>{project.category}</small></span>
  </Link>;
}
