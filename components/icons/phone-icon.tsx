import type { SVGProps } from "react";

export function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M6.62 5.2c.36-.37.94-.42 1.36-.12l2.05 1.48c.44.32.58.92.33 1.4l-.92 1.75a.75.75 0 0 0 .12.86l3.87 3.87c.23.23.58.28.86.12l1.75-.92c.48-.25 1.08-.11 1.4.33l1.48 2.05c.3.42.25 1-.12 1.36l-.95.95c-.71.71-1.76.96-2.72.66-2.4-.76-4.66-2.12-6.57-4.03s-3.27-4.17-4.03-6.57c-.3-.96-.05-2.01.66-2.72l.95-.95Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}
