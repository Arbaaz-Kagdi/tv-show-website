import s from "./style.module.css";
import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "react-bootstrap-icons";
import type { MediaMode } from "../../types/media";

interface ModeToggleProps {
  mode: MediaMode;
  onToggle: (mode: MediaMode) => void;
}

const OPTIONS: { value: MediaMode; label: string }[] = [
  { value: "tv", label: "TV Shows" },
  { value: "movie", label: "Movies" },
];

export function ModeToggle({ mode, onToggle }: ModeToggleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const currentOption = OPTIONS.find((opt) => opt.value === mode) || OPTIONS[0];

  return (
    <div className={s.container} ref={dropdownRef}>
      <div className={s.selector} onClick={() => setIsOpen(!isOpen)}>
        <span className={s.currentLabel}>{currentOption.label}</span>
        <ChevronDown
          color="white"
          size={14}
          className={`${s.icon} ${isOpen ? s.iconOpen : ""}`}
        />
      </div>
      {isOpen && (
        <div className={s.dropdown}>
          {OPTIONS.map((opt) => (
            <div
              key={opt.value}
              className={`${s.option} ${mode === opt.value ? s.active : ""}`}
              onClick={() => {
                onToggle(opt.value);
                setIsOpen(false);
              }}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
