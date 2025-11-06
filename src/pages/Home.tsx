import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, Download, Code, Sparkles } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32 bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Left Content */}
            <div className="space-y-6 bg-white/40 backdrop-blur-sm p-8 rounded-3xl border border-white/50 shadow-2xl">
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-purple-200">
                <Sparkles className="h-4 w-4 text-purple-600" />
                <span className="text-sm text-gray-700">Available for Freelance</span>
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="text-gray-900 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight" 
              >
                Hi, I'm <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Lalit Rajput</span>
              </motion.h1>

              <motion.h2
                variants={itemVariants}
                className="text-gray-700"
              >
                Frontend Web Developer
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="text-gray-600 max-w-xl"
              >
                Crafting beautiful, responsive, and user-friendly web experiences with modern technologies. 
                Specialized in React.js, Tailwind CSS, and creating interactive interfaces that users love.
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/projects"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
                >
                  <Code className="h-5 w-5" />
                  View Projects
                </Link>
                <button className="px-8 py-3 bg-white/60 backdrop-blur-sm border-2 border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 hover:scale-105 transition-all duration-300 flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  Download CV
                </button>
              </motion.div>

              {/* Social Links */}
              <motion.div
                variants={itemVariants}
                className="flex gap-4 pt-4"
              >
                <a
                  href="https://github.com/Rajputlalit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/60 backdrop-blur-sm rounded-lg hover:bg-gradient-to-br hover:from-blue-600 hover:to-purple-600 hover:text-white transition-all duration-300 group"
                >
                  <Github className="h-6 w-6 text-gray-700 group-hover:text-white" />
                </a>
                <a
                  href="https://www.linkedin.com/in/lalit-rajput-950220216"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/60 backdrop-blur-sm rounded-lg hover:bg-gradient-to-br hover:from-blue-600 hover:to-purple-600 hover:text-white transition-all duration-300 group"
                >
                  <Linkedin className="h-6 w-6 text-gray-700 group-hover:text-white" />
                </a>
                <a
                  href="mailto:lalitr826@gmail.com"
                  className="p-3 bg-white/60 backdrop-blur-sm rounded-lg hover:bg-gradient-to-br hover:from-blue-600 hover:to-purple-600 hover:text-white transition-all duration-300 group"
                >
                  <Mail className="h-6 w-6 text-gray-700 group-hover:text-white" />
                </a>
              </motion.div>
            </div>

            {/* Right Content - Image */}
            <motion.div
              variants={itemVariants}
              className="relative"
            >
              <div className="relative z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl blur-2xl opacity-20 animate-pulse" />
                <div className="relative bg-white/40 backdrop-blur-lg p-8 rounded-3xl border border-white/50 shadow-2xl">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1595675024853-0f3ec9098ac7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjB3b3Jrc3BhY2UlMjBwdXJwbGV8ZW58MXx8fHwxNzYyNDQxNjg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Coding workspace"
                    className="w-full h-auto rounded-2xl"
                  />
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{
                  y: [0, 100, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-10 -left-4 bg-white/60 backdrop-blur-lg p-4 rounded-xl shadow-lg border border-white/50"
              >
                <Code className="h-8 w-8 text-blue-600" />
              </motion.div>

              <motion.div
                animate={{
                  y: [0, -100, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-10 -right-4 bg-white/60 backdrop-blur-lg p-4 rounded-xl shadow-lg border border-white/50"
              >
                <Sparkles className="h-8 w-8 text-purple-600" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Background Decoration */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-10 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-10 blur-3xl" />
      </section>

      {/* Quick Stats Section */}
      <section className="py-16 bg-white/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { number: "2+", label: "Years Experience" },
              { number: "50+", label: "Projects Completed" },
              { number: "100+", label: "Students Taught" },
              { number: "10+", label: "Technologies" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-4xl mb-2">
                  {stat.number}
                </div>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
