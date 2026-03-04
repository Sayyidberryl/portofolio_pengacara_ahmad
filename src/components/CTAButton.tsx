import { Link } from "react-router-dom";

interface CTAButtonProps {
  label: string;
  to?: string;
  href?: string;
  variant?: "primary" | "outline" | "white" | "outline-white";
  size?: "normal" | "lg";
  icon?: string;
  onClick?: () => void;
}

export default function CTAButton({
  label, to, href, variant = "primary", size = "normal", icon, onClick,
}: CTAButtonProps) {
  const cls = `btn btn-${variant}${size === "lg" ? " btn-lg" : ""}`;

  if (to) {
    return <Link to={to} className={cls} onClick={onClick}>{icon && <span>{icon}</span>}{label}</Link>;
  }
  if (href) {
    return <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{icon && <span>{icon}</span>}{label}</a>;
  }
  return <button className={cls} onClick={onClick}>{icon && <span>{icon}</span>}{label}</button>;
}
