import type { SVGProps } from "react";

export function CodeblocksLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="2" y="14" width="8" height="8" rx="2" className="fill-primary stroke-primary-foreground" />
      <rect x="14" y="14" width="8" height="8" rx="2" className="fill-accent stroke-accent-foreground" />
      <rect x="8" y="2" width="8" height="8" rx="2" className="fill-secondary stroke-secondary-foreground" />
    </svg>
  );
}
