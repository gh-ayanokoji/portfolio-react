import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import SectionHead from "../components/SectionHead";
import ProjectCard from "../components/ProjectCard";
import ServiceCard from "../components/ServiceCard";
import ReelCard from "../components/ReelCard";
import ContactForm from "../components/ContactForm";
import TagList from "../components/TagList";
import Icon from "../components/Icon";
import usePageMeta from "../hooks/usePageMeta";
import { featuredProjects } from "../data/projects";
import { experience, reels, services, skillGroups, stats } from "../data/home";
import { profile, socials } from "../data/site";

export default function Home() {
  usePageMeta(
    "Ayan Mahboob — Software Engineer",
    "Portfolio and resume of Ayan Mahboob, a software engineer building scalable web applications with React, Node.js and cloud technologies."
  );

  return (
    <>
      {/* Hero */}
      <section className="hero" id="home">
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="pill">
              <span className="pill__dot" /> Available for work
            </p>

            <h1 className="hero__title">
              Hi, I'm <span className="grad">Ayan</span>.
              <br />
              Software engineer building for the web.
            </h1>

            <p className="hero__text">
              Motivated software engineer with experience building scalable web applications —
              React, Node.js and cloud technologies, with a focus on clean code and system design.
            </p>

            <div className="hero__actions">
              <a className="btn btn--primary" href="#projects">
                See my work
                <Icon name="arrow-right" />
              </a>
              <Link className="btn btn--ghost" to="/resume">
                View resume
                <Icon name="download" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section" id="about">
        <div className="container">
          <div className="about__grid">
            <div className="about__body">
              <p className="eyebrow">
                <span className="eyebrow__index">01</span> About
              </p>
              <h2 className="section__title">
                My <span className="grad">story</span>
              </h2>

              <Reveal>
                <p>
                  I'm a software engineer from India, finishing a B.E. in Computer Engineering in
                  2026. I enjoy building things that look great and work even better — whether it's
                  a backend service, a web app, or a poster.
                </p>
                <p>
                  I work across the stack: React and Node.js on the front, Python and cloud tooling
                  when a problem calls for it. Clean code and considered design matter equally to me,
                  and I make sure everything looks just right before I share it.
                </p>
                <p>
                  Lately I've been exploring applied machine learning — Wi-Fi sensing, pose
                  estimation and federated learning — and writing papers about what I find.
                </p>
                <p>
                  So, if you need something built or designed, I'm here to help. Let's bring your
                  ideas to life, together!
                </p>
              </Reveal>

              <Reveal as="dl" className="info-list">
                <div className="info-list__row">
                  <dt>Name</dt>
                  <dd>Ayan Mahboob</dd>
                </div>
                <div className="info-list__row">
                  <dt>Birthday</dt>
                  <dd>Oct 23, 2004</dd>
                </div>
                <div className="info-list__row">
                  <dt>Education</dt>
                  <dd>B.E. Computer Engineering, SPPU</dd>
                </div>
                <div className="info-list__row">
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  </dd>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal className="stats">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <strong className="stat__value">{stat.value}</strong>
                <p className="stat__label">{stat.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Experience */}
      <section className="section" id="experience">
        <div className="container">
          <SectionHead
            index="02"
            eyebrow="Experience"
            title={
              <>
                Where I've <span className="grad">worked</span>
              </>
            }
            lede="Freelance video editing for YouTube creators, plus internship experience shipping responsive, production-ready interfaces."
          />

          <Reveal className="timeline">
            {experience.map((job) => (
              <article className="timeline__item" key={job.id}>
                <div className="timeline__when">
                  <span className="timeline__date">{job.when.date}</span>
                  <span className="timeline__place">{job.when.place}</span>
                </div>
                <div className="timeline__body">
                  <h3 className="timeline__role">{job.role}</h3>
                  <p className="timeline__org">{job.org}</p>
                  <ul className="timeline__points">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <TagList items={job.tags} />
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Skills */}
      <section className="section" id="skills">
        <div className="container">
          <SectionHead
            index="03"
            eyebrow="Toolkit"
            title={
              <>
                Skills &amp; <span className="grad">stack</span>
              </>
            }
            lede="The languages, technologies and coursework I work with day to day."
          />

          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <Reveal className="skill-card" key={group.label} delay={index * 70}>
                <p className="skill-card__label">{group.label}</p>
                <TagList items={group.items} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section" id="services">
        <div className="container">
          <SectionHead
            index="04"
            eyebrow="Services"
            title={
              <>
                What I <span className="grad">do</span>
              </>
            }
            lede="Four things I love doing, and the reason clients keep coming back."
          />

          <div className="services__grid">
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} delay={index * 70} />
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section" id="projects">
        <div className="container">
          <div className="projects__head">
            <SectionHead
              index="05"
              eyebrow="Projects"
              title={
                <>
                  Selected <span className="grad">work</span>
                </>
              }
              lede="Software, research and interfaces I've built, trained and shipped."
            />

            <Link className="btn btn--ghost btn--small" to="/projects">
              View all projects
              <Icon name="arrow-right" />
            </Link>
          </div>

          <div className="projects__grid">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <Reveal as="p" className="projects__note">
            Some project work from my previous role is confidential and can't be shared publicly —
            more is on the way.
          </Reveal>
        </div>
      </section>

      {/* Video edits */}
      <section className="section" id="edits">
        <div className="container">
          <div className="edits__head">
            <SectionHead
              index="06"
              eyebrow="Video editing"
              title={
                <>
                  Edits &amp; <span className="grad">reels</span>
                </>
              }
              lede="Short-form cuts I've edited end to end — pacing, captions, colour and sound."
            />

            <Link className="btn btn--ghost btn--small" to="/video-edits">
              Browse all edits
              <Icon name="arrow-right" />
            </Link>
          </div>

          <div className="reels">
            {reels.map((reel, index) => (
              <ReelCard key={reel.id} reel={reel} delay={index * 70} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section" id="contact">
        <div className="container">
          <SectionHead
            index="07"
            eyebrow="Contact"
            title={
              <>
                Say <span className="grad">hi</span>
              </>
            }
            lede="I'm open to software engineering roles and freelance projects. Tell me what you have in mind and let's make it real."
          />

          <div className="contact__grid">
            <Reveal className="contact__details">
              <div className="contact__block">
                <p className="contact__label">Services</p>
                <ul className="link-list">
                  <li>
                    <a href="#services">Website Development</a>
                  </li>
                  <li>
                    <a href="#services">Video Editing</a>
                  </li>
                  <li>
                    <a href="#services">Software Development</a>
                  </li>
                  <li>
                    <a href="#services">Teaching</a>
                  </li>
                </ul>
              </div>

              <div className="contact__block">
                <p className="contact__label">Stay connected</p>
                <ul className="socials">
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener"
                        aria-label={social.label}
                      >
                        <Icon name={social.icon} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="contact__block">
                <p className="contact__label">Start a project</p>
                <p className="contact__note">I'm available for freelance projects.</p>
              </div>

              <div className="contact__block">
                <p className="contact__label">Resume</p>
                <p className="contact__note">
                  <a href={profile.resumeFile} download={profile.resumeDownloadName}>
                    Download PDF
                  </a>
                </p>
              </div>

              <div className="contact__block">
                <p className="contact__label">About</p>
                <p className="contact__note">
                  Ayan is a software engineer who also designs. Feel free to get in touch with me.
                </p>
              </div>

              <div className="contact__block">
                <p className="contact__label">Email</p>
                <p className="contact__note">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </p>
              </div>

              <div className="contact__block">
                <p className="contact__label">Call</p>
                <p className="contact__note">
                  <a href={profile.phoneHref}>{profile.phone}</a>
                </p>
              </div>
            </Reveal>

            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
