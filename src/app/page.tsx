import Image from "next/image";

type GitHubUser = {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
};

type GitHubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
};

type FeaturedProject = {
  name: string;
  description: string;
  stack: string[];
  accent: string;
  href: string;
  language: string;
  stars: number;
  forks: number;
  updatedAt: string;
};

const username = "AliAbbas75";

const curatedProjects: Record<
  string,
  { description: string; stack: string[]; accent: string }
> = {
  waterNet: {
    description:
      "A collaborative web platform with frontend, backend, and tracking work. Recent updates point to milestone delivery and wallet-provider integration.",
    stack: ["JavaScript", "CSS", "HTML"],
    accent: "from-[#1f6f78] to-[#2da7a0]",
  },
  firepad_vp: {
    description:
      "A multi-language project with JavaScript, HTML, and C# components, suggesting a wider app surface and cross-stack experimentation.",
    stack: ["JavaScript", "HTML", "C#"],
    accent: "from-[#16393d] to-[#4f7d84]",
  },
  "music-app": {
    description:
      "A React + Vite music experience that includes loading states and auto sign-out behavior, showing attention to product polish.",
    stack: ["React", "Vite", "JavaScript"],
    accent: "from-[#d67e35] to-[#f0ab63]",
  },
  "react-hrm": {
    description:
      "A React HRM dashboard focused on employee workflows, attendance, and streamlined admin operations.",
    stack: ["React", "HRM", "JavaScript"],
    accent: "from-[#59452b] to-[#9d7447]",
  },
};

const fallbackFeaturedProjects: FeaturedProject[] = [
  {
    name: "waterNet",
    description:
      "A collaborative web platform with frontend, backend, and tracking work. Recent updates point to milestone delivery and wallet-provider integration.",
    stack: ["JavaScript", "CSS", "HTML"],
    accent: "from-[#1f6f78] to-[#2da7a0]",
    href: "https://github.com/AliAbbas75/waterNet",
    language: "JavaScript",
    stars: 0,
    forks: 0,
    updatedAt: "Recently",
  },
  {
    name: "firepad_vp",
    description:
      "A multi-language project with JavaScript, HTML, and C# components, suggesting a wider app surface and cross-stack experimentation.",
    stack: ["JavaScript", "HTML", "C#"],
    accent: "from-[#16393d] to-[#4f7d84]",
    href: "https://github.com/AliAbbas75/firepad_vp",
    language: "JavaScript",
    stars: 0,
    forks: 0,
    updatedAt: "Recently",
  },
  {
    name: "music-app",
    description:
      "A React + Vite music experience that includes loading states and auto sign-out behavior, showing attention to product polish.",
    stack: ["React", "Vite", "JavaScript"],
    accent: "from-[#d67e35] to-[#f0ab63]",
    href: "https://github.com/AliAbbas75/music-app",
    language: "JavaScript",
    stars: 0,
    forks: 0,
    updatedAt: "Recently",
  },
  {
    name: "react-hrm",
    description:
      "A React HRM dashboard focused on employee workflows, attendance, and streamlined admin operations.",
    stack: ["React", "HRM", "JavaScript"],
    accent: "from-[#59452b] to-[#9d7447]",
    href: "https://github.com/AliAbbas75/react-hrm",
    language: "JavaScript",
    stars: 0,
    forks: 0,
    updatedAt: "Recently",
  },
];

const fallbackQuickStats = [
  { label: "Public repos", value: "10" },
  { label: "Top language", value: "JavaScript" },
  { label: "Current focus", value: "Productive UI work" },
];

const contactLinks = [
  {
    label: "Email",
    value: "aliabbass123895@gmail.com",
    href: "mailto:aliabbass123895@gmail.com",
  },
  {
    label: "Phone",
    value: "+92-337-7674543",
    href: "tel:+923377674543",
  },
  {
    label: "LinkedIn",
    value: "ali-abbas-81ba1124a",
    href: "https://www.linkedin.com/in/ali-abbas-81ba1124a/",
  },
  {
    label: "GitHub",
    value: "AliAbbas75",
    href: "https://github.com/AliAbbas75",
  },
];

const skills = [
  "React",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "CSS",
  "Python",
  "Backend integration",
  "Dashboard workflows",
];

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "my-portfolio",
      },
      next: { revalidate: 60 * 60 * 24 },
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function topLanguage(repos: GitHubRepo[] | null): string {
  if (!repos || repos.length === 0) {
    return "JavaScript";
  }

  const counts = new Map<string, number>();

  for (const repo of repos) {
    if (!repo.language) {
      continue;
    }

    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }

  const [language] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0] ?? ["JavaScript"];
  return language;
}

function buildFeaturedProjects(repos: GitHubRepo[]): FeaturedProject[] {
  const preferredOrder = ["react-hrm","waterNet","music-app","firepad_vp"];
  const repoMap = new Map(repos.map((repo) => [repo.name, repo]));

  return preferredOrder
    .map((name) => {
      const repo = repoMap.get(name);

      if (!repo) {
        return null;
      }

      const curated = curatedProjects[name] ?? {
        description: repo.description ?? "A public GitHub project.",
        stack: [repo.language ?? "JavaScript"],
        accent: "from-[#1f6f78] to-[#2da7a0]",
      };

      return {
        name: repo.name,
        description: repo.description ?? curated.description,
        stack: curated.stack,
        accent: curated.accent,
        href: repo.html_url,
        language: repo.language ?? "Mixed",
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: formatDate(repo.updated_at),
      } satisfies FeaturedProject;
    })
    .filter((project): project is FeaturedProject => Boolean(project));
}

export default async function Home() {
  const [profile, repos] = await Promise.all([
    fetchJson<GitHubUser>(`https://api.github.com/users/${username}`),
    fetchJson<GitHubRepo[]>(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
  ]);

  const filteredRepos = repos?.filter((repo) => !repo.fork) ?? null;
  const featuredProjects =
    filteredRepos && filteredRepos.length > 0
      ? buildFeaturedProjects(filteredRepos)
      : fallbackFeaturedProjects;

  const quickStats = profile
    ? [
        { label: "Public repos", value: String(profile.public_repos) },
        { label: "Top language", value: topLanguage(filteredRepos) },
        { label: "Followers", value: String(profile.followers) },
      ]
    : fallbackQuickStats;

  const displayName = profile?.name ?? username;
  const bio =
    profile?.bio ??
    "Building sharp portfolio-ready interfaces from the projects already in the repo list.";
  const profileUrl = profile?.html_url ?? `https://github.com/${username}`;
  const repositoriesUrl = `https://github.com/${username}?tab=repositories`;

  return (
    <main id="top" className="portfolio-shell flex-1">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-6 sm:px-10 lg:px-12">
        <header className="glass-card relative z-10 mb-8 flex flex-col gap-6 rounded-4xl px-6 py-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-(--muted)">
              Portfolio / Full-Stack Engineer
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Ali Abbas
            </h1>
            <p className="mt-2 text-sm text-(--muted)">Full-Stack Engineer building practical React apps.</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-medium">
            <a
              className="rounded-full border border-(--border) bg-white/70 px-4 py-2 transition-transform duration-200 hover:-translate-y-0.5"
              href={profileUrl}
              target="_blank"
              rel="noreferrer"
            >
              GitHub profile
            </a>
            <a
              className="rounded-full bg-(--accent) px-4 py-2 text-[#f8f3ec] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-(--accent-strong)"
              href="#projects"
            >
              View projects
            </a>
          </div>
        </header>

        <section className="relative z-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="glass-card rounded-4xl p-6 sm:p-8 lg:p-10">
            <p className="inline-flex rounded-full border border-(--border) bg-white/70 px-4 py-2 font-mono text-xs uppercase tracking-[0.3em] text-(--muted)">
              Full-Stack Engineer | React, JavaScript, TypeScript, Python
            </p>
            <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-(--accent-strong) sm:text-5xl lg:text-6xl">
              I build responsive, scalable applications from frontend to backend.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-(--muted) sm:text-xl">
              Full-stack engineer with a focus on clean architecture, product-minded UI, and backend systems that work at scale. From React interfaces to Python services, I deliver end-to-end solutions that users love and codebases respect.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="rounded-full bg-(--accent) px-5 py-3 text-sm font-semibold text-[#f8f3ec] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-(--accent-strong)"
                href={repositoriesUrl}
                target="_blank"
                rel="noreferrer"
              >
                Browse all repos
              </a>
              <a
                className="rounded-full border border-(--border) bg-white/80 px-5 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5"
                href="#contact"
              >
                Contact details
              </a>
            </div>
          </div>

          <aside className="glass-card rounded-4xl p-6 sm:p-8">
            <div className="flex items-center gap-4">
              {profile?.avatar_url ? (
                <Image
                  src={profile.avatar_url}
                  alt={`${displayName} avatar`}
                  width={96}
                  height={96}
                  className="rounded-3xl border border-(--border)"
                  priority
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-(--border) bg-white/80 font-mono text-xl font-semibold text-(--accent-strong)">
                  AA
                </div>
              )}
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-(--muted)">
                  Snapshot
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-(--accent-strong)">
                  {displayName}
                </h3>
                <p className="mt-2 text-sm leading-6 text-(--muted)">
                  {profile?.bio ?? "A focused public GitHub profile with React-heavy work."}
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4">
              {quickStats.map((item) => (
                <div key={item.label} className="rounded-[28px] border border-(--border) bg-white/70 p-4">
                  <p className="text-sm text-(--muted)">{item.label}</p>
                  <p className="mt-1 text-xl font-semibold text-(--accent-strong)">{item.value}</p>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="relative z-10 mt-6">
          <div className="glass-card rounded-4xl p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-(--muted)">Skills</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-(--border) bg-white/80 px-4 py-2 text-sm font-medium text-(--accent-strong)"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="relative z-10 mt-6">
          <div className="glass-card rounded-4xl p-6 sm:p-8 lg:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-(--muted)">Hero</p>
            <div className="mt-6">
              <h2 className="text-4xl font-bold tracking-tight text-(--accent-strong) md:text-5xl">
                Building full-stack solutions that matter
              </h2>
              <p className="mt-4 max-w-3xl text-lg leading-7 text-(--muted)">
                I design and build responsive, useful interfaces backed by solid backend systems. From React frontends to Python backends, from UI polish to cross-platform experiments—I work end-to-end to deliver real product value.
              </p>
            </div>
          </div>
        </section>

        <section className="relative z-10 mt-6">
          <div className="glass-card rounded-4xl p-6 sm:p-8 lg:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-(--muted)">Approach</p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-(--accent-soft) font-mono text-sm font-semibold text-(--accent-strong)">
                    1
                  </div>
                  <h3 className="text-lg font-semibold text-(--accent-strong)">Sharp foundations</h3>
                </div>
                <p className="text-sm leading-6 text-(--muted)">
                  Start with clear architecture and purposeful design. Every component earns its place.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-(--accent-soft) font-mono text-sm font-semibold text-(--accent-strong)">
                    2
                  </div>
                  <h3 className="text-lg font-semibold text-(--accent-strong)">Feature depth</h3>
                </div>
                <p className="text-sm leading-6 text-(--muted)">
                  Build features that work across the whole stack. React, backend services, real workflows.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-(--accent-soft) font-mono text-sm font-semibold text-(--accent-strong)">
                    3
                  </div>
                  <h3 className="text-lg font-semibold text-(--accent-strong)">Product polish</h3>
                </div>
                <p className="text-sm leading-6 text-(--muted)">
                  Attention to detail: loading states, error handling, user delight. Real product thinking.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative z-10 mt-6">
          <div className="glass-card rounded-4xl p-6 sm:p-8 lg:p-10 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-(--muted)">Next steps</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-(--accent-strong)">
              Ready to work together?
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-sm leading-6 text-(--muted)">
              Whether you have a specific project in mind or want to explore possibilities, I'm ready to discuss how I can help you build something meaningful.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              <a
                href="mailto:aliabbass123895@gmail.com"
                className="inline-flex items-center gap-2 rounded-3xl bg-(--accent-strong) text-white px-6 py-3 font-medium transition-transform duration-200 hover:-translate-y-0.5"
              >
                Get in touch
              </a>
              <a
                href="https://www.linkedin.com/in/ali-abbas-81ba1124a/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-3xl border border-(--border) bg-white/80 px-6 py-3 font-medium transition-transform duration-200 hover:-translate-y-0.5 text-(--accent-strong)"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </section>

        <section className="relative z-10 mt-6">
          <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="glass-card rounded-4xl p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-(--muted)">Profile</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight text-(--accent-strong)">
                {displayName}
              </h3>
              <p className="mt-3 text-sm leading-6 text-(--muted)">
                Based in Pakistan and focused on building responsive, useful interfaces with real product intent.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
                <span className="rounded-full bg-(--accent-soft) px-4 py-2 text-(--accent-strong)">
                  Pakistan
                </span>
                <span className="rounded-full bg-white/80 px-4 py-2 text-(--accent-strong)">
                  Full-Stack Engineer
                </span>
              </div>
            </div>

            <div className="glass-card rounded-4xl p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-(--muted)">Selected links</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    className="rounded-[28px] border border-(--border) bg-white/80 p-4 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--muted)">
                      {link.label}
                    </p>
                    <p className="mt-2 text-sm font-medium text-(--accent-strong)">{link.value}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="relative z-10 mt-6">
          <div className="glass-card rounded-4xl p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-(--muted)">
                  Featured work
                </p>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight text-(--accent-strong)">
                  Complete projects built end-to-end
                </h3>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-(--muted)">
                Full-stack implementations from frontend interfaces to backend systems. Each project demonstrates clean architecture, production-ready code, and attention to user experience.
              </p>
            </div>

            <div className="mt-8 grid gap-5 xl:grid-cols-2">
              {featuredProjects.map((project) => (
                <a
                  key={project.name}
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-[28px] border border-(--border) bg-white/80 p-5 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className={`h-2 rounded-full bg-linear-to-r ${project.accent}`} />
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-2xl font-semibold tracking-tight text-(--accent-strong)">
                        {project.name}
                      </h4>
                      <p className="mt-3 max-w-xl text-sm leading-6 text-(--muted)">
                        {project.description}
                      </p>
                    </div>
                    <span className="rounded-full border border-(--border) px-3 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-(--muted) transition-colors group-hover:bg-(--accent-soft)">
                      Repo
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-(--accent-soft) px-3 py-1 text-xs font-medium text-(--accent-strong)"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-3 border-t border-(--border) pt-4 text-xs text-(--muted)">
                    <div>
                      <p className="font-mono uppercase tracking-[0.2em]">Language</p>
                      <p className="mt-1 text-sm font-medium text-(--accent-strong)">{project.language}</p>
                    </div>
                    <div>
                      <p className="font-mono uppercase tracking-[0.2em]">Stars</p>
                      <p className="mt-1 text-sm font-medium text-(--accent-strong)">{project.stars}</p>
                    </div>
                    <div>
                      <p className="font-mono uppercase tracking-[0.2em]">Updated</p>
                      <p className="mt-1 text-sm font-medium text-(--accent-strong)">{project.updatedAt}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="relative z-10 mt-6 pb-4">
          <div className="glass-card flex flex-col gap-6 rounded-4xl p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-(--muted)">Contact</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-(--accent-strong)">
                Want to reach me directly?
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-(--muted)">
                I’m available by email, phone, and LinkedIn. GitHub stays linked here too, so anyone reviewing the site can jump straight into the work.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:min-w-md">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  className="rounded-3xl border border-(--border) bg-white/80 px-5 py-4 transition-transform duration-200 hover:-translate-y-0.5"
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-(--muted)">
                    {link.label}
                  </p>
                  <p className="mt-2 text-sm font-medium text-(--accent-strong)">{link.value}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
