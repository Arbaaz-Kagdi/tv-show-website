import s from "./style.module.css";

interface LogoProps {
  title: string;
  subtitle?: string;
  img: string;
  onClick?: () => void;
  color?: string;
  subtitleColor?: string;
}

export function Logo({
  title,
  subtitle,
  img,
  onClick,
  color,
  subtitleColor,
}: LogoProps) {
  return (
    <>
      <div>
        <div
          className={s.flexContainer}
          onClick={onClick}
          style={{ cursor: "pointer" }}
        >
          <img src={img} alt="Logo" className={s.img} />
          <div className={s.title} style={{ color }}>
            {title}
          </div>
        </div>
        {subtitle && (
          <div className={s.subtitle} style={{ color: subtitleColor }}>
            {subtitle}
          </div>
        )}
      </div>
    </>
  );
}
