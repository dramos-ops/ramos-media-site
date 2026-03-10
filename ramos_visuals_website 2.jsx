export default function RamosVisualsWebsite() {
  const services = [
    {
      title: "Construction Progress Documentation",
      text: "Consistent aerial and ground-level imagery for project updates, reporting, and stakeholder communication.",
    },
    {
      title: "Real Estate Photo & Video",
      text: "Clean, professional visuals for listings, developments, and property marketing.",
    },
    {
      title: "Site Walkthrough Coverage",
      text: "On-site photography and video to capture key details, progress, and finished work.",
    },
  ];

  const steps = [
    ["01", "Enquiry", "Tell me about the site, property, or project and what you need captured."],
    ["02", "Planning", "I confirm the scope, schedule, and deliverables before the shoot."],
    ["03", "Capture", "Drone and ground-level visuals are captured efficiently and professionally."],
    ["04", "Delivery", "Edited files are delivered in a clean, organised format within 24–48 hours."],
  ];

  const gallery = [
    "Construction progress updates",
    "Aerial site overviews",
    "Ground-level project documentation",
    "Real estate exterior visuals",
    "Short-form promotional video",
    "Site walkthrough coverage",
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <header className="sticky top-0 z-20 border-b border-zinc-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-100 text-sm font-semibold tracking-[0.2em]">
              RV
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight">Ramos Media</div>
              <div className="text-sm text-zinc-500">Aerial & Site Documentation</div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm md:flex">
            <a href="#services" className="transition hover:text-zinc-600">Services</a>
            <a href="#portfolio" className="transition hover:text-zinc-600">Portfolio</a>
            <a href="#about" className="transition hover:text-zinc-600">About</a>
            <a href="#contact" className="rounded-full border border-zinc-300 px-4 py-2 transition hover:bg-zinc-50">Get in touch</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-28">
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-zinc-500">
              Construction • Real Estate • Progress Monitoring
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              Clean, reliable visual documentation for sites and property projects.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg">
              Ramos Media provides professional drone photography, ground-level site imagery, walkthrough video, and visual reporting for construction teams, developers, and property professionals.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
              >
                Request a Quote
              </a>
              <a
                href="#portfolio"
                className="rounded-2xl border border-zinc-300 px-5 py-3 text-sm font-medium transition hover:bg-zinc-50"
              >
                View Sample Work
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-zinc-500">
              <div>Fast 24–48h turnaround</div>
              <div>Construction & real estate</div>
              <div>Available across London and surrounding areas</div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[2rem] border border-zinc-200 bg-zinc-100 p-8 shadow-sm">
              <div className="text-sm text-zinc-500">Featured coverage</div>
              <div className="mt-4 space-y-3 text-lg font-medium sm:text-xl">
                <div>Drone site progress photography</div>
                <div>Ground-level photo & video</div>
                <div>Real estate aerial visuals</div>
                <div>Walkthrough documentation</div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-zinc-200 p-6 shadow-sm">
                <div className="text-2xl font-semibold">Professional</div>
                <div className="mt-2 text-sm leading-6 text-zinc-500">
                  Clear communication, organised delivery, and dependable repeat service.
                </div>
              </div>
              <div className="rounded-[2rem] border border-zinc-200 p-6 shadow-sm">
                <div className="text-2xl font-semibold">Flexible</div>
                <div className="mt-2 text-sm leading-6 text-zinc-500">
                  One-off visits or recurring weekly and monthly documentation packages.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="border-t border-zinc-200 bg-zinc-50">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="mb-10 max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-zinc-500">Services</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">What I offer</h2>
              <p className="mt-4 text-zinc-600">
                Straightforward visual services for contractors, developers, estate agents, and property professionals.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {services.map((service) => (
                <div key={service.title} className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">{service.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="portfolio" className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-zinc-500">Portfolio</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Sample work</h2>
            <p className="mt-4 text-zinc-600">
              Replace these placeholders with your own project photos, drone stills, and video thumbnails.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item) => (
              <div key={item} className="group rounded-[2rem] border border-zinc-200 bg-zinc-100 p-6 shadow-sm transition hover:-translate-y-1">
                <div className="flex aspect-[4/3] items-end rounded-[1.5rem] border border-dashed border-zinc-300 bg-white p-4 text-sm text-zinc-500">
                  Add your image here
                </div>
                <div className="mt-4 text-base font-medium">{item}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-zinc-200 bg-zinc-50">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="mb-10 max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-zinc-500">Process</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">How I work</h2>
              <p className="mt-4 text-zinc-600">
                A simple workflow designed to keep the service clear, efficient, and professional.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-4">
              {steps.map(([number, title, text]) => (
                <div key={number} className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm">
                  <div className="text-sm font-medium text-zinc-500">{number}</div>
                  <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl px-6 py-20 md:grid md:grid-cols-[0.85fr_1.15fr] md:gap-14">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-zinc-500">About</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Ramos Media</h2>
          </div>
          <div>
            <p className="text-base leading-7 text-zinc-600 sm:text-lg">
              Ramos Media focuses on professional visual documentation for construction and property projects. The aim is simple: deliver clear imagery, strong communication, and dependable service that clients can use again and again.
            </p>
          </div>
        </section>

        <section id="contact" className="border-t border-zinc-200 bg-zinc-900 text-white">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-sm backdrop-blur sm:p-10">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-zinc-300">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Let’s work together</h2>
              <p className="mt-4 max-w-2xl text-zinc-300">
                For construction progress documentation, real estate visuals, or site photography, get in touch to discuss your project.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/10 bg-black/10 p-5">
                  <div className="text-sm text-zinc-400">Email</div>
                  <div className="mt-1 text-lg font-medium">dramos@ramos-media.com</div>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-black/10 p-5">
                  <div className="text-sm text-zinc-400">Phone</div>
                  <div className="mt-1 text-lg font-medium">07470 213364</div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="mailto:dramos@ramos-media.com"
                  className="inline-flex rounded-2xl bg-white px-5 py-3 text-sm font-medium text-zinc-900 transition hover:opacity-90"
                >
                  Email Ramos Media
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 bg-white px-6 py-8 text-center text-sm text-zinc-500">
        © 2026 Ramos Media. All rights reserved.
      </footer>
    </div>
  );
}
