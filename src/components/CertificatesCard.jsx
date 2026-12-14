import Card from "./Card";
import { certificates } from "../data/certificates";

export default function CertificatesCard() {
  return (
    <Card icon="📜" title="Certificates & Achievements">
      <ul className="flex flex-col gap-3">
        {certificates.map((cert) => (
          <li key={cert.name} className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-white">{cert.name}</p>
              <p className="text-xs text-space-muted">{cert.issuer}</p>
            </div>
            {cert.fileUrl && (
              <a
                href={cert.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 text-xs text-space-accent hover:underline"
              >
                View
              </a>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}
