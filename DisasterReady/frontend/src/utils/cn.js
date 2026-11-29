/** Tiny class-name joiner (keeps us dependency-free). */
export const cn = (...parts) => parts.filter(Boolean).join(' ');
