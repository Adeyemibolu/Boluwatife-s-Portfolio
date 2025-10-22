import Header from '../components/Header'
import ProjectCard from '../components/ProjectCard'

const skills = ["JavaScript", "React", "Next.js", "HTML", "CSS", "Tailwind CSS", "Material UI", "Bootstrap", "Firebase", "Typescript", "Redux", "Git", "Vercel"]

const experiences = [{"role": "Front-End / Back-End Developer - SQI College of ICT", "date": "Jan 2025 - Mar 2025", "points": ["Built Google Keep clone with Firebase auth & Firestore (CRUD).", "Mobile-first responsive UI with TailwindCSS.", "Notes pin, archive, trash, dark mode."]}, {"role": "Expansion Cyber Technologies - Frontend Dev", "date": "Jan 2025 - Mar 2025", "points": ["API testing, optimized performance, React + Typescript."]}, {"role": "Digital Creative Dev. Nigeria - Frontend Dev", "date": "Mar 2025 - Jun 2025", "points": ["Developed client websites, improved UX, cross-browser compatibility."]}, {"role": "NimbleByte Global Nigeria - Frontend Dev", "date": "Jun 2024 - Aug 2024", "points": ["Hosted websites on AWS, collaborated with designers."]}, {"role": "ABCOM Institute - IT Role", "date": "Jun 2022 - Oct 2023", "points": ["Technical support, frontend fixes, email templates & newsletters."]}]

const projects = [{"title": "Google Keep Clone", "description": "A note-taking app with Firebase Authentication, Firestore (real-time CRUD), filtering, pin/archive, and dark mode.", "tech": ["React", "Firebase", "TailwindCSS"], "github": "https://github.com/Adeyemibolu/google-keep-clone", "demo": ""}, {"title": "E-commerce Frontend (Placeholder)", "description": "Responsive e-commerce homepage and product listing built with React and Tailwind.", "tech": ["React", "Tailwind"], "github": "https://github.com/Adeyemibolu/ecommerce-frontend", "demo": ""}]

export default function Home({theme, setTheme}) {
  return (
    <div>
      <Header theme={theme} setTheme={setTheme} />
      <main className="container space-y-8 pb-12">
        <section className="panel">
          <div className="md:flex md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold">Hi — I'm Adeyemi Boluwatife</h2>
              <p className="text-gray-300 mt-2 max-w-xl">A passionate Full-Stack developer from Oyo State, Nigeria. I design and build responsive user interfaces and integrate backend services using Firebase and modern tools. I love crafting clean, accessible, and fast web experiences.</p>
              <div className="mt-4">
                <a href="https://github.com/Adeyemibolu" target="_blank" rel="noreferrer" className="badge">GitHub</a>
                <a href="https://www.linkedin.com/in/adeyemi-boluwatife-isaiah-54bba4290/" target="_blank" rel="noreferrer" className="badge">LinkedIn</a>
                <span className="badge">Oyo State, Nigeria</span>
              </div>
            </div>
            <div className="mt-6 md:mt-0">
              <div className="panel text-sm">
                <p><strong>Email:</strong> badeyemi218@gmail.com</p>
                <p><strong>Phone:</strong> +2348108230678</p>
                <p className="mt-2 text-xs text-gray-400">Download full CV from the button in the header.</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-semibold mb-3">Skills</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {skills.map(s => <div key={s} className="panel text-sm">{s}</div>)}
          </div>
        </section>

        <section>
          <h3 className="text-xl font-semibold mb-3">Experience</h3>
          <div className="space-y-4">
            {experiences.map((exp, idx) => (
              <div key={idx} className="panel">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold">{exp.role}</h4>
                    <p className="text-sm text-gray-400">{exp.date}</p>
                  </div>
                </div>
                <ul className="list-disc ml-5 mt-2 text-sm text-gray-300">
                  {exp.points.map((p, i) => <li key={i}>{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-xl font-semibold mb-3">Projects</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {projects.map((p, i) => <ProjectCard key={i} title={p.title} description={p.description} tech={p.tech} github={p.github} demo={p.demo} />)}
          </div>
        </section>

        <section>
          <h3 className="text-xl font-semibold mb-3">Education</h3>
          <div className="panel">
            <p><strong>HND in Computer Engineering</strong> — Federal Polytechnic Ilaro (2016 – 2022)</p>
            <p><strong>NYSC</strong> — 2022 – 2023</p>
            <p><strong>WASSCE</strong> — Glorious Foundation College (2015)</p>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-semibold mb-3">Contact</h3>
          <div className="panel">
            <p>If you'd like edits (add headshot, additional projects, custom domain, or testimonials) — tell me and I’ll update the site.</p>
            <p className="mt-3">Direct contacts:</p>
            <p className="text-sm">Email: badeyemi218@gmail.com</p>
            <p className="text-sm">Phone: +2348108230678</p>
          </div>
        </section>

      </main>
    </div>
  )
}
