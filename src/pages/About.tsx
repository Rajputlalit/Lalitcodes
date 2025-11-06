import { motion } from "motion/react";
import { GraduationCap, Award, Heart, Target } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const values = [
    {
      icon: Heart,
      title: "Passion for Coding",
      description: "I love creating elegant solutions to complex problems and bringing ideas to life through code.",
    },
    {
      icon: Target,
      title: "Detail-Oriented",
      description: "Meticulous attention to detail ensures pixel-perfect designs and clean, maintainable code.",
    },
    {
      icon: GraduationCap,
      title: "Continuous Learning",
      description: "Always staying updated with the latest web technologies and best practices in development.",
    },
    {
      icon: Award,
      title: "Quality Focused",
      description: "Committed to delivering high-quality work that exceeds expectations and industry standards.",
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
            About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Me</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Learn more about my journey, skills, and what drives me as a frontend developer
          </p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 mb-16"
        >
          {/* Left Column - Story */}
          <motion.div variants={itemVariants} className="space-y-6">
            <Card className="bg-white/60 backdrop-blur-lg border-white/50 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-gray-900 mb-4">My Story</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Hello! I'm Lalit Rajput, a passionate Frontend Web Developer with a strong foundation in modern web technologies. 
                    My journey into the world of web development began with a fascination for creating interactive and visually appealing digital experiences.
                  </p>
                  <p>
                    Over the past 2 years, I've had the privilege of teaching coding to students at CBSE-affiliated schools, 
                    where I've helped shape the next generation of developers. This experience has not only honed my technical skills 
                    but also taught me the importance of clear communication and breaking down complex concepts.
                  </p>
                  <p>
                    I am certified from HARTRON Skill Center in Haryana for Frontend Development, which has equipped me with 
                    industry-standard practices and methodologies. My approach to development focuses on creating clean, 
                    maintainable code while ensuring exceptional user experiences.
                  </p>
                  <p>
                    When I'm not coding, I'm exploring new technologies, contributing to open-source projects, 
                    or sharing knowledge with the developer community.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Right Column - Education & Certifications */}
          <motion.div variants={itemVariants} className="space-y-6">
            <Card className="bg-gradient-to-br from-blue-600 to-purple-600 text-white border-0 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <GraduationCap className="h-8 w-8" />
                  <h3 className="text-white">Education</h3>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <h4 className="text-white mb-2">Frontend Development</h4>
                    <p className="text-white/80 text-sm">HARTRON Skill Center, Haryana</p>
                    <p className="text-white/60 text-sm mt-1">Certified Professional</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/60 backdrop-blur-lg border-white/50 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="h-8 w-8 text-purple-600" />
                  <h3 className="text-gray-900">Professional Experience</h3>
                </div>
                <div className="space-y-4">
                  <div className="border-l-4 border-purple-600 pl-4">
                    <h4 className="text-gray-900 mb-2">Coding Instructor</h4>
                    <p className="text-gray-600 text-sm">CBSE Affiliated Schools</p>
                    <p className="text-gray-500 text-sm mt-1">2 Years</p>
                    <p className="text-gray-600 text-sm mt-2">
                      Teaching programming fundamentals and web development to students, 
                      fostering creativity and problem-solving skills.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-center text-gray-900 mb-12">
            My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Values</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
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
                    <CardContent className="p-6 text-center">
                      <div className="inline-flex p-4 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl mb-4">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="text-gray-900 mb-3">{value.title}</h4>
                      <p className="text-gray-600 text-sm">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Fun Facts */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white"
        >
          <h2 className="text-center text-white mb-8">Fun Facts About Me</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl mb-2">☕</div>
              <p className="text-white/90">Coffee is my debugging tool</p>
            </div>
            <div>
              <div className="text-4xl mb-2">🎨</div>
              <p className="text-white/90">Love creating pixel-perfect designs</p>
            </div>
            <div>
              <div className="text-4xl mb-2">🚀</div>
              <p className="text-white/90">Always learning new technologies</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
