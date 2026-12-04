"use client";

import type { MovieResponse } from "moviedb-promise";
import MovieDetailCard from "@components/MovieDetailCard/MovieDetailCard";
import useWatchSources from "@hooks/useWatchSources";

// Client wrapper so the page can look up where to watch, as a big button under the rating.
// Still a click, not on page load: every lookup spends Watchmode credits, Google's visits too
export default function MovieDetails({ movie }: { movie: MovieResponse }) {
  const whereToWatch = useWatchSources(movie.id);

  return (
    <MovieDetailCard
      movie={movie}
      full
      headingLevel="h1"
      whereToWatch={whereToWatch}
      watchFirst
      showComments
      commentsId={`comments-${movie.id}`}
    />
  );
}
