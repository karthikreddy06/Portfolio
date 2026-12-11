import { Download } from "lucide-react";
import { resume } from "../data/profile";

export default function ResumeDownload() {
  return (
    <a className="resume-role" href={resume.href} download={resume.filename}>
      <span><strong>{resume.role}</strong><small>Download PDF</small></span>
      <Download size={19} aria-hidden="true" />
    </a>
  );
}
