import { motion } from "motion/react";
import { Card, CardContent } from "../components/ui/card";
import { Code2, Palette, Zap, Database } from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      category: "Frontend Technologies",
      icon: Code2,
      color: "from-blue-600 to-cyan-600",
      skills: [
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 90 },
        { name: "JavaScript (ES6+)", level: 88 },
        { name: "React.js 19", level: 92 },
        { name: "Tailwind CSS 4", level: 90 },
      ],
    },
    {
      category: "Libraries & Frameworks",
      icon: Zap,
      color: "from-purple-600 to-pink-600",
      skills: [
        { name: "Three.js", level: 75 },
        { name: "Swiper.js", level: 85 },
        { name: "React Router", level: 90 },
        { name: "React Hooks", level: 92 },
        { name: "Motion/Framer Motion", level: 80 },
      ],
    },
    {
      category: "Design & UI/UX",
      icon: Palette,
      color: "from-orange-600 to-red-600",
      skills: [
        { name: "Responsive Design", level: 95 },
        { name: "Flexbox & Grid", level: 93 },
        { name: "UI/UX Principles", level: 85 },
        { name: "Animation", level: 82 },
        { name: "Accessibility", level: 80 },
      ],
    },
    {
      category: "State Management",
      icon: Database,
      color: "from-green-600 to-teal-600",
      skills: [
        { name: "Props & State", level: 95 },
        { name: "Context API", level: 88 },
        { name: "React Hooks (useState, useEffect)", level: 92 },
        { name: "Component Composition", level: 90 },
        { name: "Virtual DOM", level: 85 },
      ],
    },
  ];

  const tools = [
    "VS Code",
    "Git & GitHub",
    "npm/yarn",
    "Chrome DevTools",
    "Figma",
    "Webpack",
    "Babel",
    "ESLint",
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
            My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Skills</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and expertise in modern web development
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
              >
                <Card className="h-full bg-white/60 backdrop-blur-lg border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`p-3 bg-gradient-to-br ${category.color} rounded-xl`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-gray-900">{category.category}</h3>
                    </div>

                    <div className="space-y-6">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.div
                          key={skillIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: skillIndex * 0.1, duration: 0.4 }}
                        >
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-700">{skill.name}</span>
                            <span className="text-gray-500 text-sm">{skill.level}%</span>
                          </div>
                          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ delay: skillIndex * 0.1 + 0.3, duration: 0.8 }}
                              className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Tools & Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-center text-gray-900 mb-8">
            Tools & <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Technologies</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="px-6 py-3 bg-white/60 backdrop-blur-lg border-2 border-white/50 rounded-full shadow-lg hover:shadow-xl hover:border-purple-300 transition-all duration-300"
              >
                <span className="text-gray-700">{tool}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack Showcase - Bento Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-center text-gray-900 mb-8">
            My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Tech Stack</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {[
              { name: "React.js", version: "19" },
              { name: "Tailwind", version: "CSS4" },
              { name: "JavaScript", version: "ES6+" },
              { name: "HTML5", version: "" },
              { name: "CSS3", version: "" },
              { name: "Three.js", version: "" },
              { name: "Swiper.js", version: "" },
              { name: "React Router", version: "" },
              { name: "React Hooks", version: "" },
              { name: "Props & State", version: "" },
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ y: -10 }}
                className="aspect-square bg-white/60 backdrop-blur-lg border-white/50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col items-center justify-center p-4 text-center group cursor-pointer"
              >
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                  {tech.name}
                </div>
                {tech.version && (
                  <span className="text-xs text-gray-500 mt-1">{tech.version}</span>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skill Level Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 text-white text-center"
        >
          <h3 className="text-white mb-4">Continuous Learning</h3>
          <p className="text-white/90 max-w-2xl mx-auto">
            I'm constantly expanding my skill set and staying up-to-date with the latest trends and technologies 
            in frontend development. Every project is an opportunity to learn and grow.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
