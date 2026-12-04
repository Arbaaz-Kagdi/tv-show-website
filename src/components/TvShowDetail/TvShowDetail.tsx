import s from "./style.module.css";
import { StarRating } from "../StarRating/StarRating";
import { WatchProviders } from "../WatchProviders/WatchProviders";
import trailerIcon from "../../assets/images/trailer-icon.png";
import backgroundVideoIcon from "../../assets/images/background-video-icon.png";
import { Tooltip } from "../Tooltip/Tooltip";
import type { MediaItem, WatchProvidersMap } from "../../types/media";

interface TvShowDetailProps {
  tvShow: MediaItem;
  onWatchTrailer: () => void;
  watchProviders: WatchProvidersMap | null;
  backgroundVideoEnabled: boolean;
  onBackgroundVideoToggle: (enabled: boolean) => void;
  showNoTrailerTooltip: boolean;
  showNoVideoTooltip: boolean;
}

export function TvShowDetail({
  tvShow,
  onWatchTrailer,
  watchProviders,
  backgroundVideoEnabled,
  onBackgroundVideoToggle,
  showNoTrailerTooltip,
  showNoVideoTooltip,
}: TvShowDetailProps) {
  const rating = tvShow.vote_average / 2;
  const isAppleDevice = /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent);
  const displayTitle = tvShow.name || tvShow.title;

  return (
    <div>
      <div className={s.title}>{displayTitle}</div>
      <div className={s.rating_container}>
        <StarRating rating={rating}></StarRating>
      </div>
      <div className={s.overview}>{tvShow.overview}</div>
      <div className={s.button_container}>
        <Tooltip message="No trailer available" show={showNoTrailerTooltip}>
          <button className={s.watch_trailer_btn} onClick={onWatchTrailer}>
            <img src={trailerIcon} alt="Trailer" className={s.button_icon} />
          </button>
        </Tooltip>
        <WatchProviders
          providers={watchProviders}
          title={displayTitle}
        ></WatchProviders>
        {!isAppleDevice && (
          <Tooltip
            message="No background video available"
            show={showNoVideoTooltip}
          >
            <label className={s.background_video_toggle}>
              <input
                type="checkbox"
                checked={backgroundVideoEnabled}
                onChange={(e) => onBackgroundVideoToggle(e.target.checked)}
              />
              <img
                src={backgroundVideoIcon}
                alt="Background Video"
                className={s.toggle_icon}
              />
            </label>
          </Tooltip>
        )}
      </div>
    </div>
  );
}
