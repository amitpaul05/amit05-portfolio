import { GithubLogo, ArrowSquareOut, Lock, Pulse, TerminalWindow } from "@/lib/icons";

const Projects = () => {
  const workProjects = [
    {
      title: "AYO",
      description: "A research tool for studying how students use AI chat. Researchers invite students with a link, the students chat with an AI, and the researchers get the conversations to analyse. I connected the chat system to the research dashboard and built the export that lets researchers download large studies without the page timing out.",
      architectureNote: "Architecture: Keycloak SSO → Django API + Next.js dashboard → LibreChat (MongoDB) · PostgreSQL · LiteLLM proxy. Access via researcher-issued invite only.",
      url: null,
      screenshot: "/project-screenshots/ayo.png",
      technologies: ["Django", "LibreChat", "LiteLLM", "Keycloak", "PostgreSQL", "MongoDB", "Next.js"]
    },
    {
      title: "Govara",
      description: "Helps companies prove they handle data security and AI responsibly. A company checks itself against international standards (ISO 27001 and ISO 42001), uploads its evidence, and an independent auditor reviews it. I worked on the self-audit process, subscription billing and an AI assistant that helps with the compliance questions.",
      url: "https://govara.io/",
      screenshot: "/project-screenshots/govara.png",
      technologies: ["Django", "Next.js", "Stripe", "OpenAI", "Celery", "Redis", "PostgreSQL", "Cloudinary"]
    },
    {
      title: "SmallsLive",
      description: "The ticketing site for three New York jazz venues: Smalls, Mezzrow and Jazz Cultural. Many European cards were being declined because the old checkout couldn't handle the bank's extra security step. I rebuilt the payment flow so those customers can confirm with their bank and buy their tickets.",
      url: "https://smallslive.com/",
      screenshot: "/project-screenshots/smallslive.png",
      technologies: ["Django", "Stripe", "3DS2 / SCA", "Payment Processing"],
      trafficStats: { label: "Jun 2026 snapshot of website traffic hits", peak: "328K", avg: "262K" }
    },
    {
      title: "ScholarStone",
      description: "An online learning platform, similar to Coursera, where several academies run their own courses. Instructors publish video lessons and quizzes. Students follow their progress and get a certificate when they finish. I built most of the backend, including the automatic certificates.",
      url: "https://www.scholarstone.academy/",
      screenshot: "/project-screenshots/scholarstone.png",
      technologies: ["Django", "Django REST", "PostgreSQL", "LMS", "Certificate Generation"]
    },
    {
      title: "Sikago",
      description: "An online marketplace in Bangladesh where many sellers share one shop. Each seller manages their own products and discounts, and can also open a separate store on their own web address. I built the system that sets up those stores, along with seller discounts and Stripe card payments.",
      url: "https://www.sikago.app/",
      screenshot: "/project-screenshots/sikago.png",
      technologies: ["Django", "Django Oscar", "Next.js", "PostgreSQL", "Celery", "Redis", "Stripe", "SSLCommerz"]
    },
    {
      title: "Simplo",
      description: "A hosting service that gives you a working website in about a minute, with no server setup. It runs on Backdrop CMS, a free tool for building and editing websites. I built the parts that let customers move an existing site in, use their own domain name and restore from a backup.",
      url: "https://www.simplo.site/",
      screenshot: "/project-screenshots/simplo.png",
      technologies: ["Django", "Docker", "Celery", "Redis", "PostgreSQL", "Nginx", "Let's Encrypt"]
    }
  ];

  const projects = [
    {
      title: "University Certificate Automation System",
      description: "Full-stack certificate issuance system with Django REST Framework, PostgreSQL backend, and Vue.js frontend for a database course project. Presented to university ICT Cell for potential official implementation.",
      technologies: ["Django", "Django REST", "PostgreSQL", "Vue.js", "Certificate Generation"],
      links: {
        github: "https://github.com/amitpaul05/ku-certificate-portal.git",
        demo: "#"
      },
      featured: true
    },
    {
      title: "Smart Canteen System",
      description: "Face-recognition-based canteen management system. Identifies students at payment terminals, records food consumption per student, and automates payment tracking — replacing manual cashier workflows.",
      technologies: ["Python", "Face Recognition", "Django", "Payment Processing", "Computer Vision"],
      links: {
        github: "#"
      },
      featured: true
    },
    {
      title: "Doctor's Appointment Queue System",
      description: "GSM/SMS-integrated appointment queue system for a medical clinic. A Django backend manages queue state; a hardware GSM module sends SMS notifications when a patient's number is called; staff and patients both have web interfaces.",
      technologies: ["Django", "GSM / SMS Integration", "PostgreSQL", "Queue Management"],
      links: {
        github: "#"
      },
      featured: true
    },
  ];

  const [featured, ...restWork] = workProjects;

  return (
    <>
      <section
        id="projects"
        data-no-animate
        className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop pt-10 md:pt-16 pb-16"
      >
        <header className="mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-sans text-label-md uppercase tracking-wide mb-4">
            <TerminalWindow className="h-4 w-4" />
            Engineering Repository
          </span>
          <h1 className="font-sans text-headline-lg-mobile md:text-headline-lg text-primary mb-4">
            Selected Works &amp; Production Systems
          </h1>
          <p className="font-serif text-body-lg text-on-surface-variant max-w-2xl">
            Backend systems I've shipped in production — LLM platforms, compliance SaaS,
            payment infrastructure, and multi-tenant applications, built with Django and
            documented for clarity.
          </p>
        </header>

        <article className="material-card bg-surface-container-lowest border border-outline-variant/30 rounded-lg overflow-hidden flex flex-col lg:flex-row mb-gutter">
          <div className="lg:w-1/2 p-6 md:p-8 flex flex-col justify-center order-2 lg:order-1">
            <div className="flex flex-wrap gap-2 mb-5">
              {featured.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-sans text-label-md">
                  {tech}
                </span>
              ))}
            </div>
            <h2 className="font-sans text-headline-md text-primary mb-4">{featured.title}</h2>
            <p className="font-serif text-body-md text-on-surface-variant mb-4 leading-relaxed">
              {featured.description}
            </p>
            {featured.architectureNote && (
              <p className="font-mono text-xs text-on-surface-variant border-t border-outline-variant/40 pt-4 leading-relaxed">
                {featured.architectureNote}
              </p>
            )}
            <div className="mt-6">
              {featured.url ? (
                <a
                  href={featured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-lg font-sans text-label-md hover:opacity-90 transition-opacity"
                >
                  <ArrowSquareOut className="h-5 w-5" />
                  Visit Project
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 border border-outline-variant text-on-surface-variant px-4 py-2 rounded-lg font-sans text-label-md">
                  <Lock className="h-4 w-4" /> Private — access by invite
                </span>
              )}
            </div>
          </div>
          {featured.screenshot && (
            <div className="lg:w-1/2 bg-surface-container-high flex items-center justify-center order-1 lg:order-2 min-h-[240px]">
              <img
                src={featured.screenshot}
                alt={`${featured.title} — ${featured.description.split(/\.\s/)[0]}`}
                className="w-full h-full max-h-[420px] object-cover object-top"
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
        </article>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {restWork.map((project) => {
            const clickable = Boolean(project.url);
            return (
              <article
                key={project.title}
                onClick={() => project.url && window.open(project.url, "_blank")}
                className={`material-card bg-surface-container-lowest border border-outline-variant/30 rounded-lg overflow-hidden flex flex-col${clickable ? " cursor-pointer" : ""}`}
              >
                {project.screenshot && (
                  <div className="h-44 shrink-0 overflow-hidden border-b border-outline-variant/20">
                    <img
                      src={project.screenshot}
                      alt={`${project.title} — ${project.description.split(/\.\s/)[0]}`}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="font-sans text-headline-sm text-primary">{project.title}</h3>
                    {project.url ? (
                      <ArrowSquareOut className="h-4 w-4 text-on-surface-variant shrink-0 mt-1" />
                    ) : (
                      <span className="inline-flex items-center gap-1 shrink-0 font-sans text-label-md px-2 py-0.5 rounded border border-outline-variant text-on-surface-variant">
                        <Lock className="h-3 w-3" /> Private
                      </span>
                    )}
                  </div>
                  <p className="font-serif text-body-md text-on-surface-variant leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {"trafficStats" in project && project.trafficStats && (
                    <div className="mb-4 pt-3 border-t border-outline-variant/40">
                      <div className="flex items-center gap-1.5 mb-2">
                        <Pulse className="h-3 w-3 text-on-surface-variant" />
                        <span className="font-mono text-[11px] text-on-surface-variant">
                          {(project.trafficStats as any).label}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <div className="flex-1 rounded border border-outline-variant/40 bg-surface-container px-3 py-2.5">
                          <div className="font-mono text-lg font-bold text-primary leading-none mb-1">{(project.trafficStats as any).peak}</div>
                          <div className="font-sans text-[11px] text-on-surface-variant">peak req / day</div>
                        </div>
                        <div className="flex-1 rounded border border-outline-variant/40 bg-surface-container px-3 py-2.5">
                          <div className="font-mono text-lg font-bold text-primary leading-none mb-1">{(project.trafficStats as any).avg}</div>
                          <div className="font-sans text-[11px] text-on-surface-variant">avg req / day</div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="font-mono text-xs bg-surface-container-high text-on-surface-variant px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop pb-16">
        <header className="mb-8">
          <h2 className="font-sans text-headline-md text-primary mb-2">Academic &amp; Personal Projects</h2>
          <p className="font-serif text-body-md text-on-surface-variant max-w-2xl">
            Built during university — spanning backend APIs, computer vision, and hardware integration.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {projects.map((project) => (
            <article
              key={project.title}
              className="material-card bg-surface-container-lowest border border-outline-variant/30 rounded-lg p-6 flex flex-col"
            >
              <h3 className="font-sans text-headline-sm text-primary mb-3">{project.title}</h3>
              <p className="font-serif text-body-md text-on-surface-variant leading-relaxed mb-5">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.technologies.map((tech) => (
                  <span key={tech} className="font-mono text-xs bg-surface-container-high text-on-surface-variant px-2 py-1 rounded">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 mt-auto">
                {project.links.github && project.links.github !== "#" && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary px-4 py-2 rounded-lg font-sans text-label-md transition-colors"
                  >
                    <GithubLogo className="h-4 w-4" />
                    View Code
                  </a>
                )}
                {project.links.demo && project.links.demo !== "#" && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary px-4 py-2 rounded-lg font-sans text-label-md transition-colors"
                  >
                    <ArrowSquareOut className="h-4 w-4" />
                    Demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export default Projects;
