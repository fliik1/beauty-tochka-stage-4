import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
type Props = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  icon?: ReactNode;
} & ({ href: string; external?: boolean } | { onClick: () => void });
export function Button(props: Props) {
  const className = "btn " + (props.variant ?? "primary");
  const label = (
    <>
      <span>{props.children}</span>
      {props.icon ?? <ArrowUpRight aria-hidden />}
    </>
  );
  return "href" in props ? (
    <a
      className={className}
      href={props.href}
      target={props.external ? "_blank" : undefined}
      rel={props.external ? "noreferrer" : undefined}
    >
      {label}
    </a>
  ) : (
    <button type="button" className={className} onClick={props.onClick}>
      {label}
    </button>
  );
}
