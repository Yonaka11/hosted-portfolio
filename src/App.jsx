export default function DarrylBrownPortfolio() {
  const projects = [
    {
      title: "Inpatient Pharmacy Tool",
      stack: "Kotlin Multiplatform • Compose Multiplatform • JSON",
      description:
        "A cross-platform mobile tool built to support inpatient pharmacy workflows with Pyxis station mapping, internal navigation, and scalable data handling for clinical operations.",
      highlights: [
        "Map-based Pyxis station navigation",
        "Clinical workflow support",
        "KMP architecture for future cross-platform growth",
      ],
      link: "#",
      cta: "Flagship Project",
    },
    {
      title: "ShefsSecret",
      stack: "Kotlin • Android • Gemini API • Spoonacular API • Room",
      description:
        "An AI-powered Android application that identifies food from images and recommends recipes using external APIs and local persistence.",
      highlights: [
        "Food recognition workflow",
        "Recipe API integration",
        "Room database for storage",
      ],
      link: "#",
      cta: "View Project",
    },
    {
      title: "Android Step Tracker",
      stack: "Kotlin • Xamarin • MVVM",
      description:
        "A step-tracking mobile app that evolved from Xamarin into native Android, with an emphasis on smoother performance and mobile-first architecture.",
      highlights: [
        "Sensor-based tracking",
        "Migration to Kotlin",
        "Improved responsiveness",
      ],
      link: "#",
      cta: "View Project",
    },
  ];

  const skills = [
    "Kotlin",
    "Android",
    "Kotlin Multiplatform",
    "Compose",
    "Java",
    "SQL",
    "REST APIs",
    "Room",
    "SQLite",
    "Git",
    "JSON",
    "MVVM",
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <main className="mx-auto max-w-6xl px-6 py-10 md:px-10">
        <section className="rounded-3xl border border-yellow-500/20 bg-white/5 p-8 shadow-2xl backdrop-blur">
          <div className="grid gap-8 md:grid-cols-[1.3fr_0.7fr]">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
                <span className="h-2 w-2 rounded-full bg-yellow-300" />
                Android Developer • Healthcare Technology • Kotlin • KMP
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
                  Darryl Brown
                </h1>
                <p className="max-w-2xl text-base leading-7 text-neutral-300 md:text-lg">
                  I build mobile software where code meets real-world care. My
                  work blends Android development, Kotlin Multiplatform, and
                  hands-on healthcare experience to create practical tools for
                  clinical teams and everyday users.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:darryl11brown@gmail.com"
                  className="rounded-2xl bg-yellow-400 px-5 py-3 font-semibold text-neutral-950"
                >
                  Contact Me
                </a>
                <a
                  href="#projects"
                  className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white"
                >
                  View Projects
                </a>
              </div>
            </div>

            <div className="grid gap-4 self-start">
              <div className="rounded-3xl border border-white/10 bg-neutral-900/80 p-5">
                <div className="mb-2 text-sm uppercase tracking-[0.2em] text-yellow-300/80">
                  Focus
                </div>
                <p className="text-sm leading-6 text-neutral-300">
                  Android apps, healthcare workflow tools, API integration, and
                  modern Kotlin architecture.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-neutral-900/80 p-5">
                <div className="mb-2 text-sm uppercase tracking-[0.2em] text-yellow-300/80">
                  Edge
                </div>
                <p className="text-sm leading-6 text-neutral-300">
                  A rare blend of software engineering and inpatient pharmacy
                  experience, which helps me design tools with operational
                  reality baked in.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl font-semibold">About</h2>
              <div className="ml-4 h-px flex-1 bg-white/10" />
            </div>
            <p className="leading-7 text-neutral-300">
              I am a software developer with a strong focus on Android and
              mobile application development. My portfolio is shaped by
              real-world problem solving, especially in healthcare environments
              where speed, clarity, and reliability matter.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Skills</h2>
              <div className="ml-4 h-px flex-1 bg-white/10" />
            </div>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-2xl border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="mt-10 space-y-5">
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-semibold">Projects</h2>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold">{project.title}</h3>
                    <p className="mt-2 text-sm text-yellow-200/85">
                      {project.stack}
                    </p>
                  </div>
                  <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-1 text-xs text-yellow-200">
                    {project.cta}
                  </span>
                </div>

                <p className="mb-5 text-sm leading-6 text-neutral-300">
                  {project.description}
                </p>

                <ul className="mb-6 space-y-2 text-sm text-neutral-200">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-yellow-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={project.link}
                  className="inline-flex rounded-2xl border border-white/15 px-4 py-2 text-sm font-medium text-white"
                >
                  {project.link === "#" ? "Add GitHub Link" : "Open Project"}
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
