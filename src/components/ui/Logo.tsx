import { Link } from "react-router-dom";
import logoWebp from "@/assets/logos/logo-original.webp";
import { cn } from "@/utils/classNames";

interface LogoProps {
  variant?: "color" | "white" | "dark" | "onDark";
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

const sizes = {
  sm: { box: "h-10 w-10", text: "text-xs", subtext: "text-[10px]", img: 40 },
  md: { box: "h-14 w-14", text: "text-base", subtext: "text-xs", img: 56 },
  lg: { box: "h-24 w-24", text: "text-xl", subtext: "text-sm", img: 96 },
};

const textColor = {
  color: "text-brand-primary-dark",
  white: "text-white",
  dark: "text-neutral-900",
  onDark: "text-white",
};

const imageStyle = {
  color: "mix-blend-multiply",
  dark: "mix-blend-multiply",
  white: "",
  onDark: "",
} as const;

const wrapperStyle = {
  color: "",
  dark: "",
  white: "rounded-md bg-white/95 p-1 shadow-sm ring-1 ring-white/40",
  onDark: "",
} as const;

export function Logo({
  variant = "color",
  size = "md",
  showText = true,
  className,
}: LogoProps) {
  const s = sizes[size];
  return (
    <Link
      to="/"
      aria-label="TuFisioBlog - Inicio"
      title="TuFisioBlog - Inicio"
      className={cn(
        "inline-flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex items-center justify-center",
          s.box,
          wrapperStyle[variant],
        )}
      >
        <img
          src={logoWebp}
          alt=""
          width={s.img}
          height={s.img}
          className={cn("h-full w-full object-contain", imageStyle[variant])}
          fetchPriority="high"
        />
      </span>
      {showText && (
        <span className={cn("flex flex-col leading-tight", textColor[variant])}>
          <span
            className={cn("font-heading font-semibold tracking-wide", s.text)}
          >
            FISIOTERAPIA
          </span>
          <span
            className={cn(
              "font-heading font-normal tracking-wide opacity-80",
              s.subtext,
            )}
          >
            Blog
          </span>
        </span>
      )}
    </Link>
  );
}

export default Logo;
