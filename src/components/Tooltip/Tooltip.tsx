import type { ReactNode } from "react";
import s from "./style.module.css";

interface TooltipProps {
  children: ReactNode;
  message?: string;
  show: boolean;
}

export function Tooltip({ children, message, show }: TooltipProps) {
  return (
    <div className={s.tooltip_container}>
      {children}
      {show && message && <div className={s.tooltip}>{message}</div>}
    </div>
  );
}
