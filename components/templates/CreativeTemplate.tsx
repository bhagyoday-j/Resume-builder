import React from 'react'
import { ResumeData } from '@/types/resume'
import { formatDate } from '@/lib/utils'
import { Mail, Phone, MapPin, Globe, Linkedin, Github, Star, Briefcase, GraduationCap, Code, Award } from 'lucide-react'

interface CreativeTemplateProps {
  data: ResumeData
}

export const CreativeTemplate: React.FC<CreativeTemplateProps> = ({ data }) => {
  const { personalInfo, education, experience, projects, skills } = data

  const getSkillStars = (level: string) => {
    const levels = {
      'Beginner': 1,
      'Intermediate': 2,
      'Advanced': 3,
      'Expert': 4
    }
    return levels[level as keyof typeof levels] || 1
  }

  return (
    <div className="max-w-4xl mx-auto bg-white text-gray-900 shadow-2xl">
      {/* Creative Header with Gradient */}
      <div className="relative">
        <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white p-12">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative z-10">
            <div className="text-center mb-8">
              <div className="inline-block p-4 bg-white bg-opacity-20 rounded-full mb-6">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                  <span className="text-3xl font-bold text-purple-600">
                    {personalInfo.name ? personalInfo.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'YU'}
                  </span>
                </div>
              </div>
              <h1 className="text-5xl font-bold mb-3 tracking-tight">
                {personalInfo.name || 'Your Name'}
              </h1>
              {personalInfo.position && (
                <p className="text-2xl text-purple-100 font-light mb-6">{personalInfo.position}</p>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {personalInfo.email && (
                <div className="flex items-center gap-3 bg-white bg-opacity-20 rounded-lg p-3">
                  <Mail className="w-5 h-5" />
                  <span>{personalInfo.email}</span>
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex items-center gap-3 bg-white bg-opacity-20 rounded-lg p-3">
                  <Phone className="w-5 h-5" />
                  <span>{personalInfo.phone}</span>
                </div>
              )}
              {personalInfo.location && (
                <div className="flex items-center gap-3 bg-white bg-opacity-20 rounded-lg p-3">
                  <MapPin className="w-5 h-5" />
                  <span>{personalInfo.location}</span>
                </div>
              )}
              <div className="flex items-center gap-4 bg-white bg-opacity-20 rounded-lg p-3">
                {personalInfo.website && (
                  <a href={personalInfo.website} className="hover:text-purple-200 transition-colors">
                    <Globe className="w-5 h-5" />
                  </a>
                )}
                {personalInfo.linkedin && (
                  <a href={personalInfo.linkedin} className="hover:text-purple-200 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
                {personalInfo.github && (
                  <a href={personalInfo.github} className="hover:text-purple-200 transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 bg-gradient-to-b from-purple-50 to-white">
        {/* About Section */}
        {personalInfo.summary && (
          <section className="mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-purple-100">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-6 h-6 text-purple-600" />
                <h2 className="text-3xl font-bold text-gray-900">About Me</h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">{personalInfo.summary}</p>
            </div>
          </section>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Experience */}
            {experience.length > 0 && (
              <section>
                <div className="bg-white rounded-2xl shadow-lg p-8 border border-purple-100">
                  <div className="flex items-center gap-3 mb-6">
                    <Briefcase className="w-6 h-6 text-purple-600" />
                    <h2 className="text-3xl font-bold text-gray-900">Experience</h2>
                  </div>
                  <div className="space-y-6">
                    {experience.map((exp, index) => (
                      <div key={exp.id} className="relative">
                        <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
                        <div className="pl-8">
                          <div className="absolute left-0 top-2 w-4 h-4 bg-purple-600 rounded-full border-4 border-white shadow"></div>
                          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{exp.position}</h3>
                            <p className="text-lg text-purple-600 font-semibold mb-2">{exp.company}</p>
                            {exp.location && (
                              <p className="text-gray-600 text-sm mb-3">{exp.location}</p>
                            )}
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                              <span>{formatDate(exp.startDate)}</span>
                              <span>–</span>
                              <span>{exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                            </div>
                            <ul className="space-y-2">
                              {exp.description.map((desc, descIndex) => (
                                <li key={descIndex} className="text-gray-700 flex items-start gap-2">
                                  <span className="text-purple-600 mt-1">▸</span>
                                  <span>{desc}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Education */}
            {education.length > 0 && (
              <section>
                <div className="bg-white rounded-2xl shadow-lg p-8 border border-purple-100">
                  <div className="flex items-center gap-3 mb-6">
                    <GraduationCap className="w-6 h-6 text-purple-600" />
                    <h2 className="text-3xl font-bold text-gray-900">Education</h2>
                  </div>
                  <div className="space-y-6">
                    {education.map((edu) => (
                      <div key={edu.id} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{edu.degree}</h3>
                        <p className="text-lg text-purple-600 font-semibold mb-1">{edu.field}</p>
                        <p className="text-gray-700 font-medium mb-2">{edu.institution}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>{formatDate(edu.startDate)} – {formatDate(edu.endDate)}</span>
                          {edu.gpa && <span>• GPA: {edu.gpa}</span>}
                        </div>
                        {edu.description && (
                          <p className="text-gray-600 mt-3">{edu.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <section>
                <div className="bg-white rounded-2xl shadow-lg p-8 border border-purple-100">
                  <div className="flex items-center gap-3 mb-6">
                    <Code className="w-6 h-6 text-purple-600" />
                    <h2 className="text-3xl font-bold text-gray-900">Projects</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map((project) => (
                      <div key={project.id} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{project.name}</h3>
                        <p className="text-gray-700 text-sm mb-4">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.technologies.map((tech, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-purple-600 text-white text-xs rounded-full font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">
                            {formatDate(project.startDate)}
                            {project.endDate && ` – ${formatDate(project.endDate)}`}
                          </span>
                          <div className="flex gap-3">
                            {project.link && (
                              <a href={project.link} className="text-purple-600 hover:text-purple-800 font-medium">
                                Demo
                              </a>
                            )}
                            {project.github && (
                              <a href={project.github} className="text-purple-600 hover:text-purple-800 font-medium">
                                Code
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Skills */}
            {skills.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-purple-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Skills</h2>
                <div className="space-y-6">
                  {Object.entries(
                    skills.reduce((acc, skill) => {
                      if (!acc[skill.category]) acc[skill.category] = []
                      acc[skill.category].push(skill)
                      return acc
                    }, {} as Record<string, typeof skills>)
                  ).map(([category, categorySkills]) => (
                    <div key={category}>
                      <h3 className="font-bold text-purple-600 mb-3">{category}</h3>
                      <div className="space-y-3">
                        {categorySkills.map((skill) => (
                          <div key={skill.id}>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                              <span className="text-xs text-gray-500">{skill.level}</span>
                            </div>
                            <div className="flex gap-1">
                              {[...Array(4)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < getSkillStars(skill.level)
                                      ? 'text-purple-600 fill-current'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
