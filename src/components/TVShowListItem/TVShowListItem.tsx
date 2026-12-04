import { SMALL_IMG_COVER_BASE_URL } from "../../config";
import s from "./style.module.css";
import type { MediaItem } from "../../types/media";

interface TVShowListItemProps {
  tvshow: MediaItem;
  onClick: (tvshow: MediaItem) => void;
}

export function TVShowListItem({ tvshow, onClick }: TVShowListItemProps) {
  const onItemClick = () => {
    onClick(tvshow);
  };

  const displayTitle = tvshow.name || tvshow.title || "";

  return (
    <div
      className={`${s.container} hover:scale-105 hover:z-10 transition-transform duration-300 ease-in-out`}
      onClick={onItemClick}
    >
      <img
        src={SMALL_IMG_COVER_BASE_URL + (tvshow.backdrop_path ?? "")}
        alt={displayTitle}
        className={s.img}
      />
      <div className={s.title}>{displayTitle}</div>
    </div>
  );
}
