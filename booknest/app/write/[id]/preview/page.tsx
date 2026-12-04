// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useSearchParams } from "next/navigation";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   BookOpen,
//   Download,
//   FileText,
//   Loader2,
// } from "lucide-react";

// type Chapter = {
//   id: string;
//   title: string;
//   content: string;
//   order: number;
// };

// type Book = {
//   id: string;
//   title: string;
//   authorName?: string;
//   description?: string;
//   coverUrl?: string;
//   chapters?: Chapter[];
// };

// export default function BookPreviewPage() {
//   const params = useParams();
//   const searchParams = useSearchParams();

//   const id = String(params.id);
//   const format = searchParams.get("format") || "pdf";

//   const [book, setBook] = useState<Book | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     async function loadBook() {
//       try {
//         const response = await fetch(
//           `/api/write/books/${encodeURIComponent(id)}`,
//           { cache: "no-store" }
//         );

//         const data = await response.json();

//         if (!response.ok || !data.success) {
//           throw new Error(data.message || "Unable to load book");
//         }

//         setBook({
//           ...data.book,
//           chapters: [...(data.book.chapters || [])].sort(
//             (a, b) => a.order - b.order
//           ),
//         });
//       } catch (err) {
//         setError(
//           err instanceof Error ? err.message : "Unable to load book"
//         );
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadBook();
//   }, [id]);

//   const downloadFile = () => {
//     window.open(
//       `/api/write/books/${encodeURIComponent(id)}/export/${format}`,
//       "_blank"
//     );
//   };

//   if (loading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center">
//         <Loader2 className="animate-spin" size={30} />
//         Loading book...
//       </div>
//     );
//   }

//   if (error || !book) {
//     return (
//       <div className="p-10 text-center">
//         {error || "Book not found"}
//       </div>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-[var(--background)] p-4 sm:p-8">

//       <div className="mx-auto max-w-5xl">

//         <header className="mb-8 flex flex-wrap items-center justify-between gap-4">

//           <Link
//             href="/write"
//             className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2"
//           >
//             <ArrowLeft size={17} />
//             My Books
//           </Link>

//           <div className="flex flex-wrap gap-2">

//             <Link
//               href={`?format=pdf`}
//               className="rounded-xl border px-4 py-2 text-sm"
//             >
//               PDF
//             </Link>

//             <Link
//               href={`?format=epub`}
//               className="rounded-xl border px-4 py-2 text-sm"
//             >
//               EPUB
//             </Link>

//             <button
//               onClick={downloadFile}
//               className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"
//             >
//               <Download size={17} />
//               Download {format.toUpperCase()}
//             </button>

//           </div>
//         </header>

//         <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-12">

//           <div className="text-center">

//             {book.coverUrl && (
//               <img
//                 src={book.coverUrl}
//                 alt="Book cover"
//                 className="mx-auto mb-8 h-64 w-44 rounded-lg object-cover shadow-xl"
//               />
//             )}

//             <h1 className="text-3xl font-bold sm:text-4xl">
//               {book.title}
//             </h1>

//             <p className="mt-3 text-[var(--muted-foreground)]">
//               By {book.authorName || "Unknown Author"}
//             </p>

//             <p className="mx-auto mt-6 max-w-2xl leading-7">
//               {book.description}
//             </p>

//           </div>

//           <div className="my-12 border-t border-[var(--border)]" />

//           <h2 className="mb-8 text-center text-2xl font-bold">
//             Table of Contents
//           </h2>

//           <div className="mx-auto max-w-xl space-y-3">

//             {book.chapters?.map((chapter, index) => (
//               <div
//                 key={chapter.id}
//                 className="flex justify-between border-b border-[var(--border)] pb-3"
//               >
//                 <span>
//                   Chapter {index + 1}: {chapter.title}
//                 </span>
//               </div>
//             ))}

//           </div>

//           {book.chapters?.map((chapter, index) => (
//             <article
//               key={chapter.id}
//               className="mx-auto mt-16 max-w-3xl"
//             >
//               <h2 className="mb-8 text-center text-2xl font-bold">
//                 Chapter {index + 1}
//                 <br />
//                 {chapter.title}
//               </h2>

//               <div
//                 className="prose prose-lg max-w-none dark:prose-invert"
//                 dangerouslySetInnerHTML={{
//                   __html: chapter.content || "",
//                 }}
//               />
//             </article>
//           ))}

//         </section>

//       </div>
//     </main>
//   );
// }





// "use client";

// import { useParams } from "next/navigation";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   Download,
//   Loader2,
// } from "lucide-react";
// import { useState } from "react";

// export default function BookPreviewPage() {
//   const params = useParams();

//   const id = String(params.id);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);

// //   const pdfUrl =
// //     `/api/write/books/${encodeURIComponent(id)}/export/pdf`;

// const pdfUrl = "/dummy.pdf.pdf";

//   return (
//     <main className="min-h-screen bg-slate-100 dark:bg-slate-950">

//       {/* HEADER */}

//       <header className="sticky top-0 z-40 flex items-center justify-between border-b bg-white p-4 dark:border-slate-800 dark:bg-slate-900">

//         <Link
//           href="/write"
//           className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm"
//         >
//           <ArrowLeft size={17} />
//           Back
//         </Link>

//         <h1 className="font-semibold">
//           Book PDF Preview
//         </h1>

//         <a
//           href={pdfUrl}
//           download
//           className="flex items-center gap-2 rounded-lg bg-[#203B30] px-4 py-2 text-sm font-semibold text-white"
//         >
//           <Download size={17} />
//           Download PDF
//         </a>

//       </header>

//       {/* ACTUAL PDF */}

//       <section className="mx-auto max-w-7xl p-3 sm:p-6">

//         {loading && !error && (
//           <div className="flex items-center justify-center gap-3 py-10">
//             <Loader2 className="animate-spin" />
//             Loading actual PDF...
//           </div>
//         )}

//         {error && (
//           <div className="py-10 text-center text-red-500">
//             Unable to load PDF. Please check your export API.
//           </div>
//         )}

//         {/* <iframe
//           src={pdfUrl}
//           title="Complete Book PDF"
//           className="h-[85vh] w-full rounded-xl border bg-white shadow-lg"
//           onLoad={() => setLoading(false)}
//           onError={() => {
//             setLoading(false);
//             setError(true);
//           }}
//         /> */}

//         <iframe
//   src={`${pdfUrl}#toolbar=1&navpanes=0`}
//   title="PDF Preview"
//   className="h-[85vh] w-full rounded-xl border bg-white"
//   style={{ display: "block" }}
// />

//       </section>

//     </main>
//   );
// }






"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import {
  Download,
  Loader2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// PDF WORKER
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function BookPreviewPage() {
  const params = useParams();
  const id = String(params.id);

  const pdfUrl = `/api/write/books/${encodeURIComponent(id)}/export/pdf`;

  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [pageWidth, setPageWidth] = useState(750);

  // Responsive PDF page width
  useEffect(() => {
    const updateWidth = () => {
      const sidebarWidth = sidebarOpen ? 190 : 0;
      const available = window.innerWidth - sidebarWidth - 50;

      setPageWidth(Math.max(280, Math.min(850, available)));
    };

    updateWidth();

    window.addEventListener("resize", updateWidth);

    return () => {
      window.removeEventListener("resize", updateWidth);
    };
  }, [sidebarOpen]);

  const onDocumentLoadSuccess = ({
    numPages,
  }: {
    numPages: number;
  }) => {
    setNumPages(numPages);
    setPageNumber(1);
    setLoading(false);
    setError("");
  };

  const onDocumentLoadError = (err: Error) => {
    setLoading(false);
    setError(err.message || "Unable to load PDF.");
  };

  const downloadPdf = () => {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = `book-${id}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const previousPage = () => {
    setPageNumber((previous) => Math.max(1, previous - 1));
  };

  const nextPage = () => {
    setPageNumber((previous) =>
      Math.min(numPages, previous + 1)
    );
  };

  return (
    <main className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-[#525659]">

      {/* TOP TOOLBAR */}

      <header className="z-20 flex h-14 shrink-0 items-center justify-between bg-[#323639] px-3 text-white">

        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-lg p-2 hover:bg-white/10"
            title="Toggle page thumbnails"
          >
            <span className="text-lg">☰</span>
          </button>

          <span className="text-sm font-semibold">
            Book PDF Reader
          </span>

        </div>

        {/* PAGE NAVIGATION */}

        <div className="flex items-center gap-2 text-sm">

          <button
            onClick={previousPage}
            disabled={pageNumber <= 1}
            className="rounded p-2 hover:bg-white/10 disabled:opacity-30"
          >
            <ChevronLeft size={18} />
          </button>

          <span className="min-w-20 text-center">
            {pageNumber} / {numPages || "..."}
          </span>

          <button
            onClick={nextPage}
            disabled={pageNumber >= numPages}
            className="rounded p-2 hover:bg-white/10 disabled:opacity-30"
          >
            <ChevronRight size={18} />
          </button>

        </div>

        <button
          onClick={downloadPdf}
          disabled={loading || Boolean(error)}
          className="flex items-center gap-2 rounded-lg bg-[#557363] px-3 py-2 text-xs font-semibold hover:bg-[#668875] disabled:opacity-40 sm:text-sm"
        >
          <Download size={16} />
          <span className="hidden sm:inline">Download</span>
        </button>

      </header>

      {/* PDF CONTENT */}

      <div className="flex min-h-0 flex-1">

        {/* LEFT SIDEBAR - ALL PAGE THUMBNAILS */}

        {sidebarOpen && (
          <aside className="w-36 shrink-0 overflow-y-auto border-r border-black/20 bg-[#323639] p-3 sm:w-52">

            <div className="mb-4 flex items-center justify-between text-xs font-semibold text-white">
              <span>Pages ({numPages})</span>

              <button
                onClick={() => setSidebarOpen(false)}
                className="rounded p-1 hover:bg-white/10"
              >
                <X size={15} />
              </button>
            </div>

            {!loading && !error && (
              <Document
                file={pdfUrl}
                loading={null}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={onDocumentLoadError}
              >

                {Array.from(
                  new Array(numPages),
                  (_, index) => index + 1
                ).map((page) => (

                  <button
                    key={page}
                    type="button"
                    onClick={() => setPageNumber(page)}
                    className={`mb-5 flex w-full flex-col items-center rounded-lg p-2 transition ${
                      pageNumber === page
                        ? "bg-[#557363] ring-2 ring-white"
                        : "hover:bg-white/10"
                    }`}
                  >

                    <Page
                      pageNumber={page}
                      width={110}
                      renderTextLayer={false}
                      renderAnnotationLayer={false}
                      loading={
                        <div className="h-36 w-28 animate-pulse rounded bg-white/10" />
                      }
                    />

                    <span className="mt-2 text-xs font-medium text-white">
                      Page {page}
                    </span>

                  </button>

                ))}

              </Document>
            )}

          </aside>
        )}

        {/* MAIN PDF PAGE */}

        <section className="relative min-w-0 flex-1 overflow-auto bg-[#525659]">

          {loading && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 text-white">
              <Loader2 size={35} className="animate-spin" />
              <p className="text-sm">
                Loading actual book PDF...
              </p>
            </div>
          )}

          {error && (
            <div className="flex h-full flex-col items-center justify-center gap-3 p-5 text-center text-white">

              <AlertCircle size={40} className="text-red-400" />

              <h2 className="text-lg font-bold">
                PDF Loading Failed
              </h2>

              <p className="max-w-lg text-sm text-white/70">
                {error}
              </p>

              <button
                onClick={() => window.location.reload()}
                className="rounded-lg bg-[#557363] px-5 py-2"
              >
                Try Again
              </button>

            </div>
          )}

          {!error && (
            <div className="flex justify-center px-3 py-6 sm:px-8">

              <Document
                file={pdfUrl}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={onDocumentLoadError}
                loading={null}
              >

                <Page
                  pageNumber={pageNumber}
                  width={pageWidth}
                  renderTextLayer={true}
                  renderAnnotationLayer={true}
                  className="overflow-hidden bg-white shadow-2xl"
                />

              </Document>

            </div>
          )}

        </section>

      </div>

    </main>
  );
}
