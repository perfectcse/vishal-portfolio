import React, { useEffect, useRef, useState } from "react";
import { projects } from "../data/projects.js";
import ExternalLink from "../components/ExternalLink.jsx";

function ProjectIllustration({ kind }) {
  if (kind === "cricket") {
    return (
      <div className="preview preview-cricket" aria-hidden="true">
        <div className="cricket-article">
          <span className="cricket-kicker">CRICKET / THE LATEST</span>
          <strong />
          <strong className="short-line" />
          <span className="cricket-copy" />
          <span className="cricket-button" />
        </div>
        <span className="preview-caption">CRICKET BLOG</span>
      </div>
    );
  }
  if (kind === "contact-book") {
    return (
      <div className="preview preview-contact-book" aria-hidden="true">
        <div className="contact-book-window">
          <span className="contact-book-title">Your contacts</span>
          <span className="contact-book-search" />
          <span className="contact-book-row"><i /> <b /><small /></span>
          <span className="contact-book-row"><i /> <b /><small /></span>
          <span className="contact-book-row"><i /> <b /><small /></span>
        </div>
        <span className="preview-caption">CONTACT MANAGEMENT</span>
      </div>
    );
  }
  if (kind === "rides") {
    return (
      <div className="preview preview-rides" aria-hidden="true">
        <div className="preview-map"><span className="map-road road-one" /><span className="map-road road-two" /><span className="map-road road-three" /><span className="map-pin pin-one" /><span className="map-pin pin-two" /></div>
        <div className="preview-panel"><span className="preview-kicker">TRIP OVERVIEW</span><strong>Ride request</strong><div className="preview-route"><i /><span /><i /></div><div className="preview-row"><span>Passenger</span><b>Driver</b></div></div>
      </div>
    );
  }
  if (kind === "nova") {
    return (
      <div className="preview preview-nova" aria-hidden="true">
        <div className="nova-window">
          <div className="nova-sidebar"><span /><span /><span /><span /></div>
          <div className="nova-board">
            <span className="nova-title" />
            <div className="nova-task"><i /><span /></div>
            <div className="nova-task"><i /><span /></div>
            <div className="nova-task"><i /><span /></div>
          </div>
        </div>
        <span className="preview-caption">PROJECT WORKSPACE</span>
      </div>
    );
  }
  if (kind === "holi") {
    return (
      <div className="preview preview-holi" aria-hidden="true">
        <span className="holi-spark spark-one">✳</span><span className="holi-spark spark-two">✦</span><span className="holi-spark spark-three">✳</span>
        <div className="holi-card"><span>HAPPY</span><strong>Holi!</strong><i>Spread a little color</i><div className="color-dots"><b /><b /><b /><b /></div></div>
        <span className="preview-caption">A FESTIVE REACT EXPERIENCE</span>
      </div>
    );
  }
  return (
    <div className="preview preview-landing" aria-hidden="true">
      <div className="landing-top"><span className="landing-logo" /><span /><span /><span /></div>
      <div className="landing-content"><span className="landing-overline" /><strong /><strong className="short-line" /><span className="landing-copy" /><span className="landing-button" /></div>
      <div className="landing-shape shape-large" /><div className="landing-shape shape-small" />
      <span className="preview-caption">RESPONSIVE LAYOUT STUDY</span>
    </div>
  );
}

function ProjectPreview({ project, featured = false }) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasImage = Boolean(project.image) && !imageFailed;

  if (hasImage) {
    return (
      <div className={`project-image-preview${featured ? " project-image-preview-featured" : ""}`}>
        <img
          src={project.image}
          alt={project.imageAlt || `${project.name} project preview`}
          width={project.imageWidth || 960}
          height={project.imageHeight || 640}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
        />
        <span className="preview-caption">PROJECT SCREENSHOT</span>
      </div>
    );
  }

  return (
    <div className={`css-preview-wrap${featured ? " css-preview-featured" : ""}`}>
      <ProjectIllustration kind={project.kind} />
    </div>
  );
}

function ProjectCard({ project, featured = false, onDetails }) {
  return (
    <article className={`project-card${featured ? " project-card-featured" : ""}`}>
      <ProjectPreview project={project} featured={featured} />
      <div className="project-details">
        <div className="project-meta"><span>{project.category}</span><span>/{project.number}</span></div>
        {featured && <p className="featured-label">Featured project</p>}
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="project-highlights">
          {project.highlights.map((highlight) => <li key={highlight}><span aria-hidden="true">↗</span>{highlight}</li>)}
        </ul>
        <div className="tag-list" aria-label={`${project.name} technologies`}>
          {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
        </div>
        <div className="project-actions">
          <button className="button project-details-button" type="button" onClick={() => onDetails(project)}>
            View details <span aria-hidden="true">↗</span>
          </button>
          {project.links.map((link) => (
            <ExternalLink
              className={`button ${link.kind === "primary" ? "button-primary" : "button-secondary"}`}
              href={link.href}
              key={link.href}
            >
              {link.label} <span aria-hidden="true">↗</span>
            </ExternalLink>
          ))}
        </div>
      </div>
    </article>
  );
}

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const previouslyFocused = document.activeElement;
    document.body.classList.add("modal-open");
    closeRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;

      const dialog = document.querySelector(".project-modal");
      if (!dialog) return;
      const focusable = Array.from(dialog.querySelectorAll("button, a[href]")).filter((element) => !element.hasAttribute("disabled"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("modal-open");
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="project-modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
        <div className="project-modal-header">
          <div>
            <p className="project-modal-eyebrow">Personal project / {project.number}</p>
            <h2 id="project-modal-title">{project.name}</h2>
          </div>
          <button ref={closeRef} className="modal-close" type="button" aria-label={`Close ${project.name} details`} onClick={onClose}>×</button>
        </div>
        <div className="project-modal-preview">
          <ProjectPreview project={project} featured />
        </div>
        <div className="project-modal-content">
          <div>
            <p className="modal-label">Overview</p>
            <p>{project.description}</p>
          </div>
          <div>
            <p className="modal-label">Implemented functionality</p>
            <ul className="project-highlights">
              {project.highlights.map((highlight) => <li key={highlight}><span aria-hidden="true">↗</span>{highlight}</li>)}
            </ul>
          </div>
          <div>
            <p className="modal-label">Technologies</p>
            <div className="tag-list">
              {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
            </div>
          </div>
        </div>
        <div className="project-modal-actions">
          {project.links.map((link) => (
            <ExternalLink
              className={`button ${link.kind === "primary" ? "button-primary" : "button-secondary"}`}
              href={link.href}
              key={link.href}
            >
              {link.label} <span aria-hidden="true">↗</span>
            </ExternalLink>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const filters = ["All", ...new Set(projects.map((project) => project.filter).filter(Boolean))];
  const visibleProjects = activeFilter === "All"
    ? projects
    : projects.filter((project) => project.filter === activeFilter);
  const featuredProject = visibleProjects.find((project) => project.featured) || visibleProjects[0];
  const remainingProjects = visibleProjects.filter((project) => project !== featuredProject);

  return (
    <section className="section-shell section-projects" id="projects">
      <div className="container">
        <header className="projects-header">
          <div>
            <p className="projects-eyebrow"><span>03</span> / Selected work / Featured projects</p>
            <h2>Things I&apos;ve built<span className="text-accent">.</span></h2>
          </div>
          <p className="projects-intro">
            A collection of web applications and frontend experiences built through hands-on development, experimentation and problem-solving.
          </p>
        </header>

        <div className="projects-toolbar">
          <div className="project-filters" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                className={`filter-button${activeFilter === filter ? " active" : ""}`}
                type="button"
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                key={filter}
              >
                {filter}
              </button>
            ))}
          </div>
          <p className="project-count" aria-live="polite">
            <strong>{String(visibleProjects.length).padStart(2, "0")}</strong> projects
          </p>
        </div>

        {featuredProject ? (
          <div className="projects-showcase" key={`showcase-${activeFilter}`}>
            <ProjectCard project={featuredProject} featured onDetails={setSelectedProject} />
            <div className="projects-grid">
              {remainingProjects.map((project) => (
                <ProjectCard
                  project={project}
                  onDetails={setSelectedProject}
                  key={project.number}
                />
              ))}
            </div>
          </div>
        ) : (
          <p className="projects-empty">No projects match this filter.</p>
        )}
      </div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
