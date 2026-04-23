"use client";

import { useState } from "react";
import SectionHeading from "./SectionHeading";
import { portfolioData } from "@/data/portfolio";

export default function Projects() {
  const [active, setActive] = useState(null);

  const projects = portfolioData.projects;

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12"
    >
      <SectionHeading
        eyebrow="Projects"
        title="AI Projects & Case Studies"
        description="Detailed breakdown of real-world AI and machine learning systems, including demos, architecture thinking, ML concepts, workflows, and engineering decisions."
      />

      <div className="space-y-10">
        {projects.map((project, index) => {
          const isActive = active === index;

          const resolvedDemoType =
            project.demoType ??
            (project.demo?.endsWith(".html")
              ? "html"
              : project.demo?.endsWith(".gif")
                ? "gif"
                : project.gif?.endsWith(".html")
                  ? "html"
                  : "gif");

          const resolvedDemo = project.demo ?? project.gif ?? "";

          return (
            <article
              key={project.title}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition duration-300 hover:border-blue-400/20 hover:bg-white/10"
            >
              <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <div className="mb-4 inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-200">
                    Project Case Study
                  </div>

                  <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-base leading-7 text-slate-300">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setActive(isActive ? null : index)}
                      className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                    >
                      {isActive ? "Hide Details" : "View Details"}
                    </button>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-blue-400/20 bg-blue-500/10 px-5 py-2.5 text-sm font-semibold text-blue-100 transition hover:bg-blue-500/20"
                    >
                      GitHub
                    </a>
                  </div>
                </div>

                <div>
                  {resolvedDemo ? (
                    resolvedDemoType === "html" ? (
                      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white">
                        <div className="h-[380px] w-full bg-white">
                          <iframe
                            src={resolvedDemo}
                            title={`${project.title} demo`}
                            className="h-full w-full"
                            allowFullScreen
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
                        <div className="flex h-[380px] w-full items-center justify-center bg-slate-950 p-3">
                          <img
                            src={resolvedDemo}
                            alt={`${project.title} demo`}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                      </div>
                    )
                  ) : (
                    <div className="flex h-[380px] items-center justify-center rounded-2xl border border-white/10 bg-slate-900/60 px-6 text-center">
                      <div>
                        <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
                          Demo Preview
                        </p>
                        <p className="mt-3 text-lg font-medium text-slate-300">
                          Add a GIF or HTML demo in /public/projects
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {isActive && (
                <div className="mt-8 border-t border-white/10 pt-8">
                  {resolvedDemo && (
                    <div className="mb-6 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60">
                      {resolvedDemoType === "html" ? (
                        <div className="h-[520px] w-full bg-white">
                          <iframe
                            src={resolvedDemo}
                            title={`${project.title} full demo`}
                            className="h-full w-full"
                            allowFullScreen
                          />
                        </div>
                      ) : (
                        <div className="flex h-[520px] w-full items-center justify-center bg-slate-950 p-4">
                          <img
                            src={resolvedDemo}
                            alt={`${project.title} full demo`}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                      <h4 className="text-lg font-semibold text-white">
                        Problem Statement
                      </h4>
                      <p className="mt-3 leading-7 text-slate-300">
                        {project.details.problem}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                      <h4 className="text-lg font-semibold text-white">
                        Solution Overview
                      </h4>
                      <p className="mt-3 leading-7 text-slate-300">
                        {project.details.overview}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                      <h4 className="text-lg font-semibold text-white">
                        Key Features
                      </h4>
                      <ul className="mt-4 space-y-3">
                        {project.details.features.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-sm leading-6 text-slate-300"
                          >
                            <span className="mt-2 h-2 w-2 rounded-full bg-blue-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                      <h4 className="text-lg font-semibold text-white">
                        ML / AI Concepts Used
                      </h4>
                      <ul className="mt-4 space-y-3">
                        {project.details.mlConcepts.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-sm leading-6 text-slate-300"
                          >
                            <span className="mt-2 h-2 w-2 rounded-full bg-blue-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {project.details.algorithms &&
                  project.details.algorithms.length > 0 ? (
                    <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                      <h4 className="text-lg font-semibold text-white">
                        Algorithms / Core Techniques
                      </h4>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.details.algorithms.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-sm font-medium text-blue-100"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                    <h4 className="text-lg font-semibold text-white">
                      Workflow
                    </h4>
                    <ol className="mt-4 space-y-3">
                      {project.details.workflow.map((step, stepIndex) => (
                        <li
                          key={step}
                          className="flex gap-4 text-sm leading-6 text-slate-300"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-xs font-bold text-blue-200">
                            {stepIndex + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {(project.details.challenges?.length ||
                    project.details.improvements?.length) && (
                    <div className="mt-6 grid gap-6 lg:grid-cols-2">
                      {project.details.challenges &&
                      project.details.challenges.length > 0 ? (
                        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                          <h4 className="text-lg font-semibold text-white">
                            Challenges
                          </h4>
                          <ul className="mt-4 space-y-3">
                            {project.details.challenges.map((item) => (
                              <li
                                key={item}
                                className="flex gap-3 text-sm leading-6 text-slate-300"
                              >
                                <span className="mt-2 h-2 w-2 rounded-full bg-blue-400" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {project.details.improvements &&
                      project.details.improvements.length > 0 ? (
                        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                          <h4 className="text-lg font-semibold text-white">
                            Future Improvements
                          </h4>
                          <ul className="mt-4 space-y-3">
                            {project.details.improvements.map((item) => (
                              <li
                                key={item}
                                className="flex gap-3 text-sm leading-6 text-slate-300"
                              >
                                <span className="mt-2 h-2 w-2 rounded-full bg-blue-400" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                    >
                      View Code on GitHub
                    </a>

                    {resolvedDemoType === "html" && resolvedDemo ? (
                      <a
                        href={resolvedDemo}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                      >
                        Open HTML Demo
                      </a>
                    ) : null}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}