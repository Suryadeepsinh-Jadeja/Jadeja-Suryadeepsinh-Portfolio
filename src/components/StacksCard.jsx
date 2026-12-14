import Card from "./Card";
import { skillGroups } from "../data/skills";

export default function StacksCard() {
  return (
    <Card icon="🧰" title="Stacks">
      <div className="flex flex-col gap-4">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <p className="text-xs uppercase tracking-wide text-space-muted">{group.label}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-space-border px-2.5 py-1 text-xs text-space-text"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
