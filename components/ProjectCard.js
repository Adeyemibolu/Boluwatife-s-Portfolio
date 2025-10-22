export default function ProjectCard({title, description, tech, github, demo}) {
  return (
    <div className="panel">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-300 mb-3">{description}</p>
      <div className="mb-3">
        {tech.map(t => <span key={t} className="badge">{t}</span>)}
      </div>
      <div className="flex space-x-3">
        {github && <a href={github} target="_blank" rel="noreferrer" className="text-sm panel px-3 py-2">GitHub</a>}
        {demo && <a href={demo} target="_blank" rel="noreferrer" className="text-sm panel px-3 py-2">Live Demo</a>}
      </div>
    </div>
  )
}
