import PageHero from "../components/PageHero";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import usePageMeta from "../hooks/usePageMeta";
import { allProjects } from "../data/projects";

export default function Projects() {
  usePageMeta(
    "Projects — Ayan Mahboob",
    "Software, research and interface projects by Ayan Mahboob — ML research, full-stack tools and web apps."
  );

  return (
    <>
      <PageHero
        backTo="/#projects"
        index="01"
        eyebrow="Work"
        title={
          <>
            All <span className="grad">projects</span>
          </>
        }
        lede="Software, research and interfaces I've built, trained and shipped — the full list."
      />

      <section className="section section--flush">
        <div className="container">
          <div className="projects__grid">
            {allProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <Reveal as="p" className="projects__note">
            Some project work from my previous role is confidential and can't be shared publicly —
            more is on the way.
          </Reveal>
        </div>
      </section>
    </>
  );
}
