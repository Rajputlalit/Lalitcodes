import { motion } from "motion/react";
import { Card, CardContent } from "../components/ui/card";
import { GraduationCap, Award, Users, BookOpen, Code, TrendingUp } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      role: "Coding Instructor",
      organization: "CBSE Affiliated Schools",
      duration: "2 Years",
      type: "Teaching",
      description: "Teaching programming fundamentals and web development to students, creating engaging curriculum, and fostering problem-solving skills.",
      achievements: [
        "Taught 100+ students programming fundamentals",
        "Developed interactive coding lessons and projects",
        "Improved student engagement by 85% through hands-on activities",
        "Mentored students in building their first web applications",
      ],
      icon: GraduationCap,
      color: "from-blue-600 to-cyan-600",
    },
  ];

  const certifications = [
    {
      title: "Frontend Development",
      issuer: "HARTRON Skill Center, Haryana",
      date: "Certified Professional",
      description: "Comprehensive certification covering HTML5, CSS3, JavaScript, React.js, and modern frontend development practices.",
      icon: Award,
      color: "from-purple-600 to-pink-600",
    },
  ];

  const skills = [
    {
      title: "Technical Teaching",
      description: "Breaking down complex programming concepts into understandable lessons",
      icon: BookOpen,
    },
    {
      title: "Curriculum Development",
      description: "Creating engaging and effective coding curriculum for students",
      icon: Code,
    },
    {
      title: "Student Mentorship",
      description: "Guiding students through their learning journey and project development",
      icon: Users,
    },
    {
      title: "Continuous Improvement",
      description: "Always updating teaching methods with latest industry practices",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-gray-900 mb-4">
            My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Experience</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Professional journey, certifications, and achievements in web development and education
          </p>
        </motion.div>

        {/* Professional Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-gray-900 mb-8">
            Professional <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Experience</span>
          </h2>
          
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card className="bg-white/60 backdrop-blur-lg border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300 mb-6">
                  <CardContent className="p-8">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Icon & Badge */}
                      <div className="flex-shrink-0">
                        <div className={`inline-flex p-4 bg-gradient-to-br ${exp.color} rounded-2xl shadow-lg`}>
                          <Icon className="h-10 w-10 text-white" />
                        </div>
                        <div className="mt-4 inline-block px-4 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm rounded-full">
                          {exp.duration}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                          <div>
                            <h3 className="text-gray-900 mb-2">{exp.role}</h3>
                            <p className="text-gray-600">{exp.organization}</p>
                          </div>
                          <span className="inline-block mt-2 sm:mt-0 px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                            {exp.type}
                          </span>
                        </div>

                        <p className="text-gray-600 mb-4">{exp.description}</p>

                        <div className="space-y-2">
                          <h4 className="text-gray-900">Key Achievements:</h4>
                          <ul className="space-y-2">
                            {exp.achievements.map((achievement, i) => (
                              <motion.li
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.4 }}
                                className="flex items-start gap-2 text-gray-600"
                              >
                                <span className="text-purple-600 mt-1">✓</span>
                                <span>{achievement}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-gray-900 mb-8">
            Certifications & <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Credentials</span>
          </h2>
          
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card className="bg-gradient-to-br from-blue-600 to-purple-600 text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex flex-col sm:flex-row gap-6 items-start">
                      <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                        <Icon className="h-10 w-10 text-white" />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-white mb-2">{cert.title}</h3>
                        <p className="text-white/90 mb-1">{cert.issuer}</p>
                        <p className="text-white/70 text-sm mb-4">{cert.date}</p>
                        <p className="text-white/90">{cert.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Teaching Skills - Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-center text-gray-900 mb-12">
            Teaching & <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Mentorship Skills</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -10 }}
                >
                  <Card className="h-full bg-white/60 backdrop-blur-lg border-white/50 shadow-lg hover:shadow-2xl transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-3 rounded-xl">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-gray-900 mb-2">{skill.title}</h4>
                          <p className="text-gray-600 text-sm">{skill.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Impact Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="text-center mb-8">
            <h2 className="text-white mb-4">Making an Impact</h2>
            <p className="text-white/90 max-w-2xl mx-auto">
              Through teaching and development, I strive to create positive change in the tech community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-2">100+</div>
              <p className="text-white/90">Students Taught</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-2">50+</div>
              <p className="text-white/90">Projects Completed</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-2">2+</div>
              <p className="text-white/90">Years Experience</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
