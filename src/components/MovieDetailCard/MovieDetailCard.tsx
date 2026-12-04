import Image from "next/image";
import type { MovieResponse } from "moviedb-promise";
import MovieModal, { MovieModalTrigger } from "./MovieModal";
import FavoriteButton from "./FavoriteButton";
import CommentBubble from "@components/Comments/CommentBubble";
import CommentSection from "@components/Comments/CommentSection";
import { movieThread } from "@lib/comments";
import WhereToWatch from "./WhereToWatch";
import type { WatchState } from "@hooks/useWatchSources";
import styles from "./MovieDetailCard.module.css";
import modalStyles from "./MovieModal.module.css";
import watchStyles from "./WhereToWatch.module.css";

const POSTER_BASE_URL = "https://image.tmdb.org/t/p/w500";
const OVERVIEW_MAX_LENGTH = 200;
// Phones show the grid cards compact, so the description is cut shorter there
const OVERVIEW_PHONE_LENGTH = 100;

// Cut at the last full word before maxLength and add an ellipsis
function truncate(text: string, maxLength: number) {
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:!?-]+$/, "") + "…";
}

type MovieDetailCardProps = {
  movie: MovieResponse;
  // Show the whole description (used inside the modal)
  full?: boolean;
  // Where-to-watch state from the modal, so it can load before the modal opens
  whereToWatch?: WatchState;
  // A red border and a label to stand out, e.g. top rated movies in the grid
  featured?: boolean;
  // The featured label, "Top rated" unless told otherwise (Nick's pick on the home page)
  badge?: string;
  // Show the comments under the card. Only the movie's own page does this,
  // in the modal the comment bubble switches to the comments view instead
  showComments?: boolean;
  commentsId?: string;
  // h1 on the movie's own page (its main heading for Google), h2 in grids and the popup
  headingLevel?: "h1" | "h2";
  // The movie's own page: a big "Where to watch <title>" button right under the rating,
  // since that's what people come from Google for. Elsewhere it's the small button at the end
  watchFirst?: boolean;
};

export default function MovieDetailCard({
  movie,
  full = false,
  whereToWatch,
  featured = false,
  badge = "Top rated",
  showComments = false,
  commentsId,
  headingLevel: Heading = "h2",
  watchFirst = false,
}: MovieDetailCardProps) {
  const year = movie.release_date?.slice(0, 4);
  const overview = movie.overview ?? "";
  const isTruncated = !full && overview.length > OVERVIEW_MAX_LENGTH;
  const isTruncatedOnPhones = !full && overview.length > OVERVIEW_PHONE_LENGTH;
  // A real link for search engines and new tabs, a plain click still opens the modal
  const movieHref = movie.id !== undefined ? `/movies/${movie.id}` : undefined;

  const poster = movie.poster_path && (
    <Image
      className={styles.poster}
      src={`${POSTER_BASE_URL}${movie.poster_path}`}
      // Straight from TMDB at the size above, not through our image resizer on Lambda
      unoptimized
      alt={`${movie.title} poster`}
      width={300}
      height={450}
    />
  );

  const card = (
    <article
      className={`${styles.card} ${full ? styles.cardFull : ""} ${featured ? styles.featured : ""}`}
    >
      {featured && <span className={styles.badge}>{badge}</span>}
      {full
        ? poster
        : poster && (
            <MovieModalTrigger
              className={styles.posterButton}
              href={movieHref}
              aria-label={`Open details for ${movie.title}`}
            >
              {poster}
            </MovieModalTrigger>
          )}
      <div className={styles.info}>
        <div className={`${styles.titleContainer} ${full ? styles.titleContainerFull : ""}`}>
          {/* First, so it floats in the top right and the title wraps around it */}
          <div className={styles.cardActions}>
            {movie.id !== undefined && (
              <CommentBubble
                thread={movieThread(movie.id)}
                title={movie.title}
                scrollTo={showComments ? commentsId : undefined}
              />
            )}
            <FavoriteButton movie={movie} />
          </div>
          <Heading className={styles.title}>
            {full ? (
              movie.title
            ) : (
              <MovieModalTrigger className={styles.titleButton} href={movieHref}>
                {movie.title}
              </MovieModalTrigger>
            )}{" "}
            {year && <span className={styles.year}>({year})</span>}
          </Heading>
        </div>
        {movie.tagline && <p className={styles.tagline}>{movie.tagline}</p>}

        <ul className={styles.meta}>
          {movie.vote_average !== undefined && <li>★ {movie.vote_average.toFixed(1)}</li>}
          {movie.runtime ? <li>{movie.runtime} min</li> : null}
        </ul>

        {watchFirst && whereToWatch && (
          <WhereToWatch {...whereToWatch} prominent label={`Where to watch ${movie.title}`} />
        )}

        {movie.genres && (
          <ul className={styles.genres}>
            {movie.genres.map((genre) => (
              <li key={genre.id}>{genre.name}</li>
            ))}
          </ul>
        )}

        {overview && (
          <p className={styles.overview}>
            {full ? (
              overview
            ) : (
              // Two cuts of the description, CSS shows the short one on phones
              <>
                <span className={styles.overviewLong}>
                  {truncate(overview, OVERVIEW_MAX_LENGTH)}
                </span>
                <span className={styles.overviewShort}>
                  {truncate(overview, OVERVIEW_PHONE_LENGTH)}
                </span>
              </>
            )}
            {isTruncatedOnPhones && (
              <MovieModalTrigger
                className={`${modalStyles.more} ${isTruncated ? "" : styles.morePhoneOnly}`}
              >
                More
              </MovieModalTrigger>
            )}
          </p>
        )}

        {/* The grid only gets a button, the list of services lives in the modal */}
        {!watchFirst && (
          <div className={styles.watch}>
            {full ? (
              whereToWatch && <WhereToWatch {...whereToWatch} />
            ) : (
              <MovieModalTrigger className={watchStyles.button} whereToWatch>
                How to watch
              </MovieModalTrigger>
            )}
          </div>
        )}

        {showComments && movie.id !== undefined && (
          <CommentSection thread={movieThread(movie.id)} id={commentsId} />
        )}
      </div>
    </article>
  );

  return full ? card : <MovieModal movie={movie}>{card}</MovieModal>;
}
