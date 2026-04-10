import ProjectCard from "../components/ProjectCard";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Projects = () => {
  const projects = [
    {
      title: "Built a Product Management System — from scratch",
      description:
        "Developed a Product Management System using the Spring Framework (Spring MVC), implementing layered architecture with Controllers, Services, and DAOs, along with CRUD operations and database integration for efficient product management.",
      tags: [
        "Java",
        "Spring",
        "Hibernate",
        "JWT",
        "MySQL",
        "Jsp",
        "Bootstrap",

      ],
      githubLink: "https://github.com/HemantDeora/Product-CRUD-App-Spring-project",
      liveLink: null,
      videoUrl: null,
      version: "v1.0",
    },
    {
      title: "Deora Shoppe – Java Servlet & JSP Project",
      description:
        " Built a Java-based web application with full CRUD functionality, authentication system, and MySQL     database integration using JDBC. Implemented session management and deployed on Apache Tomcat.",
      tags: [
        "Java",
        "Servalet",
        "jsp",
        "JDBC",
        "MySQL",
      ],
      githubLink: "https://github.com/HemantDeora",
      liveLink: null,
      videoUrl: null,
      version: "v1.0",
    },
    {
      title: "Java Project | Hospital Management System",
      description:
        "I have developed a Hospital Management System using Core Java and MySQL.",
      tags: [
        "Java",
        "MySQL",
      ],
      githubLink: "https://github.com/HemantDeora",
      liveLink: null,
      videoUrl: null,
      version: "v1.0",
    },
    
    {
      title: "Portfolio Website",
      description:
        "Developed a modern, responsive personal portfolio using React, Tailwind CSS, and Framer Motion. Showcases projects, skills, and experience with smooth animations, dark mode support, and optimized UI/UX.",
      tags: ["React.js", "Tailwind CSS", "Framer Motion", "JavaScript"],
      githubLink: "https://github.com/raushansingh7033",
      liveLink: null,
      videoUrl: null,
      version: "v1.0",
    },
  ];

  return (
    <section
      id="projects"
      className="py-32 bg-gray-50 dark:bg-dark-900 transition-colors duration-300 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Practical projects demonstrating real-world backend and full-stack
            development experience.
          </p>
        </motion.div>

        <div className="flex flex-col gap-20 md:gap-32">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
