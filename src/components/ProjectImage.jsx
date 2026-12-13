import { ImagePlus } from 'lucide-react'

// Screenshot, or a clearly marked placeholder when the project has no image yet.
export default function ProjectImage({ project, className = '' }) {
  if (!project.image) {
    return (
      <div className={`flex flex-col items-center justify-center gap-3 bg-[#15122b] text-muted ${className}`}>
        <ImagePlus className="size-8" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-sm">Screenshot to be added</span>
      </div>
    )
  }
  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      width="1280"
      height="640"
      loading="lazy"
      decoding="async"
      className={`object-cover object-left-top ${className}`}
    />
  )
}
