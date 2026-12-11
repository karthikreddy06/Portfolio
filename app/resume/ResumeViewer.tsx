"use client";

import dynamic from "next/dynamic";
import styles from "./resume.module.css";

function PreviewUnavailable() {
  return <p className={styles.status}>Preview unavailable. Use Open PDF to view the resume.</p>;
}

const ResumeViewer = dynamic(
  () => import("./ResumeDocument").catch(() => PreviewUnavailable),
  {
    ssr: false,
    loading: () => <p className={styles.status} role="status">Loading resume…</p>,
  },
);

export default ResumeViewer;
