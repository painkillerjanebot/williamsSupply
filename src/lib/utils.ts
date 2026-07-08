type ClassValue = string | number | boolean | undefined | null

/**
 * Conditionally join class names together.
 * A lightweight alternative to clsx + tailwind-merge — no extra dependencies.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ')
}
