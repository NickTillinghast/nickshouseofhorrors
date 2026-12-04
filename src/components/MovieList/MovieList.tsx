import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./MovieList.module.css";

// Only what a row shows, so search results, discover results, full movie details
// and fan lists (which store null for missing values) all fit
type ListMovie = {
  id?: number;
  title?: string;
  poster_path?: string | null;
  release_date?: string | null;
  vote_average?: number | null;
};

type MovieListProps = {
  title: string;
  description?: string;
  movies: ListMovie[];
  // Red edge on the bottom as well as the top
  redBottom?: boolean;
  // Shown in place of the rows while the list has no movies
  emptyText?: string;
  // A button or link under the empty text, e.g. "Create your Top 10" in an open promoted spot
  emptyAction?: ReactNode;
  // Makes the title a link, e.g. to a fan list's own page
  titleHref?: string;
  // A small label above the title, e.g. "Promoted"
  badge?: string;
};

// A ranked list in a fixed-height box that scrolls, e.g. a top 50
export default function MovieList({
  title,
  description,
  movies,
  redBottom = false,
  emptyText = "No movies yet.",
  emptyAction,
  titleHref,
  badge,
}: MovieListProps) {
  return (
    <section
      className={`${styles.listBox} ${redBottom ? styles.redBottom : ""}`}
      aria-label={title}
    >
      <header className={styles.header}>
        {badge && <span className={styles.badge}>{badge}</span>}
        <h2 className={styles.title}>
          {titleHref ? (
            <Link href={titleHref} className={styles.titleLink}>
              {title}
            </Link>
          ) : (
            title
          )}
        </h2>
        {description && <p className={styles.description}>{description}</p>}
      </header>

      {movies.length === 0 && (
        <div className={styles.empty}>
          <p>{emptyText}</p>
          {emptyAction}
        </div>
      )}

      {/* tabIndex lets keyboard users scroll the box with the arrow keys */}
      <ol className={styles.scroller} tabIndex={0} hidden={movies.length === 0}>
        {movies.map((movie, i) => (
          <li key={movie.id}>
            <Link href={`/movies/${movie.id}`} className={styles.row}>
              <span className={styles.rank}>{i + 1}</span>
              {movie.poster_path ? (
                <Image
                  className={styles.thumb}
                  src={`https://image.tmdb.org/t/p/w92${movie.poster_path}`}
                  // Straight from TMDB at the size above, not through our image resizer on Lambda
                  unoptimized
                  alt=""
                  width={40}
                  height={60}
                />
              ) : (
                <span className={styles.thumb} />
              )}
              <span className={styles.info}>
                <span className={styles.movieTitle}>{movie.title}</span>
                <span className={styles.meta}>
                  {movie.release_date?.slice(0, 4)}
                  {movie.vote_average ? ` · ★ ${movie.vote_average.toFixed(1)}` : ""}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
