import { motion } from "framer-motion";
import { Mail, Github, Globe } from "lucide-react";

function App() {
  return (
    <div className="bg-black text-white min-h-screen font-sans">
      
      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24">
        <motion.h1 
          initial={{ opacity: 0, y: -30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-6"
        >
          Ann Wanja
        </motion.h1>

        <p className="text-xl text-gray-300 max-w-2xl">
          Business & Information Technology Student | IoT Developer | Web Developer
        </p>

        <div className="mt-8 flex gap-6">
          <a href="#projects" className="bg-white text-black px-6 py-2 rounded-2xl">
            View Projects
          </a>
          <a href="#contact" className="border border-white px-6 py-2 rounded-2xl">
            Contact Me
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-8 py-20 bg-zinc-900 text-center">
        <h2 className="text-3xl font-semibold mb-6">About Me</h2>
        <p className="text-gray-300 max-w-3xl mx-auto">
          I am passionate about building smart systems that combine business strategy and technology.
          My experience includes IoT systems using Arduino, machine learning for crop prediction,
          ERP system design, and full-stack web development.
        </p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-8 py-20">
        <h2 className="text-3xl font-semibold mb-12 text-center">Projects</h2>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">

          <div className="bg-zinc-900 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-3">IoT Smart Soil Monitoring System</h3>
            <p className="text-gray-400">
              Built an Arduino-based system to monitor soil moisture and temperature,
              integrated with Node-RED and Firebase for real-time alerts and visualization.
            </p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-3">Crop Prediction Model</h3>
            <p className="text-gray-400">
              Developed a machine learning model in Python to predict optimal crop growth
              conditions based on environmental sensor data.
            </p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-3">ERP System Prototype</h3>
            <p className="text-gray-400">
              Designed a modular ERP system with inventory, finance, HR modules and
              MySQL database integration.
            </p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-3">Airbnb-Style Booking Platform</h3>
            <p className="text-gray-400">
              Built a booking and property listing platform using HTML, CSS, JavaScript,
              PHP and MySQL.
            </p>
          </div>

        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="px-8 py-20 bg-zinc-900 text-center">
        <h2 className="text-3xl font-semibold mb-6">Experience</h2>
        <p className="text-gray-300">
          IT Attachee – Kenya Medical Training College (KMTC), Nyeri Campus  
          <br />
          Provided system troubleshooting, IT support and maintenance.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-8 py-20 text-center">
        <h2 className="text-3xl font-semibold mb-6">Get In Touch</h2>
        <p className="text-gray-400 mb-6">
          Open to internships, collaborations and tech opportunities.
        </p>

        <div className="flex justify-center gap-8 text-white">
          <Mail />
          <Github />
          <Globe />
        </div>
      </section>

      <footer className="text-center py-6 text-gray-500">
        © {new Date().getFullYear()} Ann Wanja
      </footer>

    </div>
  );
}

export default App;