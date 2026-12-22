import Image from "next/image";
import type { CSSProperties } from "react";
import AboutMotion from "./AboutMotion";
import { designProjects } from "./designProjects";
import HeroMotion from "./HeroMotion";
import SiteHeader from "./SiteHeader";
import { assetPath, siteConfig } from "./siteConfig";
import { WorkReveal } from "./WorkReveal";

// EDIT YOUR SERVICES HERE
const services = [
  {
    title: "Graphic Design",
    description:
      "Posters, social creatives and campaign visuals with deliberate hierarchy, composition and mood.",
    items: ["Poster design", "Social media creatives", "Ad creatives"],
    tone: "light",
  },
  {
    title: "Video Editing",
    description:
      "Fast, clean edits with pacing and sound choices that support the message instead of distracting from it.",
    items: ["Short-form reels", "Talking-head edits", "Promotional videos"],
    tone: "dark",
  },
  {
    title: "Motion & Finish",
    description:
      "The extra layer that makes an edit feel intentional: movement, sound, colour and platform-ready delivery.",
    items: ["Motion graphics", "Sound design", "Colour grading"],
    tone: "lime",
  },
];

const heroCards = [
  {
    image: assetPath("/portfolio/dont-fear.webp"),
    className: "hero-card-slot-1",
    rotation: "-15deg",
    delay: "180ms",
    floatDelay: "0s",
  },
  {
    image: assetPath("/portfolio/my-setup.webp"),
    className: "hero-card-slot-2",
    rotation: "8deg",
    delay: "300ms",
    floatDelay: "0.35s",
  },
  {
    image: assetPath("/portfolio/stairway.webp"),
    className: "hero-card-slot-3",
    rotation: "-4deg",
    delay: "120ms",
    floatDelay: "0.7s",
  },
  {
    image: assetPath("/portfolio/dreaming.webp"),
    className: "hero-card-slot-4",
    rotation: "10deg",
    delay: "380ms",
    floatDelay: "0.18s",
  },
  {
    image: assetPath("/portfolio/reel-poster.jpg"),
    className: "hero-card-slot-5",
    rotation: "16deg",
    delay: "240ms",
    floatDelay: "0.55s",
  },
];

const marqueeItems = [
  "Posters",
  "Social Creatives",
  "Thumbnails",
  "Short-form Edits",
  "Motion Graphics",
];

const videoSkills = [
  "Short-form edits",
  "Motion graphics",
  "Sound design",
  "Colour polish",
];

const greenScreenSkills = [
  "Green-screen keying",
  "Background compositing",
  "Kinetic titles",
  "Sound-led cuts",
];

const gamingEditSkills = [
  "Pop captions",
  "Zoom cuts",
  "Facecam",
  "Visual FX",
];

// EDIT YOUR ABOUT SOFTWARE HERE
const aboutTools = [
  {
    name: "Adobe Premiere Pro",
    icon: assetPath("/icons/software/premiere-pro.svg"),
    iconAlt: "Adobe Premiere Pro logo",
    accent: "#999cff",
  },
  {
    name: "Adobe Photoshop",
    icon: assetPath("/icons/software/photoshop.svg"),
    iconAlt: "Adobe Photoshop logo",
    accent: "#7bc7ff",
  },
  {
    name: "Adobe After Effects",
    icon: assetPath("/icons/software/after-effects.svg"),
    iconAlt: "Adobe After Effects logo",
    accent: "#bba7ff",
  },
  {
    name: "Adobe Illustrator",
    icon: assetPath("/icons/software/illustrator.svg"),
    iconAlt: "Adobe Illustrator logo",
    accent: "#e6aa61",
  },
  {
    name: "Figma",
    icon: assetPath("/icons/software/figma.svg"),
    iconAlt: "Figma logo",
    accent: "#f2a1bd",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <main id="main">
        <HeroMotion>
          <SiteHeader />

          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="eyebrow">GRAPHIC DESIGN × VIDEO EDITING</p>
              <h1 id="hero-title">
                <span className="hero-line-mask">
                  <span className="hero-line hero-line-one">
                    Designed to be seen.
                  </span>
                </span>
                <span className="hero-line-mask">
                  <span className="hero-line hero-line-two hero-line-muted">
                    Edited to be remembered.
                  </span>
                </span>
              </h1>
              <p className="hero-intro">
                I&apos;m Aditya, a multidisciplinary visual creator turning
                ideas into scroll-stopping designs and edits that hold
                attention.
              </p>
              <div className="hero-actions">
                <a className="button button-lime" href="#work">
                  Explore my work ↓
                </a>
                <a className="text-link" href="#video">
                  Play sample reel ↗
                </a>
              </div>
            </div>

            <div className="hero-stage" aria-hidden="true">
              {heroCards.map((card, index) => (
                <div
                  className={`hero-card-slot ${card.className}`}
                  style={
                    {
                      "--card-rotation": card.rotation,
                      "--card-delay": card.delay,
                      "--float-delay": card.floatDelay,
                    } as CSSProperties
                  }
                  key={card.image}
                >
                  <div className="hero-card-enter">
                    <div className="hero-card-float">
                      <Image
                        src={card.image}
                        alt=""
                        fill
                        sizes="(max-width: 700px) 34vw, 275px"
                        priority={index < 3}
                        unoptimized
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="hero-meta" aria-label="Availability and location">
              <span>Available for select freelance projects</span>
              <span>{siteConfig.location}</span>
            </div>
          </section>
        </HeroMotion>

        <section className="marquee-strip" aria-label="Creative services">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems].map(
              (item, index) => (
                <span key={`${item}-${index}`}>
                  {item}
                  <b>✦</b>
                </span>
              ),
            )}
          </div>
        </section>

        <section
          className="work-section section-shell"
          id="work"
          aria-labelledby="work-title"
        >
          <WorkReveal />
          <div className="work-progress" aria-hidden="true" />
          <div className="work-layout">
            <div className="work-content">
              <div className="section-intro work-intro" data-work-heading>
                <p className="eyebrow">01 / Selected Work</p>
                <h2 id="work-title">Designed to earn the pause.</h2>
                <p>
                  A mix of surreal poster exploration and social-first
                  design—built around strong composition, clear hierarchy and a
                  memorable mood.
                </p>
              </div>

              <div className="project-grid">
                {designProjects.map((project, index) => (
                  <article
                    className="project-card"
                    data-work-card
                    data-direction={index % 2 === 0 ? "right" : "left"}
                    key={project.title}
                  >
                    <div className="project-image-wrap">
                      <span className="project-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Image
                        className="project-image"
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 760px) 100vw, 48vw"
                        loading={index < 2 ? "eager" : "lazy"}
                        unoptimized
                      />
                    </div>
                    <div className="project-meta">
                      <h3>{project.title}</h3>
                      <div>
                        <span>{project.type}</span>
                        <span>{project.year}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <a
                className="work-archive-link work-archive-link-horizontal"
                href={assetPath("/design-projects/")}
                aria-label="View all graphic design projects"
              >
                <span>View all design projects</span>
                <span className="work-archive-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>

            <aside className="work-archive-rail" aria-label="Design archive">
              <a
                className="work-archive-link work-archive-link-vertical"
                href={assetPath("/design-projects/")}
                aria-label="View all graphic design projects"
              >
                <span className="work-archive-arrow" aria-hidden="true">
                  ↗
                </span>
                <span className="work-archive-label">
                  View all design projects
                </span>
              </a>
            </aside>
          </div>
        </section>

        <section className="video-section" id="video" aria-labelledby="video-title">
          <div className="video-bg-word" aria-hidden="true">
            Motion
          </div>
          <div className="section-shell video-shell">
            <div className="video-copy">
              <p className="eyebrow">02 / Video Editing</p>
              <h2 id="video-title">Motion that keeps the story moving.</h2>
              <p>
                Clean pacing, purposeful motion graphics and sound-led edits for
                short-form content that needs to hook quickly and feel polished.
              </p>
              <div className="pill-row">
                {videoSkills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>

            <div className="video-feature video-feature-vertical">
              <span className="play-tag">PLAY / 01</span>
              <div className="orbit-line" aria-hidden="true" />
              <div className="video-detail">
                <span>Featured sample</span>
                <strong>00:31 · Vertical edit</strong>
              </div>
              <video
                className="phone-video portfolio-video"
                controls
                playsInline
                preload="metadata"
                poster={assetPath("/portfolio/sample-reel-poster-v2.jpg")}
                aria-label="Aditya Kumar featured vertical video edit"
              >
                <source
                  src={`${assetPath("/portfolio/sample-reel-h264.mp4")}?v=2`}
                  type="video/mp4"
                />
                Your browser does not support embedded video.
              </video>
            </div>

            <article className="video-case">
              <div className="video-case-copy">
                <p className="eyebrow">Video Project 02</p>
                <h3>Green screen, rebuilt frame by frame.</h3>
                <p>
                  A creator edit built around clean keying, background
                  compositing, kinetic titles and quick visual transitions.
                </p>
                <div className="pill-row">
                  {greenScreenSkills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
              <div className="landscape-video-wrap">
                <span className="play-tag landscape-tag">PLAY / 02</span>
                <video
                  className="landscape-video"
                  controls
                  playsInline
                  preload="metadata"
                  poster={assetPath("/portfolio/green-screen-poster.jpg")}
                  aria-label="Landscape green screen editing sample by Aditya Kumar"
                >
                  <source
                    src={assetPath("/portfolio/green-screen-edit.mp4")}
                    type="video/mp4"
                  />
                </video>
              </div>
            </article>

            <article className="video-case">
              <div className="video-case-copy">
                <p className="eyebrow">Video Project 03</p>
                <h3>Gaming video, built to hook.</h3>
                <p>
                  Fast cuts, bold captions and effects that keep viewers
                  watching.
                </p>
                <div className="pill-row">
                  {gamingEditSkills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
              <div className="landscape-video-wrap">
                <span className="play-tag landscape-tag">PLAY / 03</span>
                <video
                  className="landscape-video"
                  controls
                  playsInline
                  preload="metadata"
                  poster={assetPath("/portfolio/gaming-edit-poster.jpg")}
                  aria-label="Gaming commentary editing sample by Aditya Kumar"
                >
                  <source
                    src={assetPath("/portfolio/gaming-edit.mp4")}
                    type="video/mp4"
                  />
                </video>
              </div>
            </article>
          </div>
        </section>

        <section className="services-section section-shell" aria-labelledby="services-title">
          <div className="section-intro">
            <p className="eyebrow">03 / Services</p>
            <h2 id="services-title">One visual partner. Two disciplines.</h2>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article
                className={`service-card service-${service.tone}`}
                key={service.title}
              >
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section
          className="about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <AboutMotion>
            <div className="section-shell about-editorial">
              <div className="about-visual-panel">
                <p className="about-status about-reveal">
                  Available for select freelance projects
                </p>
                <div className="about-create-mask" aria-hidden="true">
                  <span className="about-create-word">Create</span>
                </div>
                <figure className="about-landscape-media">
                  <div className="about-landscape-enter">
                    <Image
                      className="about-landscape-image"
                      src={siteConfig.aboutPortrait}
                      alt="Aditya Kumar standing in front of a palace"
                      fill
                      sizes="(max-width: 767px) calc(100vw - 58px), (max-width: 1024px) 52vw, 850px"
                      unoptimized
                    />
                  </div>
                </figure>
                <p className="about-creative-line about-reveal">
                  Designs that connect.
                  <span>Edits that stay.</span>
                </p>
              </div>

              <article className="about-info-panel">
                <div className="about-info-copy">
                  <p className="eyebrow about-reveal">About Aditya</p>
                  <h2 className="about-reveal" id="about-title">
                    I turn ideas into visuals people remember.
                  </h2>
                  <p className="about-description about-reveal">
                    I&apos;m Aditya, a graphic designer and video editor based
                    in Greater Noida. I create scroll-stopping designs,
                    engaging edits and clean visual experiences that help ideas
                    connect with people.
                  </p>
                  <div className="about-availability about-reveal">
                    <span aria-hidden="true" />
                    Available for freelance projects
                  </div>
                  <a
                    className="button button-dark about-cta about-reveal"
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Let&apos;s work ↗
                  </a>
                </div>

                <div className="about-tools">
                  <h3 className="about-reveal">Tools I use</h3>
                  <ul className="about-tool-grid">
                    {aboutTools.map((tool, index) => (
                      <li
                        className="about-tool-card"
                        key={tool.name}
                        style={
                          {
                            "--tool-accent": tool.accent,
                            "--tool-delay": `${610 + index * 70}ms`,
                          } as CSSProperties
                        }
                      >
                        <Image
                          className="about-tool-logo"
                          src={tool.icon}
                          alt={tool.iconAlt}
                          width={52}
                          height={52}
                          unoptimized
                        />
                        <span className="about-tool-name">{tool.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </AboutMotion>
        </section>

        <section className="contact-section section-shell" aria-labelledby="contact-title">
          <div className="contact-card">
            <span className="contact-arrow" aria-hidden="true">
              ↗
            </span>
            <p className="eyebrow">Have a project in mind?</p>
            <h2 id="contact-title">Let&apos;s make it impossible to ignore.</h2>
            <p>
              Send the brief, references and timeline on WhatsApp. I&apos;ll
              reply with the clearest next step.
            </p>
            <div className="contact-actions">
              <a
                className="button button-lime"
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                Start a WhatsApp chat ↗
              </a>
              <span>{siteConfig.whatsappDisplay}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <Image
            className="logo-mark"
            src={assetPath("/favicon.svg")}
            alt=""
            width={64}
            height={64}
          />
          <span>{siteConfig.name}</span>
        </div>
        <p>
          {siteConfig.title} · {siteConfig.location}
        </p>
        <div className="footer-links">
          <a
            className="instagram-link"
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Aditya Kumar on Instagram in a new tab"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              focusable="false"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="1" />
            </svg>
            <span>Instagram ↗</span>
          </a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
