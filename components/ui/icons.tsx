import type { SVGProps } from "react";

function Icon({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

type Props = SVGProps<SVGSVGElement>;

export const SearchIcon = (p: Props) => (
  <Icon {...p}><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></Icon>
);
export const HeartIcon = ({ filled, ...p }: Props & { filled?: boolean }) => (
  <Icon {...p}>
    <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.500 15.400 12 20 12 20Z" fill={filled ? "currentColor" : "none"} />
  </Icon>
);
export const BagIcon = (p: Props) => (
  <Icon {...p}><path d="M6 8h12l1 12H5L6 8Z" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></Icon>
);
export const MenuIcon = (p: Props) => <Icon {...p}><path d="M4 7h16M4 12h16M4 17h10" /></Icon>;
export const CloseIcon = (p: Props) => <Icon {...p}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const ArrowIcon = (p: Props) => <Icon {...p}><path d="M4 12h16m-6-6 6 6-6 6" /></Icon>;
export const ChevronIcon = (p: Props) => <Icon {...p}><path d="m6 9 6 6 6-6" /></Icon>;
export const CheckIcon = (p: Props) => <Icon {...p}><path d="m5 12.500 4.500 4.500L19 7.500" /></Icon>;
export const PlusIcon = (p: Props) => <Icon {...p}><path d="M12 5v14M5 12h14" /></Icon>;
export const MinusIcon = (p: Props) => <Icon {...p}><path d="M5 12h14" /></Icon>;
export const FilterIcon = (p: Props) => (
  <Icon {...p}><path d="M4 7h10m4 0h2M4 17h4m4 0h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></Icon>
);
export const SwapIcon = (p: Props) => (
  <Icon {...p}><path d="M7 4 4 7l3 3M4 7h13M17 20l3-3-3-3M20 17H7" /></Icon>
);
export const TruckIcon = (p: Props) => (
  <Icon {...p}><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.500" r="1.700" /><circle cx="17" cy="17.500" r="1.700" /></Icon>
);
export const SealIcon = (p: Props) => (
  <Icon {...p}><circle cx="12" cy="12" r="8.500" /><path d="m8.500 12.300 2.500 2.500 4.800-5" /></Icon>
);
export const CashIcon = (p: Props) => (
  <Icon {...p}><rect x="3" y="6.500" width="18" height="11" rx="2" /><circle cx="12" cy="12" r="2.500" /><path d="M6.500 12h.01M17.500 12h.01" /></Icon>
);
export const ChatIcon = (p: Props) => (
  <Icon {...p}><path d="M4 20l1.300-4A8 8 0 1 1 8 18.700L4 20Z" /><path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1-1.500-2-1-1 .800a5 5 0 0 1-2-2l.800-1-1-2L9 9.500Z" /></Icon>
);
export const InstagramIcon = (p: Props) => (
  <Icon {...p}><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.500" /><path d="M17 7.200h.01" /></Icon>
);
export const TikTokIcon = (p: Props) => (
  <Icon {...p}><path d="M14 4v11a4 4 0 1 1-4-4" /><path d="M14 4c.5 2.800 2.400 4.600 5 5" /></Icon>
);
export const MailIcon = (p: Props) => (
  <Icon {...p}><rect x="3" y="5.500" width="18" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></Icon>
);
