'use client';

import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

interface PDFViewerProps {
  file: File;
}

export function PDFViewer({ file }: PDFViewerProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState(1);

  return (
    <div>
      <Document file={file} onLoadSuccess={({ numPages }) => setNumPages(numPages)}>
        <Page pageNumber={pageNumber} />
      </Document>
      {numPages > 1 && (
        <div className="flex justify-between mt-2">
          <button disabled={pageNumber === 1} onClick={() => setPageNumber((p) => p - 1)}>
            Prev
          </button>
          <span>
            Page {pageNumber} / {numPages}
          </span>
          <button disabled={pageNumber === numPages} onClick={() => setPageNumber((p) => p + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}
