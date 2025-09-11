import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Emmanuel Nwani</h1>
          <nav className="space-x-4">
            <a href="#about" className="text-blue-600 hover:underline">About</a>
            <a href="#projects" className="text-blue-600 hover:underline">Projects</a>
            <a href="#contact" className="text-blue-600 hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-10 space-y-20">
        <section id="about">
          <h2 className="text-xl font-semibold mb-4">About Me</h2>
          <p>
            I’m Emmanuel Nwani, a DevSecOps & Cybersecurity Engineer with a passion for 
            building secure, scalable, and resilient systems. Skilled in AWS, Kubernetes, Terraform, 
            CI/CD, and application security, I bridge the gap between development and operations with security at the core.
          </p>
        </section>

        <section id="projects">
          <h2 className="text-xl font-semibold mb-4">Projects</h2>
          <ul className="space-y-4">
            <li className="p-4 bg-white rounded shadow">
              <h3 className="font-bold">Security Operations Center with Wazuh</h3>
              <p>Built a SOC with Wazuh, TheHive, Cortex, and MISP, integrated with Slack for real-time incident response.</p>
            </li>
            <li className="p-4 bg-white rounded shadow">
              <h3 className="font-bold">Kubernetes Monitoring with OpenTelemetry</h3>
              <p>Deployed OpenTelemetry Collector in EKS to export metrics to Prometheus, improving observability and performance analysis.</p>
            </li>
            <li className="p-4 bg-white rounded shadow">
              <h3 className="font-bold">API Security Hardening</h3>
              <p>Secured Django and NestJS applications with best-practice API security strategies and hands-on implementation.</p>
            </li>
          </ul>
        </section>

        <section id="contact">
          <h2 className="text-xl font-semibold mb-4">Contact</h2>
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            className="space-y-4"
          >
            <input type="hidden" name="form-name" value="contact" />
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="w-full p-2 border rounded"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="w-full p-2 border rounded"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              className="w-full p-2 border rounded"
              rows="5"
              required
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Send
            </button>
          </form>
        </section>
      </main>

      <footer className="bg-gray-100 py-6 text-center text-sm">
        © {new Date().getFullYear()} Emmanuel Nwani. All rights reserved.
      </footer>
    </div>
  );
}