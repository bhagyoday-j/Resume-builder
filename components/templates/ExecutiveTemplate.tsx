import React from 'react'
import { ResumeData } from '@/types/resume'
import { formatDate } from '@/lib/utils'
import { Mail, Phone, MapPin, Globe, Linkedin, Github, Calendar, Award, Target, TrendingUp } from 'lucide-react'

interface ExecutiveTemplateProps {
  data: ResumeData
}

export const ExecutiveTemplate: React.FC<ExecutiveTemplateProps> = ({ data }) => {
  const { personalInfo, education, experience, projects, skills } = data

  return (
    <div className="max-w-4xl mx-auto bg-white text-gray-900 shadow-2xl">
      {/* Premium Executive Header */}
      <div className="relative">
        <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white p-12">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
          <div className="relative z-10">
            <div className="text-center">
              <div className="inline-block mb-6">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-2xl">
                  <span className="text-4xl font-bold text-white">
                    {personalInfo.name ? personalInfo.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'YU'}
                  </span>
                </div>
              </div>
              <h1 className="text-5xl font-bold mb-4 tracking-tight leading-tight">
                {personalInfo.name || 'Your Name'}
              </h1>
              {personalInfo.position && (
                <p className="text-2xl text-gray-300 mb-8 font-light">{personalInfo.position}</p>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto text-lg">
                {personalInfo.email && (
                  <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur rounded-lg p-4">
                    <Mail className="w-5 h-5" />
                    <span>{personalInfo.email}</span>
                  </div>
                )}
                {personalInfo.phone && (
                  <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur rounded-lg p-4">
                    <Phone className="w-5 h-5" />
                    <span>{personalInfo.phone}</span>
                  </div>
                )}
                {personalInfo.location && (
                  <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur rounded-lg p-4">
                    <MapPin className="w-5 h-5" />
                    <span>{personalInfo.location}</span>
                  </div>
                )}
              </div>
              
              <div className="flex justify-center gap-6 mt-6">
                {personalInfo.website && (
                  <a href={personalInfo.website} className="text-gray-300 hover:text-white transition-colors">
                    <Globe className="w-6 h-6" />
                  </a>
                )}
                {personalInfo.linkedin && (
                  <a href={personalInfo.linkedin} className="text-gray-300 hover:text-white transition-colors">
                    <Linkedin className="w-6 h-6" />
                  </a>
                )}
                {personalInfo.github && (
                  <a href={personalInfo.github} className="text-gray-300 hover:text-white transition-colors">
                    <Github className="w-6 h-6" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-10 bg-gradient-to-b from-gray-50 to-white">
        {/* Executive Summary */}
        {personalInfo.summary && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Target className="w-8 h-8 text-gray-900" />
              <h2 className="text-3xl font-bold text-gray-900 uppercase tracking-wide">Executive Summary</h2>
            </div>
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-l-4 border-gray-900 p-8 rounded-lg shadow-lg">
              <p className="text-gray-800 leading-relaxed text-lg font-light">
                {personalInfo.summary}
              </p>
            </div>
          </section>
        )}

        {/* Core Competencies */}
        {skills.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-8 h-8 text-gray-900" />
              <h2 className="text-3xl font-bold text-gray-900 uppercase tracking-wide">Core Competencies</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(
                skills.reduce((acc, skill) => {
                  if (!acc[skill.category]) acc[skill.category] = []
                  acc[skill.category].push(skill)
                  return acc
                }, {} as Record<string, typeof skills>)
              ).map(([category, categorySkills]) => (
                <div key={category} className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-lg border border-gray-200 shadow-md">
                  <h3 className="font-bold text-gray-900 mb-4 text-lg">{category}</h3>
                  <div className="space-y-3">
                    {categorySkills.map((skill) => (
                      <div key={skill.id} className="flex items-center justify-between">
                        <span className="text-gray-700 font-medium">{skill.name}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-gray-700 to-gray-900 h-2 rounded-full"
                              style={{
                                width: skill.level === 'Expert' ? '100%' : 
                                       skill.level === 'Advanced' ? '80%' : 
                                       skill.level === 'Intermediate' ? '60%' : '40%'
                              }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-600 font-medium w-16 text-right">
                            {skill.level}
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

        {/* Professional Experience */}
        {experience.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-8 h-8 text-gray-900" />
              <h2 className="text-3xl font-bold text-gray-900 uppercase tracking-wide">Professional Experience</h2>
            </div>
            <div className="space-y-8">
              {experience.map((exp, index) => (
                <div key={exp.id} className="relative">
                  {index < experience.length - 1 && (
                    <div className="absolute left-8 top-12 w-0.5 h-full bg-gray-300"></div>
                  )}
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-br from-gray-900 to-gray-700 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                        {index + 1}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-8 shadow-lg border border-gray-200">
                        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-4">
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.position}</h3>
                            <p className="text-xl text-gray-700 font-semibold mb-2">{exp.company}</p>
                            {exp.location && (
                              <p className="text-gray-600 flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                {exp.location}
                              </p>
                            )}
                          </div>
                          <div className="mt-4 lg:mt-0">
                            <div className="bg-gray-900 text-white px-4 py-2 rounded-lg text-center">
                              <div className="flex items-center gap-2 justify-center">
                                <Calendar className="w-4 h-4" />
                                <span className="font-medium">
                                  {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <ul className="space-y-3">
                          {exp.description.map((desc, descIndex) => (
                            <li key={descIndex} className="text-gray-700 leading-relaxed flex items-start gap-3">
                              <span className="text-gray-900 mt-1">▸</span>
                              <span className="text-lg">{desc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-8 h-8 text-gray-900" />
              <h2 className="text-3xl font-bold text-gray-900 uppercase tracking-wide">Education & Credentials</h2>
            </div>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id} className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-8 shadow-lg border border-gray-200">
                  <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start">
                    <div className="mb-4 lg:mb-0">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{edu.degree}</h3>
                      <p className="text-xl text-gray-700 font-semibold mb-1">{edu.field}</p>
                      <p className="text-gray-600 text-lg">{edu.institution}</p>
                      {edu.gpa && (
                        <p className="text-gray-600 mt-2">GPA: {edu.gpa}</p>
                      )}
                      {edu.description && (
                        <p className="text-gray-700 mt-3">{edu.description}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="bg-gray-900 text-white px-4 py-2 rounded-lg">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span className="font-medium">
                            {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Strategic Projects */}
        {projects.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Target className="w-8 h-8 text-gray-900" />
              <h2 className="text-3xl font-bold text-gray-900 uppercase tracking-wide">Strategic Projects</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {projects.map((project) => (
                <div key={project.id} className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-8 shadow-lg border border-gray-200">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{project.name}</h3>
                    <div className="bg-gray-900 text-white px-3 py-1 rounded text-sm">
                      {project.startDate && formatDate(project.startDate)}
                      {project.endDate && ` - ${formatDate(project.endDate)}`}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    {project.link && (
                      <a href={project.link} className="text-gray-900 hover:text-gray-700 font-medium flex items-center gap-2">
                        View Project →
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} className="text-gray-900 hover:text-gray-700 font-medium flex items-center gap-2">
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
    </div>
  )
}
