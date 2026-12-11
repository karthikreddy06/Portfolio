import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ResumeDownload from "../components/ResumeDownload";
import ThemeToggle from "../components/ThemeToggle";
import { resume } from "../data/profile";
import ResumeViewer from "./ResumeViewer";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "Resume",
  description: "Download Mukkamalla Karthik Reddy’s Software Development Engineer resume.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <>
      <header className={`nav ${styles.header}`}>
        <nav aria-label="Resume navigation" className={styles.navigation}>
          <Link href="/" className="back-link">
            <ArrowLeft size={17} aria-hidden="true" /> Back to Portfolio
          </Link>
          <div className={styles.actions}>
            <ThemeToggle />
            <ResumeDownload />
          </div>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1} className={`wrap ${styles.main}`}>
        <div className={styles.heading}>
          <h1>Resume</h1>
          <a href={resume.href} target="_blank" rel="noopener" className="back-link">
            Open PDF <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <ResumeViewer />
      </main>
    </>
  );
}
