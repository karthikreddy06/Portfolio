import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import ResumeDownload from "../components/ResumeDownload";

export const metadata: Metadata = {
  title: "Resume",
  description: "Download Mukkamalla Karthik Reddy’s Software Development Engineer resume.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="wrap standalone">
        <h1>Resume</h1>
        <ResumeDownload />
      </main>
    </>
  );
}
