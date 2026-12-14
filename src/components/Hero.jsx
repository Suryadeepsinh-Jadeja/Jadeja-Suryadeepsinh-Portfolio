import { profile } from "../data/profile";

function SocialLink({ href, label }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-full border border-space-border px-4 py-1.5 text-sm text-space-muted transition hover:border-space-accent hover:text-space-accent"
    >
      {label}
    </a>
  );
}

export default function Hero() {
  return (
    <header className="mx-auto flex max-w-3xl flex-col items-start gap-4 px-6 pt-24 pb-12">
      <div className="h-16 w-16 overflow-hidden rounded-full border border-space-border bg-space-card">
        <img
          src="/myphoto.jpeg"
          alt={profile.name}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>
      <h1 className="text-2xl font-semibold text-white">{profile.name}</h1>
      <p className="max-w-xl text-space-muted">
        {profile.bio}
      </p>
      <div className="flex flex-wrap gap-2 pt-2">
        <SocialLink href={profile.socials.github} label="GitHub" />
        <SocialLink href={profile.socials.linkedin} label="LinkedIn" />
        <SocialLink href={profile.socials.twitter} label="Twitter" />
        <SocialLink href={`mailto:${profile.email}`} label="Email" />
        <SocialLink href={profile.resumeUrl} label="Resume" />
      </div>
    </header>
  );
}
