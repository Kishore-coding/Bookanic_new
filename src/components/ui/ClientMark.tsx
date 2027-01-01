/** A client's initials in a navy circle. Decorative: the name is always beside it. */
export function ClientMark({ name }: { name: string }) {
  const initials = name
    .replace(/[[\]]/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
  return (
    <span className="tm-mark" aria-hidden="true">
      {initials}
    </span>
  );
}
