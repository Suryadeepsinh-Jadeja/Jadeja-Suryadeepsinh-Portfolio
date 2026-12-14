import Card from "./Card";
import { education } from "../data/education";

export default function CurrentlyCard() {
  return (
    <Card icon="🎓" title="Currently">
      <p className="text-white">{education.degree}</p>
      <p className="text-sm text-space-muted">{education.school}</p>
      <p className="mt-3 text-sm text-space-muted">
        {education.period} · {education.detail}
      </p>
    </Card>
  );
}
