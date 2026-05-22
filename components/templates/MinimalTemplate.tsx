import React from 'react'
import { ResumeData } from '@/types/resume'
import { formatDate } from '@/lib/utils'
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react'

interface MinimalTemplateProps {
  data: ResumeData
}

export const MinimalTemplate: React.FC<MinimalTemplateProps> = ({ data }) => {
  const { personalInfo, education, experience, projects, skills } = data

  return (
    <div className="max-w-4xl mx-auto bg-white text-gray-900 p-12">
      {/* Header - Clean and Simple */}
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-light text-gray-900 mb-4 tracking-wide">
          {personalInfo.name || 'Your Name'}
        </h1>
        {personalInfo.position && (
          <p className="text-xl text-gray-600 mb-6 font-light">{personalInfo.position}</p>
        )}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{personalInfo.location}</span>
            </div>
          )}
          <div className="flex gap-4">
            {personalInfo.website && (
              <a href={personalInfo.website} className="text-gray-600 hover:text-gray-900 transition-colors">
                <Globe className="w-4 h-4" />
              </a>
            )}
            {personalInfo.linkedin && (
              <a href={personalInfo.linkedin} className="text-gray-600 hover:text-gray-900 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {personalInfo.github && (
              <a href={personalInfo.github} className="text-gray-600 hover:text-gray-900 transition-colors">
                <Github className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-12">
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed text-center font-light">
              {personalInfo.summary}
            </p>
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-light text-gray-900 mb-8 text-center tracking-wide">
            EXPERIENCE
          </h2>
          <div className="space-y-8">
            {experience.map((exp) => (
              <div key={exp.id} className="border-l-2 border-gray-200 pl-8">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <div>
                    <h3 className="text-xl font-medium text-gray-900">{exp.position}</h3>
                    <p className="text-lg text-gray-600 font-light">{exp.company}</p>
                    {exp.location && (
                      <p className="text-sm text-gray-500 mt-1">{exp.location}</p>
                    )}
                  </div>
                  <div className="text-sm text-gray-500 mt-2 md:mt-0">
                    {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </div>
                </div>
                <div className="space-y-2">
                  {exp.description.map((desc, index) => (
                    <p key={index} className="text-gray-700 leading-relaxed">
                      {desc}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-light text-gray-900 mb-8 text-center tracking-wide">
            EDUCATION
          </h2>
          <div className="space-y-6">
            {education.map((edu) => (
              <div key={edu.id} className="text-center">
                <h3 className="text-xl font-medium text-gray-900">
                  {edu.degree} in {edu.field}
                </h3>
                <p className="text-lg text-gray-600 font-light">{edu.institution}</p>
                <div className="flex justify-center items-center gap-4 text-sm text-gray-500 mt-2">
                  <span>{formatDate(edu.startDate)} – {formatDate(edu.endDate)}</span>
                  {edu.gpa && <span>• GPA: {edu.gpa}</span>}
                </div>
                {edu.description && (
                  <p className="text-gray-700 mt-2 max-w-2xl mx-auto">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-light text-gray-900 mb-8 text-center tracking-wide">
            PROJECTS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="text-center">
                <h3 className="text-xl font-medium text-gray-900 mb-2">{project.name}</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex justify-center items-center gap-2 text-sm text-gray-500">
                  <span>{formatDate(project.startDate)}</span>
                  {project.endDate && <span>– {formatDate(project.endDate)}</span>}
                </div>
                <div className="flex justify-center gap-4 mt-3">
                  {project.link && (
                    <a href={project.link} className="text-gray-600 hover:text-gray-900 text-sm">
                      View Project
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} className="text-gray-600 hover:text-gray-900 text-sm">
                      Source Code
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-light text-gray-900 mb-8 text-center tracking-wide">
            SKILLS
          </h2>
          <div className="max-w-3xl mx-auto">
            {Object.entries(
              skills.reduce((acc, skill) => {
                if (!acc[skill.category]) acc[skill.category] = []
                acc[skill.category].push(skill)
                return acc
              }, {} as Record<string, typeof skills>)
            ).map(([category, categorySkills]) => (
              <div key={category} className="mb-6 text-center">
                <h3 className="text-lg font-medium text-gray-900 mb-4">{category}</h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {categorySkills.map((skill) => (
                    <span
                      key={skill.id}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full text-sm"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
