import React from 'react'
import { ResumeData } from '@/types/resume'
import { formatDate } from '@/lib/utils'
import { Mail, Phone, MapPin, Globe, Linkedin, Github, Calendar, Award } from 'lucide-react'

interface ProfessionalTemplateProps {
  data: ResumeData
}

export const ProfessionalTemplate: React.FC<ProfessionalTemplateProps> = ({ data }) => {
  const { personalInfo, education, experience, projects, skills } = data

  return (
    <div className="max-w-4xl mx-auto bg-white text-gray-900 shadow-xl">
      {/* Professional Header */}
      <div className="bg-slate-900 text-white p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <h1 className="text-4xl font-bold mb-3 leading-tight">
              {personalInfo.name || 'Your Name'}
            </h1>
            {personalInfo.position && (
              <p className="text-xl text-slate-300 mb-4 font-medium">{personalInfo.position}</p>
            )}
            {personalInfo.summary && (
              <p className="text-slate-200 leading-relaxed text-sm max-w-2xl">
                {personalInfo.summary}
              </p>
            )}
          </div>
          <div className="space-y-2 text-sm">
            {personalInfo.email && (
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2 text-slate-300">
                <Phone className="w-4 h-4" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4" />
                <span>{personalInfo.location}</span>
              </div>
            )}
            <div className="flex gap-3 pt-2">
              {personalInfo.website && (
                <a href={personalInfo.website} className="text-slate-300 hover:text-white transition-colors">
                  <Globe className="w-5 h-5" />
                </a>
              )}
              {personalInfo.linkedin && (
                <a href={personalInfo.linkedin} className="text-slate-300 hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {personalInfo.github && (
                <a href={personalInfo.github} className="text-slate-300 hover:text-white transition-colors">
                  <Github className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Professional Experience */}
            {experience.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-8 bg-slate-900"></div>
                  <h2 className="text-2xl font-bold text-gray-900">PROFESSIONAL EXPERIENCE</h2>
                </div>
                <div className="space-y-6">
                  {experience.map((exp, index) => (
                    <div key={exp.id} className="relative">
                      {index > 0 && (
                        <div className="absolute left-0 top-0 w-0.5 h-full bg-slate-200"></div>
                      )}
                      <div className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-3 h-3 bg-slate-900 rounded-full mt-2"></div>
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900">{exp.position}</h3>
                              <p className="text-lg text-slate-700 font-semibold">{exp.company}</p>
                              {exp.location && (
                                <p className="text-gray-600 text-sm flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {exp.location}
                                </p>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-gray-600 mt-2 md:mt-0">
                              <Calendar className="w-4 h-4" />
                              <span className="text-sm font-medium">
                                {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}
                              </span>
                            </div>
                          </div>
                          <ul className="space-y-2 ml-4">
                            {exp.description.map((desc, descIndex) => (
                              <li key={descIndex} className="text-gray-700 leading-relaxed flex items-start gap-2">
                                <span className="text-slate-900 mt-1 text-sm">•</span>
                                <span>{desc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-8 bg-slate-900"></div>
                  <h2 className="text-2xl font-bold text-gray-900">PROJECTS</h2>
                </div>
                <div className="space-y-6">
                  {projects.map((project) => (
                    <div key={project.id} className="border-l-4 border-slate-200 pl-6">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                        <h3 className="text-xl font-bold text-gray-900">{project.name}</h3>
                        <div className="flex items-center gap-2 text-gray-600 mt-2 md:mt-0">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">
                            {formatDate(project.startDate)}
                            {project.endDate && ` – ${formatDate(project.endDate)}`}
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-700 mb-4 leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.map((tech, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-slate-100 text-slate-800 text-sm rounded-md font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-4 text-sm">
                        {project.link && (
                          <a href={project.link} className="text-slate-900 hover:text-slate-700 font-medium">
                            Live Demo →
                          </a>
                        )}
                        {project.github && (
                          <a href={project.github} className="text-slate-900 hover:text-slate-700 font-medium">
                            Source Code →
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Education */}
            {education.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <Award className="w-6 h-6 text-slate-900" />
                  <h2 className="text-xl font-bold text-gray-900">EDUCATION</h2>
                </div>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.id} className="bg-slate-50 rounded-lg p-4">
                      <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                      <p className="text-slate-700 font-medium">{edu.field}</p>
                      <p className="text-gray-600 text-sm">{edu.institution}</p>
                      {edu.gpa && (
                        <p className="text-gray-600 text-sm">GPA: {edu.gpa}</p>
                      )}
                      {edu.description && (
                        <p className="text-gray-600 text-xs mt-2">{edu.description}</p>
                      )}
                      <div className="flex items-center gap-2 text-gray-600 text-sm mt-2">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(edu.startDate)} – {formatDate(edu.endDate)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Skills */}
            {skills.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <Award className="w-6 h-6 text-slate-900" />
                  <h2 className="text-xl font-bold text-gray-900">SKILLS</h2>
                </div>
                <div className="space-y-6">
                  {Object.entries(
                    skills.reduce((acc, skill) => {
                      if (!acc[skill.category]) acc[skill.category] = []
                      acc[skill.category].push(skill)
                      return acc
                    }, {} as Record<string, typeof skills>)
                  ).map(([category, categorySkills]) => (
                    <div key={category}>
                      <h3 className="font-bold text-slate-900 mb-3 text-sm uppercase tracking-wide">{category}</h3>
                      <div className="space-y-2">
                        {categorySkills.map((skill) => (
                          <div key={skill.id} className="flex justify-between items-center">
                            <span className="text-sm text-gray-700 font-medium">{skill.name}</span>
                            <div className="flex items-center gap-1">
                              <div className="w-16 bg-slate-200 rounded-full h-1.5">
                                <div 
                                  className="bg-slate-900 h-1.5 rounded-full"
                                  style={{
                                    width: skill.level === 'Expert' ? '100%' : 
                                           skill.level === 'Advanced' ? '80%' : 
                                           skill.level === 'Intermediate' ? '60%' : '40%'
                                  }}
                                ></div>
                              </div>
                              <span className="text-xs text-gray-500 w-12 text-right">
                                {skill.level.slice(0, 3)}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
