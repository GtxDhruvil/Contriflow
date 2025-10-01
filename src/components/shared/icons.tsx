import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2l5.5 9h-11L12 2z" fill="currentColor" stroke="none" />
      <path d="M5.5 13h13l-6.5 9-6.5-9z" />
      <path d="M13.5 13L12 11l-1.5 2" />
    </svg>
  );
}

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2l5.5 9h-11L12 2z" className="text-cyan-400/50" fill="currentColor" stroke="none" />
      <path d="M5.5 13h13l-6.5 9-6.5-9z" className="text-cyan-400" fill="currentColor" />
      <path d="M13.5 13L12 11l-1.5 2" stroke="none" fill="hsl(var(--primary))" />
    </svg>
  ),
};
