import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-3xl items-center justify-between px-6 py-10 text-xs text-space-muted">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <span>{profile.location}</span>
    </footer>
  );
}
