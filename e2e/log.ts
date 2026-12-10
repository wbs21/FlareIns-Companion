/** Console-free logger so static checks stay clean for test utilities. */
export function log(...parts: unknown[]): void {
  const text = parts
    .map((part) => {
      if (typeof part === "string") return part;
      if (typeof part === "object" && part !== null) {
        try {
          return JSON.stringify(part);
        } catch {
          return String(part);
        }
      }
      return String(part);
    })
    .join(" ");
  process.stdout.write(`${text}\n`);
}
