// Builder for Pipeline console scenarios. It keeps the batch files short:
//   steps  "first | second | third"
//   terms  "Term = definition | Term = definition"
//   log    one line per row, each starting with "|" (everything before the first "|" is indentation)
//   diag   ["correct :: why it is right", "wrong :: why it is wrong", ...]
//   fix    same shape as diag
// The output has exactly the same field names as every other entry in the catalog.

const opts = (list) => list.map((s) => { const i = s.indexOf(" :: "); return [s.slice(0, i), s.slice(i + 4)]; });

export function P(o) {
  const { steps, terms, pipe, ...rest } = o;
  return {
    ...rest,
    steps: steps.split(" | ").map((x) => x.trim()),
    terms: terms.split(" | ").map((t) => { const i = t.indexOf(" = "); return [t.slice(0, i).trim(), t.slice(i + 3).trim()]; }),
    pipe: {
      ...pipe,
      log: pipe.log.split("\n").filter((l) => l.includes("|")).map((l) => l.slice(l.indexOf("|") + 1)),
      diag: opts(pipe.diag), fix: opts(pipe.fix),
    },
  };
}

export const C = {
  build: "Build failures", test: "Test failures", design: "Pipeline design", docker: "Docker and images",
  k8s: "Kubernetes deploy errors", iac: "IaC and config management", ver: "Versioning and release", git: "Git workflows",
};
