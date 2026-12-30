const latin = /([A-Za-z][A-Za-z0-9]*(?:-[A-Za-z0-9]+)*)/

/** Isolates Latin terms so the Arabic around them keeps its order. */
export function Mixed({ children }: { children: string }) {
  return children.split(latin).map((part, i) => (i % 2 ? <bdi key={i} lang="en">{part}</bdi> : part))
}
