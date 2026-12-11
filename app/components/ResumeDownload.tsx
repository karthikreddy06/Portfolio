import { Download } from "lucide-react";
import { resume } from "../data/profile";

export default function ResumeDownload() {
  return (
    <a className="button button-primary" href={resume.href} download={resume.filename}>
      <Download size={16} aria-hidden="true" /> Download Resume
    </a>
  );
}
