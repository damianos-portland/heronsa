import { projects, inProgressProjects } from "@/content/projects";

export function liveKpis() {
  const active = inProgressProjects.length;
  const completed = projects.filter((p) => p.status === "completed").length;
  const avgProgress = active
    ? Math.round(
        inProgressProjects.reduce((s, p) => s + p.progress, 0) / active
      )
    : 0;
  const sectors = new Set(projects.map((p) => p.sector)).size;
  return [
    { key: "active", label: "Active Sites", value: active, suffix: "" },
    { key: "completed", label: "Delivered", value: completed, suffix: "+" },
    { key: "avg", label: "Avg. Completion", value: avgProgress, suffix: "%" },
    { key: "sectors", label: "Sectors", value: sectors, suffix: "" },
  ];
}
