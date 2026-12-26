import { skillGroups } from "@/data/content";
import { ToolLogo } from "@/lib/brand-icons";
import { Stagger, StaggerItem } from "./motion";
import { Icon } from "./primitives";

/** Categorised tool/skill grid with brand logos. */
export function SkillGrid() {
  return (
    <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {skillGroups.map((g) => (
        <StaggerItem
          key={g.title}
          className="card group rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/50"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent-deep group-hover:text-white">
              <Icon name={g.icon} className="size-5" />
            </span>
            <h3 className="font-display text-base font-semibold tracking-tight text-strong">{g.title}</h3>
          </div>
          <ul className="flex flex-col gap-2.5">
            {g.items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm text-paper/85 transition-colors hover:text-strong [&:hover_svg]:text-accent [&:hover_span]:text-accent"
              >
                <ToolLogo name={item} className="size-[18px] shrink-0 text-muted transition-colors" />
                {item}
              </li>
            ))}
          </ul>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
