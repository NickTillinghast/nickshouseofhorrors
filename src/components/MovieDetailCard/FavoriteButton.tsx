"use client";

import Image from "next/image";
import { useFavorites } from "@components/Favorites/FavoritesProvider";
import { toFavoriteMovie, type FavoriteSource } from "@lib/favorites";
import { MY_MOVIES_LABEL } from "@lib/navigation";
import styles from "./FavoriteButton.module.css";

type FavoriteButtonProps = {
  movie: FavoriteSource;
};

export default function FavoriteButton({ movie }: FavoriteButtonProps) {
  const { isFavorite, toggle } = useFavorites();
  const saved = isFavorite(movie.id);

  function onClick() {
    const favorite = toFavoriteMovie(movie);
    if (favorite) toggle(favorite);
  }

  return (
    <button
      type="button"
      className={`${styles.favHeart} ${saved ? styles.saved : ""}`}
      onClick={onClick}
      aria-pressed={saved}
      aria-label={
        saved
          ? `Remove ${movie.title} from ${MY_MOVIES_LABEL}`
          : `Add ${movie.title} to ${MY_MOVIES_LABEL}`
      }
    >
      <Image src="/assets/anatomical-heart-svgrepo-com.svg" alt="" width={30} height={30} />
      {/* Says what the heart does, on hover or keyboard focus (the button's label says it too) */}
      <span className={styles.tip} aria-hidden="true">
        {saved ? `In ${MY_MOVIES_LABEL}` : `Add to ${MY_MOVIES_LABEL}`}
      </span>
    </button>
  );
}
