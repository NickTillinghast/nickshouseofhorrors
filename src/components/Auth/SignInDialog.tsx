"use client";

import type { Ref } from "react";
import SignInForm from "./SignInForm";
import { SIGN_IN_PITCH, SIGN_IN_TITLE } from "./signInCopy";
import modalStyles from "@components/MovieDetailCard/MovieModal.module.css";
import styles from "./SignInDialog.module.css";

type SignInDialogProps = {
  ref: Ref<HTMLDialogElement>;
  next: string;
};

// Shown when someone signed out tries to heart a movie, vote in a battle or comment
export default function SignInDialog({ ref, next }: SignInDialogProps) {
  function close(dialog: HTMLDialogElement | null) {
    dialog?.close();
  }

  return (
    <dialog
      ref={ref}
      className={`${modalStyles.dialog} ${styles.dialog}`}
      // Clicking the dark backdrop closes it
      onClick={(e) => e.target === e.currentTarget && close(e.currentTarget)}
    >
      <button
        type="button"
        className={modalStyles.close}
        onClick={(e) => close(e.currentTarget.closest("dialog"))}
        aria-label="Close"
      >
        ✕
      </button>

      <div className={styles.content}>
        <h2 className={styles.title}>{SIGN_IN_TITLE}</h2>
        <p className={styles.text}>{SIGN_IN_PITCH}</p>
        <SignInForm next={next} />
      </div>
    </dialog>
  );
}
