import React from 'react';
import {
  Code2Icon,
  SmartphoneIcon,
  MonitorSmartphoneIcon,
  UsersIcon,
  FigmaIcon,
  BriefcaseIcon
} from 'lucide-react';

export default function MyServices() {
  const services = [
    {
      title: "Web Development",
      description: "Crafting responsive and high-performance web applications using modern frameworks like React, Laravel, and ASP.NET Core.",
      icon: <Code2Icon className="size-[22px]" aria-hidden="true" />,
    },
    {
      title: "Mobile Development",
      description: "Developing intuitive cross-platform mobile solutions for Android and iOS using Flutter and native Kotlin Jetpack Compose.",
      icon: <SmartphoneIcon className="size-[22px]" aria-hidden="true" />,
    },
    {
      title: "Desktop Development",
      description: "Building robust desktop applications that prioritize system efficiency and seamless business logic integration.",
      icon: <MonitorSmartphoneIcon className="size-[22px]" aria-hidden="true" />,
    },
    {
      title: "Programming Mentoring",
      description: "Guiding aspiring developers to master algorithmic thinking, data structures, and industry-standard coding practices.",
      icon: <UsersIcon className="size-[22px]" aria-hidden="true" />,
    },
    {
      title: "UI/UX Design",
      description: "Designing minimalist and clean user interfaces that prioritize user experience and modern aesthetic consistency.",
      icon: <FigmaIcon className="size-[22px]" aria-hidden="true" />,
    },
    {
      title: "Project Management",
      description: "Overseeing the software development life cycle (SDLC) to ensure quality delivery and efficient system optimization.",
      icon: <BriefcaseIcon className="size-[22px]" aria-hidden="true" />,
    },
  ];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="px-4 py-20 md:py-28 border-t border-neutral-100 dark:border-white/10 bg-white dark:bg-[#0a0a0a] transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Expertise
          </p>
          <h2 id="services-heading" className="mt-2 font-sans text-3xl font-bold text-neutral-900 dark:text-white md:text-4xl tracking-tight">
            Specialized in building scalable software solutions
          </h2>
        </header>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {services.map((svc, index) => (
            <article
              key={index}
              role="listitem"
              className="group rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-white/5 p-6 transition-all hover:border-indigo-600/40 dark:hover:border-indigo-400/40 hover:shadow-lg hover:shadow-indigo-600/5 dark:hover:shadow-indigo-400/5"
            >
              <div
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/10 dark:bg-indigo-400/10 text-indigo-600 dark:text-indigo-400"
                aria-hidden="true"
              >
                {svc.icon}
              </div>
              <h3 className="mt-4 font-sans text-lg font-semibold text-neutral-900 dark:text-white">
                {svc.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-500 dark:text-white/60">
                {svc.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
