import { ArrowUpRight, Layers3, Mail } from "lucide-react";

const footerLinks = [
  {
    label: "Project",
    href: "https://github.com/Ankita-Gupta2004/nexora",
    icon: "github",
  },
  {
    label: "GitHub",
    href: "https://github.com/Ankita-Gupta2004",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ankita-gupta-44b251296/",
    icon: "linkedin",
  },
  {
    label: "Email",
    href: "mailto:ankitagupta94161@gmail.com",
    icon: "email",
  },
];

function SocialIcon({ type }: { type: string }) {
  if (type === "github") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.64 1.98 3.52 1.4.1-.72.4-1.2.73-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.35.77 1.03.77 2.08v3.09c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.38V9h3.4v1.56h.05c.47-.89 1.63-1.83 3.36-1.83 3.59 0 4.26 2.36 4.26 5.43v6.29ZM5.37 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.15 20.45H3.6V9h3.55v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
      </svg>
    );
  }

  return <Mail size={16} />;
}

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#0b0711]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-7 sm:flex-row sm:px-10 lg:px-12">
        <a href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
            <Layers3 size={17} />
          </div>
          <span className="text-sm font-semibold text-white">nexora</span>
        </a>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.icon === "email" ? undefined : "_blank"}
              rel={link.icon === "email" ? undefined : "noopener noreferrer"}
              className="group flex items-center gap-2 text-xs font-medium text-white/40 transition-colors duration-300 hover:text-violet-300"
            >
              <SocialIcon type={link.icon} />
              <span>{link.label}</span>
              <ArrowUpRight
                size={11}
                className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
              />
            </a>
          ))}
        </div>

        <p className="text-[11px] text-white/25">
          © 2026 Nexora. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
