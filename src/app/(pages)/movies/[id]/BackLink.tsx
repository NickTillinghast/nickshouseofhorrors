"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "../page.module.css";

// Whether the visitor got here from another page of this site. Only the browser knows,
// so the server (and the first paint) assume not
const noChanges = () => () => {};
const cameFromThisSite = () =>
  document.referrer.startsWith(window.location.origin) && window.history.length > 1;
const onServer = () => false;

// Above a movie's own page. Opened straight from Google or a shared link, it goes to the
// movie list. Arrived from somewhere on this site, it says "Back" and returns you there
export default function BackLink() {
  const router = useRouter();
  const cameFromHere = useSyncExternalStore(noChanges, cameFromThisSite, onServer);

  return (
    <Link
      href="/movies"
      className={styles.backLink}
      onClick={(e) => {
        if (!cameFromHere) return;
        e.preventDefault();
        router.back();
      }}
    >
      ← {cameFromHere ? "Back" : "All horror movies"}
    </Link>
  );
}
