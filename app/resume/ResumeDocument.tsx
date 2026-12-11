"use client";

import { Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { resume } from "../data/profile";
import styles from "./resume.module.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

const FIT = 100;
const MIN_ZOOM = 50;
const MAX_ZOOM = 250;
const ZOOM_STEP = 25;

export default function ResumeDocument() {
  const viewport = useRef<HTMLDivElement>(null);
  const [fitWidth, setFitWidth] = useState(0);
  const [zoom, setZoom] = useState(FIT);
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;

    const measure = () => setFitWidth(element.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();

    return () => observer.disconnect();
  }, []);

  function labelPdfLinks() {
    viewport.current?.querySelectorAll<HTMLAnchorElement>(".annotationLayer a[href]:not([aria-label])")
      .forEach((link) => link.setAttribute("aria-label", link.href.replace(/^mailto:/, "")));
  }

  return (
    <section className={styles.viewer} aria-label={`${resume.role} resume preview`}>
      <div className={styles.toolbar} role="group" aria-label="PDF zoom controls">
        <button type="button" className="button" aria-label="Zoom out" disabled={!pageCount || zoom === MIN_ZOOM} onClick={() => setZoom((current) => current - ZOOM_STEP)}>
          <Minus size={16} aria-hidden="true" />
        </button>
        <button type="button" className="button" title="Fit width" aria-label={`${zoom}% zoom, reset to fit width`} aria-live="polite" disabled={!pageCount} onClick={() => setZoom(FIT)}>
          {zoom}%
        </button>
        <button type="button" className="button" aria-label="Zoom in" disabled={!pageCount || zoom === MAX_ZOOM} onClick={() => setZoom((current) => current + ZOOM_STEP)}>
          <Plus size={16} aria-hidden="true" />
        </button>
      </div>
      <div ref={viewport} className={styles.viewport} role="region" aria-label="Resume document" tabIndex={0}>
        <Document
          className={styles.pages}
          file={resume.href}
          onLoadSuccess={({ numPages }) => setPageCount(numPages)}
          externalLinkTarget="_blank"
          loading={<p className={styles.status} role="status">Loading resume…</p>}
          error={<p className={styles.status}>Preview unavailable. Use Open PDF to view the resume.</p>}
        >
          {fitWidth > 0 && Array.from({ length: pageCount }, (_, index) => (
            <Page
              key={index + 1}
              pageNumber={index + 1}
              width={Math.floor(fitWidth * zoom / FIT)}
              onRenderAnnotationLayerSuccess={labelPdfLinks}
            />
          ))}
        </Document>
      </div>
    </section>
  );
}
