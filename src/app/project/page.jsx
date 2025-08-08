import ProjectCard from '@/components/ProjectCard'
import { projectsData } from '@/constants/data'

export const metadata = {
  title: 'My Projects',
  description: 'Collection of my work projects',
}

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center dark:text-white">
        My Projects
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </div>
  )
}