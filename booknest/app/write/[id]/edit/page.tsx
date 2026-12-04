


// "use client";

// import { useCallback, useEffect, useMemo, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import RichTextEditor from "@/app/components/write/RichTextEditor";

// type Chapter = {
//   id: string;
//   title: string;
//   content: string;
//   order: number;
//   updatedAt?: string;
// };

// type Book = {
//   id: string;
//   title: string;
//   description?: string;
//   chapters?: Chapter[];
// };

// function getPlainText(html = "") {
//   return html
//     .replace(/<br\s*\/?>/gi, " ")
//     .replace(/<\/(p|div|h1|h2|h3|li|blockquote)>/gi, " ")
//     .replace(/<[^>]*>/g, " ")
//     .replace(/&nbsp;/gi, " ")
//     .replace(/&amp;/gi, "&")
//     .replace(/&lt;/gi, "<")
//     .replace(/&gt;/gi, ">")
//     .replace(/&quot;/gi, '"')
//     .replace(/&#39;/gi, "'")
//     .replace(/\s+/g, " ")
//     .trim();
// }

// function countWords(html = "") {
//   const text = getPlainText(html);
//   return text ? text.split(/\s+/).length : 0;
// }

// export default function BookEditorPage() {
//   const params = useParams();
//   const router = useRouter();

//   const bookId = String(params.id);

//   const [book, setBook] = useState<Book | null>(null);
//   const [chapters, setChapters] = useState<Chapter[]>([]);
//   const [activeChapterId, setActiveChapterId] = useState<string | null>(
//     null
//   );

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [saved, setSaved] = useState(false);
//   const [error, setError] = useState("");
//   // const [editorFocused, setEditorFocused] = useState(false);

//   const activeChapter = useMemo(
//     () =>
//       chapters.find(
//         (chapter) => chapter.id === activeChapterId
//       ) ?? null,
//     [chapters, activeChapterId]
//   );

//   // Load book
//   useEffect(() => {
//     let cancelled = false;

//     async function loadBook() {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await fetch(
//           `/api/write/books/${bookId}`,
//           {
//             method: "GET",
//             credentials: "same-origin",
//           }
//         );

//         const data = await response.json();

//         if (!response.ok || !data.success) {
//           throw new Error(
//             data.message || "Unable to load book."
//           );
//         }

//         const loadedBook: Book = data.book;

//         if (cancelled) return;

//         const loadedChapters = (
//           loadedBook.chapters
//         )
//           ? loadedBook.chapters
//           : [];

//         setBook(loadedBook);
//         setChapters(loadedChapters);

//         if (loadedChapters.length > 0) {
//           setActiveChapterId(loadedChapters[0].id);
//         } else {
//           setActiveChapterId(null);
//         }
//       } catch (err) {
//         if (!cancelled) {
//           setError(
//             err instanceof Error
//               ? err.message
//               : "Something went wrong."
//           );
//         }
//       } finally {
//         if (!cancelled) {
//           setLoading(false);
//         }
//       }
//     }

//     loadBook();

//     return () => {
//       cancelled = true;
//     };
//   }, [bookId]);

//   // Update active chapter
//   const updateActiveChapter = useCallback(
//     (updates: Partial<Chapter>) => {
//       if (!activeChapterId) return;

//       setChapters((current) =>
//         current.map((chapter) =>
//           chapter.id === activeChapterId
//             ? {
//                 ...chapter,
//                 ...updates,
//                 updatedAt: new Date().toISOString(),
//               }
//             : chapter
//         )
//       );

//       setSaved(false);
//     },
//     [activeChapterId]
//   );

//   // Update book description
// //   function updateDescription(value: string) {
// //     setBook((current) =>
// //       current
// //         ? {
// //             ...current,
// //             description: value,
// //           }
// //         : current
// //     );

// //     setSaved(false);
// //   }

// const updateDescription = (value: string) => {
//   setBook((prev) =>
//     prev
//       ? {
//           ...prev,
//           description: value,
//         }
//       : prev
//   );

//   setSaved(false);
// };

//   // Update book title
//   function updateBookTitle(value: string) {
//     setBook((current) =>
//       current
//         ? {
//             ...current,
//             title: value,
//           }
//         : current
//     );

//     setSaved(false);
//   }

//   // Add chapter
//   function addChapter() {
//     const chapterNumber = chapters.length + 1;

//     const newChapter: Chapter = {
//       id: crypto.randomUUID(),
//       title: `Chapter ${chapterNumber}`,
//       content: "",
//       order: chapterNumber,
//       updatedAt: new Date().toISOString(),
//     };

//     setChapters((current) => [...current, newChapter]);
//     setActiveChapterId(newChapter.id);
//     setSaved(false);
//   }

//   // Rename chapter
//   function renameChapter(chapter: Chapter) {
//     const newTitle = window.prompt(
//       "Enter chapter title",
//       chapter.title
//     );

//     if (!newTitle?.trim()) return;

//     setChapters((current) =>
//       current.map((item) =>
//         item.id === chapter.id
//           ? {
//               ...item,
//               title: newTitle.trim(),
//               updatedAt: new Date().toISOString(),
//             }
//           : item
//       )
//     );

//     setSaved(false);
//   }

//   // Delete chapter
//   function deleteChapter(chapter: Chapter) {
//     const confirmed = window.confirm(
//       `Delete "${chapter.title}"? This cannot be undone.`
//     );

//     if (!confirmed) return;

//     const remaining = chapters.filter(
//       (item) => item.id !== chapter.id
//     );

//     const normalized = remaining.map((item, index) => ({
//       ...item,
//       order: index + 1,
//     }));

//     setChapters(normalized);

//     if (activeChapterId === chapter.id) {
//       setActiveChapterId(
//         normalized[0]?.id ?? null
//       );
//     }

//     setSaved(false);
//   }

//   // Save book and chapters
//   async function saveBook() {
//     if (!book) return;

//     try {
//       setSaving(true);
//       setError("");

//       const normalizedChapters = chapters.map(
//         (chapter, index) => ({
//           ...chapter,
//           order: index + 1,
//           updatedAt:
//             chapter.updatedAt ||
//             new Date().toISOString(),
//         })
//       );

//       const response = await fetch(
//         `/api/write/books/${bookId}`,
//         {
//           method: "PATCH",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           credentials: "same-origin",
//           body: JSON.stringify({
//             title: book.title,
//             description: book.description || "",
//             chapters: normalizedChapters,
//             chaptersCount: normalizedChapters.length,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok || !data.success) {
//         throw new Error(
//           data.message || "Unable to save book."
//         );
//       }

//       setChapters(normalizedChapters);
//       setSaved(true);
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Save failed."
//       );
//     } finally {
//       setSaving(false);
//     }
//   }

  

//   // Loading state
//   if (loading) {
//     return (
//       <main className="min-h-screen bg-[var(--background)] p-4 text-[var(--foreground)] sm:p-6">
//         <div className="mx-auto max-w-6xl animate-pulse">
//           <div className="mb-6 h-8 w-48 rounded-lg bg-[var(--muted)]" />

//           <div className="h-[70vh] rounded-2xl border border-[var(--border)] bg-[var(--card)]" />
//         </div>
//       </main>
//     );
//   }

//   // Error state
//   if (error && !book) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[var(--background)] p-6 text-[var(--foreground)]">
//         <div className="max-w-md text-center">
//           <h1 className="mb-3 text-xl font-semibold">
//             Unable to open book
//           </h1>

//           <p className="mb-5 text-sm text-[var(--muted-foreground)]">
//             {error}
//           </p>

//           <button
//             onClick={() => router.push("/write")}
//             className="rounded-xl bg-green-600 px-5 py-3 font-medium text-white transition hover:bg-green-700"
//           >
//             Back to My Books
//           </button>
//         </div>
//       </main>
//     );
//   }

// //   return (
// //     <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
// //       {/* Top navigation */}
// //       {/* <header className="fixed inset-x-0 top-19 z-10 h-[65px] border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur"> */}
// //          <header className="fixed inset-x-0 top-0 z-50 h-[65px] border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur">

// //         <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-3 py-3 sm:px-6">
// //           <div className="flex min-w-0 items-center gap-3">
// //             <button
// //               type="button"
// //               onClick={() => router.push("/write")}
// //               className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] text-lg transition hover:bg-[var(--muted)]"
// //               aria-label="Back to books"
// //             >
// //               ←
// //             </button>

// //             <div className="min-w-0">
// //               <input
// //                 value={book?.title || ""}
// //                 onChange={(event) =>
// //                   updateBookTitle(event.target.value)
// //                 }
// //                 className="w-full max-w-[300px] truncate bg-transparent text-sm font-semibold outline-none sm:text-lg"
// //                 placeholder="Untitled book"
// //               />

// //               <p className="text-xs text-[var(--muted-foreground)]">
// //                 {saved
// //                   ? "All changes saved"
// //                   : "Unsaved changes"}
// //               </p>
// //             </div>
// //           </div>
// // {/* 
// //           <div className="flex shrink-0 items-center gap-2">
// //             {saved && (
// //               <span className="hidden text-sm text-green-600 sm:inline">
// //                 Saved
// //               </span>
// //             )}

// //             <button
// //               type="button"
// //               onClick={saveBook}
// //               disabled={saving}
// //               className="rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
// //             >
// //               {saving ? "Saving..." : "Save"}
// //             </button>
// //           </div> */}
// //           <button
// //   type="button"
// //   onClick={saveBook}
// //   disabled={saving}
// //   className="rounded-xl bg-green-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
// // >
// //   {saving ? "Saving..." : saved ? "Saved " : "Save"}
// // </button>
          
// //         </div>

        

        
// //       </header>

// //       {/* Error message */}
// //       {error && (
// //         <div className="mx-auto mt-4 max-w-6xl px-4 sm:px-6">
// //           <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-green-600">
// //             {error}
// //           </div>
// //         </div>
// //       )}

// //       <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)]">
// //         {/* Chapter sidebar */}
// //         <aside className="border-b border-[var(--border)] lg:min-h-[calc(100vh-65px)] lg:border-b-0 lg:border-r">
// //           <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-4">
// //             <div>
// //               <h2 className="font-semibold">
// //                 Chapters
// //               </h2>

// //               <p className="mt-1 text-xs text-[var(--muted-foreground)]">
// //                 {chapters.length} chapters
// //               </p>
// //             </div>

// //             <button
// //               type="button"
// //               onClick={addChapter}
// //               className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm font-medium transition hover:bg-[var(--muted)]"
// //             >
// //               + Add
// //             </button>
// //           </div>

// //           <div className="flex gap-2 overflow-x-auto px-4 pb-4 sm:px-6 lg:flex-col lg:overflow-visible lg:px-3">
// //             {chapters.map((chapter, index) => {
// //               const isActive =
// //                 chapter.id === activeChapterId;

// //               return (
// //                 <div
// //                   key={chapter.id}
// //                   className={`group flex min-w-[210px] items-center gap-2 rounded-xl border p-3 transition lg:min-w-0 ${
// //                     isActive
// //                       ? "border-orange-500/50 bg-orange-500/10"
// //                       : "border-[var(--border)] hover:bg-[var(--muted)]"
// //                   }`}
// //                 >
// //                   <button
// //                     type="button"
// //                     onClick={() =>
// //                       setActiveChapterId(chapter.id)
// //                     }
// //                     className="min-w-0 flex-1 text-left"
// //                   >
// //                     <span className="mb-1 block text-xs text-[var(--muted-foreground)]">
// //                       Chapter {index + 1}
// //                     </span>

// //                     <span className="block truncate text-sm font-medium">
// //                       {chapter.title ||
// //                         "Untitled chapter"}
// //                     </span>
// //                   </button>

// //                   <div className="flex shrink-0 gap-1">
// //                     <button
// //                       type="button"
// //                       onClick={() =>
// //                         renameChapter(chapter)
// //                       }
// //                       className="rounded-lg p-1.5 text-xs text-[var(--muted-foreground)] transition hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
// //                       title="Rename chapter"
// //                       aria-label="Rename chapter"
// //                     >
// //                       ✎
// //                     </button>

// //                     <button
// //                       type="button"
// //                       onClick={() =>
// //                         deleteChapter(chapter)
// //                       }
// //                       className="rounded-lg p-1.5 text-xs text-[var(--muted-foreground)] transition hover:bg-red-500/10 hover:text-red-600"
// //                       title="Delete chapter"
// //                       aria-label="Delete chapter"
// //                     >
// //                       ×
// //                     </button>
// //                   </div>
// //                 </div>
// //               );
// //             })}

// //             {chapters.length === 0 && (
// //               <div className="rounded-xl border border-dashed border-[var(--border)] p-5 text-center">
// //                 <p className="text-sm text-[var(--muted-foreground)]">
// //                   No chapters yet.
// //                 </p>

// //                 <button
// //                   type="button"
// //                   onClick={addChapter}
// //                   className="mt-3 text-sm font-semibold text-green-800 hover:text-green-700"
// //                 >
// //                   Create your first chapter
// //                 </button>
// //               </div>
// //             )}
// //           </div>
// //         </aside>

        

// //         {/* Main editor */}
// //         <section className="min-w-0 px-3 py-6 sm:px-6 lg:px-10 lg:py-10">
// //           <div className="mx-auto max-w-4xl">

// //             {/* Book Description */}
// // <div className="mb-10">
// //   <div className="mb-4">
// //     <h2 className="text-lg font-semibold sm:text-xl">
// //       Book Description
// //     </h2>

// //     <p className="mt-1 text-sm text-[var(--muted-foreground)]">
// //       Introduce your book and tell readers what they can expect.
// //     </p>
// //   </div>

// //   <textarea
// //   value={book?.description || ""}
// //   onChange={(e) => updateDescription(e.target.value)}
// //   placeholder="Write your book description..."
// //   rows={6}
// //   className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 text-sm outline-none focus:ring-2 focus:ring-orange-500"
// // />

// //   <div className="mt-2 text-right text-xs text-[var(--muted-foreground)]">
// //     {countWords(book?.description || "")} words
// //   </div>
// // </div>

// // <div className="mb-10 border-t border-[var(--border)]" />


// //             {/* Book description */}
// //             {/* <div className="mb-10">
// //               <div className="mb-4">
// //                 <h2 className="text-lg font-semibold sm:text-xl">
// //                   Book Description
// //                 </h2>

// //                 <p className="mt-1 text-sm text-[var(--muted-foreground)]">
// //                   Introduce your book and tell readers
// //                   what they can expect.
// //                 </p>
// //               </div>

// //               <RichTextEditor
// //                 key="book-description"
// //                 content={book?.description || ""}
// //                 onChange={updateDescription}
// //               />

// //               <div className="mt-2 text-right text-xs text-[var(--muted-foreground)]">
// //                 {countWords(book?.description || "")} words
// //               </div>
// //             </div>

// //             <div className="mb-10 border-t border-[var(--border)]" /> */}

// //             {/* Chapter editor */}
// //             {activeChapter ? (
// //               <>
// //                 <div className="mb-8">
// //                   <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-green-800">
// //                     Chapter{" "}
// //                     {chapters.findIndex(
// //                       (chapter) =>
// //                         chapter.id === activeChapter.id
// //                     ) + 1}
// //                   </p>

// //                   <input
// //                     value={activeChapter.title}
// //                     onChange={(event) =>
// //                       updateActiveChapter({
// //                         title: event.target.value,
// //                       })
// //                     }
// //                     placeholder="Chapter title"
// //                     maxLength={200}
// //                     className="w-full border-0 bg-transparent text-2xl font-bold tracking-tight outline-none placeholder:text-[var(--muted-foreground)] sm:text-4xl"
// //                   />
// //                 </div>

// //                 <div className="mt-6">
// //                   <RichTextEditor
// //                     key={activeChapter.id}
// //                     content={activeChapter.content || ""}
// //                     onChange={(value) =>
// //                       updateActiveChapter({
// //                         content: value,
// //                       })
// //                     }
// //                   />
// //                 </div>

// //                 {/* Word count */}
// //                 <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted-foreground)]">
// //                   <span>
// //                     {countWords(
// //                       activeChapter.content || ""
// //                     )}{" "}
// //                     words
// //                   </span>

// //                   <span>
// //                     Changes are saved when you click Save
// //                   </span>
// //                 </div>
// //               </>
// //             ) : (
// //               <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
// //                 <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 text-2xl text-green-700">
// //                   +
// //                 </div>

// //                 <h2 className="text-xl font-semibold">
// //                   Start writing your book
// //                 </h2>

// //                 <p className="mt-2 max-w-sm text-sm text-[var(--muted-foreground)]">
// //                   Add your first chapter and begin
// //                   writing your content.
// //                 </p>

// //                 <button
// //                   type="button"
// //                   onClick={addChapter}
// //                   className="mt-5 rounded-xl bg-green-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-600"
// //                 >
// //                   Add Chapter
// //                 </button>
// //               </div>
// //             )}
// //           </div>
// //         </section>
// //       </div>
// //     </main>
// //   );



// return (
//   <main className="h-[100dvh] overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
//     {/* Fixed Top Navigation */}
//     <header className="fixed inset-x-0 top-0 z-50 h-[65px] border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur">
//       <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between gap-3 px-3 sm:px-6">
//         <div className="flex min-w-0 items-center gap-3">
//           <button
//             type="button"
//             onClick={() => router.push("/write")}
//             className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] text-lg transition hover:bg-[var(--muted)]"
//             aria-label="Back to books"
//           >
//             ←
//           </button>

//           <div className="min-w-0">
//             <input
//               value={book?.title || ""}
//               onChange={(event) => updateBookTitle(event.target.value)}
//               placeholder="Untitled book"
//               className="w-full max-w-[300px] truncate bg-transparent text-sm font-semibold outline-none sm:text-lg"
//             />

//             <p className="text-xs text-[var(--muted-foreground)]">
//               {saved ? "All changes saved" : "Unsaved changes"}
//             </p>
//           </div>
//         </div>

//         <button
//           type="button"
//           onClick={saveBook}
//           disabled={saving}
//           aria-live="polite"
//           className={`inline-flex h-10 shrink-0 items-center justify-center rounded-xl px-5 text-sm font-semibold text-white shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 disabled:cursor-not-allowed disabled:opacity-70 ${
//             saved
//               ? "bg-emerald-600 hover:bg-emerald-700"
//               : "bg-green-600 hover:bg-green-700 active:scale-[0.98]"
//           }`}
//         >
//           {saving ? "Saving..." : saved ? "Saved ✓" : "Save"}
//         </button>
//       </div>
//     </header>

//     {/* Error Message */}
//     {error && (
//       <div className="fixed left-0 right-0 top-[73px] z-40 mx-auto max-w-6xl px-4 sm:px-6">
//         <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
//           {error}
//         </div>
//       </div>
//     )}

//     {/* Content Area Below Fixed Header */}
//     <div className="fixed inset-x-0 bottom-0 top-[65px] mx-auto grid max-w-[1600px] grid-cols-1 grid-rows-[auto_minmax(0,1fr)] overflow-hidden lg:grid-cols-[280px_minmax(0,1fr)] lg:grid-rows-1">
//       {/* Chapter Sidebar: Independent Scroll */}
//       <aside className="min-h-0 max-h-[180px] overflow-y-auto overscroll-contain border-b border-[var(--border)] lg:max-h-none lg:border-b-0 lg:border-r">
//         <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-4">
//           <div>
//             <h2 className="font-semibold">Chapters</h2>
//             <p className="mt-1 text-xs text-[var(--muted-foreground)]">
//               {chapters.length} chapters
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={addChapter}
//             className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm font-medium transition hover:bg-[var(--muted)]"
//           >
//             + Add
//           </button>
//         </div>

//         <div className="flex gap-2 overflow-x-auto px-4 pb-4 sm:px-6 lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:px-3">
//           {chapters.map((chapter, index) => {
//             const isActive = chapter.id === activeChapterId;

//             return (
//               <div
//                 key={chapter.id}
//                 className={`group flex min-w-[210px] items-center gap-2 rounded-xl border p-3 transition lg:min-w-0 ${
//                   isActive
//                     ? "border-orange-500/50 bg-orange-500/10"
//                     : "border-[var(--border)] hover:bg-[var(--muted)]"
//                 }`}
//               >
//                 <button
//                   type="button"
//                   onClick={() => setActiveChapterId(chapter.id)}
//                   className="min-w-0 flex-1 text-left"
//                 >
//                   <span className="mb-1 block text-xs text-[var(--muted-foreground)]">
//                     Chapter {index + 1}
//                   </span>

//                   <span className="block truncate text-sm font-medium">
//                     {chapter.title || "Untitled chapter"}
//                   </span>
//                 </button>

//                 <div className="flex shrink-0 gap-1">
//                   <button
//                     type="button"
//                     onClick={() => renameChapter(chapter)}
//                     className="rounded-lg p-1.5 text-xs text-[var(--muted-foreground)] transition hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
//                     title="Rename chapter"
//                     aria-label="Rename chapter"
//                   >
//                     ✎
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() => deleteChapter(chapter)}
//                     className="rounded-lg p-1.5 text-xs text-[var(--muted-foreground)] transition hover:bg-red-500/10 hover:text-red-500"
//                     title="Delete chapter"
//                     aria-label="Delete chapter"
//                   >
//                     ×
//                   </button>
//                 </div>
//               </div>
//             );
//           })}

//           {chapters.length === 0 && (
//             <div className="rounded-xl border border-dashed border-[var(--border)] p-5 text-center">
//               <p className="text-sm text-[var(--muted-foreground)]">
//                 No chapters yet.
//               </p>

//               <button
//                 type="button"
//                 onClick={addChapter}
//                 className="mt-3 text-sm font-semibold text-orange-500 hover:text-orange-600"
//               >
//                 Create your first chapter
//               </button>
//             </div>
//           )}
//         </div>
//       </aside>

//       {/* Main Editor: Independent Scroll */}
//       <section className="min-h-0 min-w-0 overflow-y-auto overscroll-contain px-3 py-6 sm:px-6 lg:px-10 lg:py-10">
//        {/* <section className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden"> */}
//         <div className="mx-auto max-w-4xl">
//           {/* Book Description */}
//           <div className="mb-10">
//             <div className="mb-4">
//               <h2 className="text-lg font-semibold sm:text-xl">
//                 Book Description
//               </h2>

//               <p className="mt-1 text-sm text-[var(--muted-foreground)]">
//                 Introduce your book and tell readers what they can expect.
//               </p>
//             </div>

//             <textarea
//               value={book?.description || ""}
//               onChange={(event) => updateDescription(event.target.value)}
//               placeholder="Write your book description..."
//               rows={6}
//               className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 text-sm outline-none focus:ring-2 focus:ring-orange-500"
//             />

//             <div className="mt-2 text-right text-xs text-[var(--muted-foreground)]">
//               {countWords(book?.description || "")} words
//             </div>
//           </div>

//           <div className="mb-5  border-t border-[var(--border)]" />

//           {/* Chapter Content */}
//           {/* {activeChapter ? (
//             <div>
//               <div className="mb-6">
//                 <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-green-800">
//                   Chapter{" "}
//                   {chapters.findIndex(
//                     (chapter) => chapter.id === activeChapter.id
//                   ) + 1}
//                 </p>

//                 <input
//                   value={activeChapter.title}
//                   onChange={(event) =>
//                     updateActiveChapter({ title: event.target.value })
//                   }
//                   placeholder="Chapter title"
//                   className="w-full bg-transparent text-2xl font-bold outline-none sm:text-3xl"
//                 />
//               </div>

//               <RichTextEditor
//                 key={activeChapter.id}
//                 content={activeChapter.content || ""}
//                 onChange={(content) =>
//                   updateActiveChapter({ content })
//                 }
//               />
//             </div> */}


//            {activeChapter ? (
//   <div className="flex h-full min-h-0 flex-col overflow-hidden">
//     {/* Chapter title stays visible */}
//     <div className="mb-4 shrink-0">
//       <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-green-800">
//         Chapter{" "}
//         {chapters.findIndex(
//           (chapter) => chapter.id === activeChapter.id
//         ) + 1}
//       </p>

//       <input
//         value={activeChapter.title}
//         onChange={(event) =>
//           updateActiveChapter({ title: event.target.value })
//         }
//         placeholder="Chapter title"
//         className="w-full bg-transparent text-2xl font-bold outline-none sm:text-3xl"
//       />
//     </div>

//     {/* RichTextEditor fills remaining height */}
//     <div className="min-h-0 flex-1 overflow-hidden">
//       <RichTextEditor
//         key={activeChapter.id}
//         content={activeChapter.content || ""}
//         onChange={(content) =>
//           updateActiveChapter({ content })
//         }
//       />
//     </div>
//   </div>
// // ) : (
// //   <div className="flex h-full items-center justify-center">
// //     <p className="text-sm text-[var(--muted-foreground)]">
// //       Select a chapter or create a new one to start writing.
// //     </p>
// //   </div>
// // )}



//           ) : (
//             <div className="rounded-2xl border border-dashed border-[var(--border)] p-8 text-center">
//               <p className="text-sm text-[var(--muted-foreground)]">
//                 Select a chapter or create a new one to start writing.
//               </p>

//               <button
//                 type="button"
//                 onClick={addChapter}
//                 className="mt-4 rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
//               >
//                 + Add Chapter
//               </button>
//             </div>
//           )}
//         </div>
//       </section>
//     </div>
//   </main>
// );

// }

// "use client";

// import {
//   useCallback,
//   useEffect,
//   useMemo,
//   useState,
// } from "react";

// import { useParams, useRouter } from "next/navigation";
// import React, { Suspense } from "react";
// import RichTextEditor from "@/app/components/write/RichTextEditor";
// // import { useRef} from "react";

// import {
//   ArrowLeft,
//   BookOpen,
//   Plus,
//   Save,
//   Check,
//   Trash2,
//   Pencil,
//   FileText,
//   Clock,
//   Menu,
//   X,
//   BookMarked,
//   AlertCircle,
// } from "lucide-react";

// type Chapter = {
//   id: string;
//   title: string;
//   content: string;
//   order: number;
//   updatedAt?: string;
// };

// type Book = {
//   id: string;
//   title: string;
//   description?: string;
//   chapters?: Chapter[];
// };
// function getPlainText(html = "") {
//   return html
//     .replace(/<br\s*\/?>/gi, " ")
//     .replace(/<\/(p|div|h1|h2|h3|li|blockquote)>/gi, " ")
//     .replace(/<[^>]*>/g, " ")
//     .replace(/&nbsp;/gi, " ")
//     .replace(/&amp;/gi, "&")
//     .replace(/&lt;/gi, "<")
//     .replace(/&gt;/gi, ">")
//     .replace(/&quot;/gi, '"')
//     .replace(/&#39;/gi, "'")
//     .replace(/\s+/g, " ")
//     .trim();
// }

// function countWords(html = "") {
//   const text = getPlainText(html);
//   return text ? text.split(/\s+/).length : 0;
// }
// // export default function BookEditorPage() {
// function BookEditorContent() {
//   // const params = useParams();
//   // const router = useRouter();

//   // const bookId = String(params.id);

//     const params = useParams();
//   const router = useRouter();

//   const bookId = String(params.id);

//   const [book, setBook] = useState<Book | null>(null);

//   const [chapters, setChapters] = useState<Chapter[]>([]);

//   const [activeChapterId, setActiveChapterId] =
//     useState<string | null>(null);

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [saved, setSaved] = useState(false);

//   const [error, setError] = useState("");

//   const [sidebarOpen, setSidebarOpen] = useState(false);






//   const activeChapter = useMemo(
//     () =>
//       chapters.find(
//         (chapter) => chapter.id === activeChapterId
//       ) ?? null,
//     [chapters, activeChapterId]
//   );

//   const totalWords = useMemo(
//     () =>
//       countWords(book?.description || "") +
//       chapters.reduce(
//         (total, chapter) =>
//           total + countWords(chapter.content || ""),
//         0
//       ),
//     [book?.description, chapters]
//   );
//     useEffect(() => {
//     let cancelled = false;

//     async function loadBook() {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await fetch(
//           `/api/write/books/${bookId}`,
//           {
//             method: "GET",
//             credentials: "same-origin",
//           }
//         );

//         const data = await response.json();

//         if (!response.ok || !data.success) {
//           throw new Error(
//             data.message || "Unable to load book."
//           );
//         }

//         if (cancelled) return;

//         const loadedBook: Book = data.book;

//         const loadedChapters = Array.isArray(
//           loadedBook.chapters
//         )
//           ? loadedBook.chapters
//           : [];

//         setBook(loadedBook);
//         setChapters(loadedChapters);

//         setActiveChapterId(
//           loadedChapters[0]?.id ?? null
//         );
//       } catch (err) {
//         if (!cancelled) {
//           setError(
//             err instanceof Error
//               ? err.message
//               : "Something went wrong."
//           );
//         }
//       } finally {
//         if (!cancelled) {
//           setLoading(false);
//         }
//       }
//     }

//     loadBook();

//     return () => {
//       cancelled = true;
//     };
//   }, [bookId]);

//     const updateActiveChapter = useCallback(
//     (updates: Partial<Chapter>) => {
//       if (!activeChapterId) return;

//       setChapters((current) =>
//         current.map((chapter) =>
//           chapter.id === activeChapterId
//             ? {
//                 ...chapter,
//                 ...updates,
//                 updatedAt: new Date().toISOString(),
//               }
//             : chapter
//         )
//       );

//       setSaved(false);
//     },
//     [activeChapterId]
//   );

//   function updateBookTitle(value: string) {
//     setBook((current) =>
//       current
//         ? { ...current, title: value }
//         : current
//     );

//     setSaved(false);
//   }

//   function updateDescription(value: string) {
//     setBook((current) =>
//       current
//         ? { ...current, description: value }
//         : current
//     );

//     setSaved(false);
//   }
//     function addChapter() {
//     const chapterNumber = chapters.length + 1;

//     const newChapter: Chapter = {
//       id: crypto.randomUUID(),
//       title: `Chapter ${chapterNumber}`,
//       content: "",
//       order: chapterNumber,
//       updatedAt: new Date().toISOString(),
//     };

//     setChapters((current) => [
//       ...current,
//       newChapter,
//     ]);

//     setActiveChapterId(newChapter.id);
//     setSidebarOpen(false);
//     setSaved(false);
//   }
//     function renameChapter(chapter: Chapter) {
//     const newTitle = window.prompt(
//       "Enter chapter title",
//       chapter.title
//     );

//     if (!newTitle?.trim()) return;

//     setChapters((current) =>
//       current.map((item) =>
//         item.id === chapter.id
//           ? {
//               ...item,
//               title: newTitle.trim(),
//               updatedAt: new Date().toISOString(),
//             }
//           : item
//       )
//     );

//     setSaved(false);
//   }
//     function deleteChapter(chapter: Chapter) {
//     const confirmed = window.confirm(
//       `Delete "${chapter.title}"? This cannot be undone.`
//     );

//     if (!confirmed) return;

//     const remaining = chapters.filter(
//       (item) => item.id !== chapter.id
//     );

//     const normalized = remaining.map(
//       (item, index) => ({
//         ...item,
//         order: index + 1,
//       })
//     );

//     setChapters(normalized);

//     if (activeChapterId === chapter.id) {
//       setActiveChapterId(
//         normalized[0]?.id ?? null
//       );
//     }

//     setSaved(false);
//   }

//     async function saveBook() {
//     if (!book || saving) return;

//     try {
//       setSaving(true);
//       setError("");

//       const normalizedChapters = chapters.map(
//         (chapter, index) => ({
//           ...chapter,
//           order: index + 1,
//           updatedAt:
//             chapter.updatedAt ||
//             new Date().toISOString(),
//         })
//       );

//       const response = await fetch(
//         `/api/write/books/${bookId}`,
//         {
//           method: "PATCH",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           credentials: "same-origin",
//           body: JSON.stringify({
//             title: book.title,
//             description: book.description || "",
//             chapters: normalizedChapters,
//             chaptersCount: normalizedChapters.length,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok || !data.success) {
//         throw new Error(
//           data.message || "Unable to save book."
//         );
//       }

//       setChapters(normalizedChapters);
//       setSaved(true);
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Save failed."
//       );
//     } finally {
//       setSaving(false);
//     }
//   }
//     if (loading) {
//     return (
//       <main className="min-h-screen bg-[var(--background)] p-6">
//         <div className="mx-auto max-w-7xl animate-pulse space-y-6">
//           <div className="h-12 w-64 rounded-xl bg-[var(--muted)]" />

//           <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
//             <div className="h-[75vh] rounded-2xl bg-[var(--muted)]" />

//             <div className="h-[75vh] rounded-2xl bg-[var(--muted)]" />
//           </div>
//         </div>
//       </main>
//     );
//   }
//     if (error && !book) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[var(--background)] p-6 text-[var(--foreground)]">
//         <div className="max-w-md text-center">
//           <AlertCircle
//             size={42}
//             className="mx-auto mb-4 text-red-500"
//           />

//           <h1 className="text-2xl font-bold">
//             Unable to open book
//           </h1>

//           <p className="mt-3 text-sm text-[var(--muted-foreground)]">
//             {error}
//           </p>

//           <button
//             onClick={() => router.push("/write")}
//             className="mt-6 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
//           >
//             Back to My Books
//           </button>
//         </div>
//       </main>
//     );
//   }
//     return (
//     // <main className="flex h-[100dvh] flex-col overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
//     // <main className="flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden">
//     // <main className="flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden">
//     // <main className="flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden">
//     // <main className="flex h-dvh min-h-0 w-full flex-col overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
//   //  <main className="book-editor-page flex flex-col">
//   <main className="book-editor-page flex h-dvh min-h-0 w-full flex-col overflow-hidden">
//     {/* // <main className="flex min-h-[100dvh] w-full flex-col overflow-y-auto overflow-x-hidden"> */}
// {/* <main className="h-[100dvh] overflow-hidden"> */}
//       {/* TOP NAVIGATION */}

//       {/* <header className="z-40 flex h-[72px] shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-3 sm:px-6"> */}
// {/* <header className="z-40 flex h-[72px] shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-3 sm:px-6"> */}
//         {/* <header className="z-40 flex h-[72px] shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-3 sm:px-6"> */}
//           {/* <header className="relative z-50 flex h-[72px] min-h-[72px] shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-3 sm:px-6"> */}
//             <header className="relative z-50 flex h-[72px] min-h-[72px] shrink-0 w-full items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-3 sm:px-6">
              
//         <div className="flex min-w-0 items-center gap-3">

//           <button
//             onClick={() => router.push("/write")}
//             className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] transition hover:bg-[var(--muted)]"
//             aria-label="Back to books"
//           >
//             <ArrowLeft size={19} />
//           </button>

//           <button
//             onClick={() => setSidebarOpen(!sidebarOpen)}
//             className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] lg:hidden"
//             aria-label="Toggle chapters"
//           >
//             {sidebarOpen ? <X size={19} /> : <Menu size={19} />}
//           </button>

//           <div className="min-w-0">
//             <input
//               value={book?.title || ""}
//               onChange={(e) =>
//                 updateBookTitle(e.target.value)
//               }
//               placeholder="Untitled book"
//               className="w-full max-w-[260px] truncate bg-transparent text-sm font-bold outline-none sm:text-lg"
//             />

//             <div className="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
//               {saved ? (
//                 <>
//                   <Check size={12} className="text-emerald-500" />
//                   Saved
//                 </>
//               ) : (
//                 <>
//                   <Clock size={12} />
//                   Unsaved changes
//                 </>
//               )}
//             </div>
//           </div>

//         </div>

//         <div className="flex items-center gap-3">

//           <div className="hidden text-right sm:block">
//             <p className="text-xs text-[var(--muted-foreground)]">
//               Total words
//             </p>
//             <p className="text-sm font-semibold">
//               {totalWords.toLocaleString()}
//             </p>
//           </div>

//           <button
//             onClick={saveBook}
//             disabled={saving}
//             className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
//           >
//             {saving ? (
//               <span>Saving...</span>
//             ) : saved ? (
//               <>
//                 <Check size={17} />
//                 Saved
//               </>
//             ) : (
//               <>
//                 <Save size={17} />
//                 Save
//               </>
//             )}
//           </button>

//         </div>
//       </header>
//             {/* {error && (
//         <div className="z-30 border-b border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
//           {error}
//         </div>
//       )} */}

//       {/* {error && (
//   <div className="z-30 shrink-0 border-b border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
//     {error}
//   </div>
// )} */}
// {error && (
//   <div className="z-30 shrink-0 border-b border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
//     {error}
//   </div>
// )}

//             {/* <div className="relative flex min-h-0 flex-1 overflow-hidden"> */}
//             {/* <div className="relative flex min-h-0 w-full flex-1 overflow-hidden"> */}
//             {/* <div className="relative flex min-h-0 w-full flex-1 overflow-hidden"> */}
//             {/* <div className="relative flex min-h-0 w-full flex-1 overflow-hidden"> */}
            
// <div className="relative flex min-h-0 w-full flex-1 overflow-hidden">

//         {/* MOBILE SIDEBAR OVERLAY */}

//         {sidebarOpen && (
//           <button
//             aria-label="Close chapter sidebar"
//             onClick={() => setSidebarOpen(false)}
//             className="absolute inset-0 z-30 bg-black/40 lg:hidden"
//           />
//         )}

//         {/* CHAPTER SIDEBAR */}

//         {/* <aside
//           className={`
//             absolute inset-y-0 left-0 z-40 flex w-[290px] flex-col
//             border-r border-[var(--border)]
//             bg-[var(--card)] transition-transform duration-300
//             lg:relative lg:z-0 lg:translate-x-0
//             ${
//               sidebarOpen
//                 ? "translate-x-0"
//                 : "-translate-x-full"
//             }
//           `}
//         > */}

//         {/* <aside
//   className={`
//     absolute inset-y-0 left-0 z-40
//     flex h-full min-h-0 w-[290px] shrink-0 flex-col
//     overflow-hidden
//     border-r border-[var(--border)]
//     bg-[var(--card)] transition-transform duration-300
//     lg:relative lg:z-0 lg:translate-x-0
//     ${
//       sidebarOpen
//         ? "translate-x-0"
//         : "-translate-x-full"
//     }
//   `}
// > */}

// <aside
//   className={`
//     absolute inset-y-0 left-0 z-40
//     flex h-full min-h-0 w-[290px] shrink-0 flex-col
//     overflow-hidden
//     border-r border-[var(--border)]
//     bg-[var(--card)] transition-transform duration-300
//     lg:relative lg:z-0 lg:translate-x-0
//     ${
//       sidebarOpen
//         ? "translate-x-0"
//         : "-translate-x-full"
//     }
//   `}
// >

//           <div className="flex items-center justify-between border-b border-[var(--border)] p-5">

//             <div>
//               <div className="flex items-center gap-2">
//                 <BookMarked
//                   size={19}
//                   className="text-emerald-600"
//                 />

//                 <h2 className="font-bold">
//                   Chapters
//                 </h2>
//               </div>

//               <p className="mt-1 text-xs text-[var(--muted-foreground)]">
//                 {chapters.length} chapters
//               </p>
//             </div>

//             <button
//               onClick={addChapter}
//               className="flex h-9 items-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-xs font-semibold text-white transition hover:bg-emerald-700"
//             >
//               <Plus size={15} />
//               Add
//             </button>

//           </div>

//           {/* CHAPTER LIST */}

//           {/* <div className="flex-1 space-y-2 overflow-y-auto p-3"> */}
// {/* <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3"> */}
// {/* <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain space-y-2 p-3"> */}

// <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain space-y-2 p-3">
//             {chapters.map((chapter, index) => {
//               const isActive =
//                 chapter.id === activeChapterId;

//               return (
//                 <div
//                   key={chapter.id}
//                   className={`
//                     group flex items-center gap-2 rounded-xl border p-3 transition
//                     ${
//                       isActive
//                         ? "border-emerald-500/40 bg-emerald-500/10"
//                         : "border-transparent hover:border-[var(--border)] hover:bg-[var(--muted)]"
//                     }
//                   `}
//                 >

//                   <button
//                     onClick={() => {
//                       setActiveChapterId(chapter.id);
//                       setSidebarOpen(false);
//                     }}
//                     className="flex min-w-0 flex-1 items-center gap-3 text-left"
//                   >

//                     <span
//                       className={`
//                         flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold
//                         ${
//                           isActive
//                             ? "bg-emerald-600 text-white"
//                             : "bg-[var(--muted)] text-[var(--muted-foreground)]"
//                         }
//                       `}
//                     >
//                       {String(index + 1).padStart(2, "0")}
//                     </span>

//                     <span className="min-w-0 flex-1">
//                       <span className="block truncate text-sm font-semibold">
//                         {chapter.title || "Untitled chapter"}
//                       </span>

//                       <span className="mt-1 block text-xs text-[var(--muted-foreground)]">
//                         {countWords(chapter.content)} words
//                       </span>
//                     </span>

//                   </button>

//                   {/* CHAPTER ACTIONS */}

//                   <div className="flex shrink-0 items-center gap-0.5">

//                     <button
//                       onClick={() => renameChapter(chapter)}
//                       title="Rename chapter"
//                       aria-label="Rename chapter"
//                       className="rounded-lg p-2 text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
//                     >
//                       <Pencil size={14} />
//                     </button>

//                     <button
//                       onClick={() => deleteChapter(chapter)}
//                       title="Delete chapter"
//                       aria-label="Delete chapter"
//                       className="rounded-lg p-2 text-[var(--muted-foreground)] hover:bg-red-500/10 hover:text-red-500"
//                     >
//                       <Trash2 size={14} />
//                     </button>

//                   </div>

//                 </div>
//               );
//             })}

//             {chapters.length === 0 && (
//               <div className="rounded-xl border border-dashed border-[var(--border)] p-6 text-center">

//                 <BookOpen
//                   size={32}
//                   className="mx-auto text-[var(--muted-foreground)]"
//                 />

//                 <p className="mt-3 text-sm font-semibold">
//                   No chapters yet
//                 </p>

//                 <p className="mt-1 text-xs text-[var(--muted-foreground)]">
//                   Start writing your first chapter.
//                 </p>

//                 <button
//                   onClick={addChapter}
//                   className="mt-4 text-sm font-semibold text-emerald-600"
//                 >
//                   + Create chapter
//                 </button>

//               </div>
//             )}

//           </div>

//           {/* SIDEBAR FOOTER */}

//           {/* <div className="border-t border-[var(--border)] p-4"> */}
//           <div className="shrink-0 border-t border-[var(--border)] p-4">
//             <div className="flex items-center shrink-0 justify-between text-xs text-[var(--muted-foreground)]">
//             {/* <div className="flex shrink-0 items-center justify-between border-b border-[var(--border)] p-5"> */}
//               <span>Total words</span>
//               <span className="font-semibold text-[var(--foreground)]">
//                 {totalWords.toLocaleString()}
//               </span>
//             </div>
//           </div>

//         </aside>

//                 {/* MAIN EDITOR AREA */}

//         {/* <section className="min-h-0 min-w-0 flex-1 overflow-y-auto"> */}
        
// {/* <section className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden px-3 py-4 sm:px-6 lg:px-10"> */}
//     {/* <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden px-3 py-4 sm:px-6 lg:px-10"> */}
// {/* <section className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 sm:px-6 lg:px-10"> */}
// {/* <section className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 sm:px-6 lg:px-10"> */}
//    <section className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 sm:px-6 lg:px-10">
//     {/* <section className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden px-3 py-3 sm:px-6 lg:px-10"> */}
//      {/* <div className="mx-auto flex h-full min-h-0 w-full max-w-5xl flex-1 flex-col overflow-hidden"> */}
//           {/* <div className="flex min-h-[700px] flex-col gap-5 overflow-visible"> */}
//           <div className="min-h-0 flex-1 overflow-y-auto space-y-2 p-3">
//          {/* <div className="flex min-h-[1100px] w-full flex-col gap-5 pb-8"> */}
//           {/* <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-8 lg:px-12"> */}

//             {/* BOOK DESCRIPTION */}

//             {/* <div className="mb-10 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-7"> */}
//             <div className="mb-4 shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5">

//               {/* <div className="mb-5 flex items-start gap-3"> */}
//               <div className="mb-3 flex items-center gap-3">

//                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
//                   <FileText size={21} />
//                 </div>

//                 <div>
//                   <h2 className="text-lg font-bold">
//                     Book Description
//                   </h2>

//                   <p className="mt-1 text-sm text-[var(--muted-foreground)]">
//                     Introduce your book and tell readers what to expect.
//                   </p>
//                 </div>

//               </div>

//               {/* <textarea
//                 value={book?.description || ""}
//                 onChange={(e) =>
//                   updateDescription(e.target.value)
//                 }
//                 placeholder="Write something interesting about your book..."
//                 rows={5}
//                 className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 text-sm leading-7 outline-none transition placeholder:text-[var(--muted-foreground)] focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
//               /> */}

//               <textarea
//   value={book?.description || ""}
//   onChange={(e) => updateDescription(e.target.value)}
//   placeholder="Write something interesting about your book..."
//   rows={2}
//   className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 text-sm leading-6 outline-none transition placeholder:text-[var(--muted-foreground)] focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
// />

//               <div className="mt-3 flex justify-end text-xs text-[var(--muted-foreground)]">
//                 {countWords(book?.description || "")} words
//               </div>

//             </div>

//                         {/* CHAPTER EDITOR */}

//             {/* {activeChapter ? (
//               <div className="space-y-5"> */}
//               {activeChapter ? (
//   // <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden">
//   // <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden">
//   // <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden">
//     // <div className="flex flex-1 min-h-0 flex-col gap-5 overflow-hidden">
// <div className="flex min-h-[900px] flex-col gap-5">
//                 {/* CHAPTER HEADER */}

//                 {/* <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-7"> */}
//                 {/* <div className="shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-5 py-3 sm:px-6"> */}
//     <div className="shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-7">
//                   <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">

//                     <BookOpen size={15} />

//                     Chapter{" "}
//                     {chapters.findIndex(
//                       (chapter) =>
//                         chapter.id === activeChapter.id
//                     ) + 1}

//                   </div>

//                   <input
//                     value={activeChapter.title}
//                     onChange={(e) =>
//                       updateActiveChapter({
//                         title: e.target.value,
//                       })
//                     }
//                     placeholder="Enter chapter title..."
//                     className="w-full bg-transparent text-2xl font-bold outline-none placeholder:text-[var(--muted-foreground)] sm:text-3xl"
//                   />

//                   <div className="mt-3 text-xs text-[var(--muted-foreground)]">
//                     {countWords(activeChapter.content)} words in this chapter
//                   </div>

//                 </div>

//                 {/* RICH TEXT EDITOR */}

//                 {/* <div className="min-h-[650px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm">

//                   <RichTextEditor
//                     key={activeChapter.id}
//                     content={activeChapter.content || ""}
//                     onChange={(content) =>
//                       updateActiveChapter({ content })
//                     }
//                   />

//                 </div> */}

//                 {/* <div className="min-h-0 flex-1 overflow-hidden">
//   <RichTextEditor
//     key={activeChapter.id}
//     content={activeChapter.content || ""}
//     onChange={(content) =>
//       updateActiveChapter({ content })
//     }
//   />
// </div> */}

// {/* <div className="min-h-0 flex-1 overflow-hidden rounded-2xl">
//   <RichTextEditor
//     key={activeChapter.id}
//     content={activeChapter.content || ""}
//     onChange={(content) =>
//       updateActiveChapter({ content })
//     }
//   />
// </div> */}

// {/* <div className="min-h-0 flex-1 overflow-hidden">
//   <RichTextEditor
//     key={activeChapter.id}
//     content={activeChapter.content || ""}
//     onChange={(content) =>
//       updateActiveChapter({ content })
//     }
//   />
// </div> */}
// {/* 
//  <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
//       <RichTextEditor
//         key={activeChapter.id}
//         content={activeChapter.content || ""}
//         onChange={(content) =>
//           updateActiveChapter({ content })
//         }
//       />
//     </div> */}

//     {/* <div className="min-h-0 w-full overflow-hidden">
//   <RichTextEditor
//     key={activeChapter.id}
//     content={activeChapter.content || ""}
//     onChange={(content) =>
//       updateActiveChapter({ content })
//     }
//     // onFocus={() => setEditorFocused(true)}
//   />
// </div> */}

// {/* <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
//   <RichTextEditor
//     key={activeChapter.id}
//     content={activeChapter.content || ""}
//     onChange={(content) =>
//       updateActiveChapter({ content })
//     }
//   />
// </div> */}

// <div className="min-h-[750px] w-full overflow-visible">
//   <RichTextEditor
//     key={activeChapter.id}
//     content={activeChapter.content || ""}
//     onChange={(content) =>
//       updateActiveChapter({ content })
//     }
//   />
// </div>

//               </div>
//             ) : (
//               <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] p-8 text-center">

//                 <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
//                   <BookOpen size={30} />
//                 </div>

//                 <h2 className="mt-5 text-xl font-bold">
//                   Start your story
//                 </h2>

//                 <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--muted-foreground)]">
//                   Create your first chapter and start writing your book.
//                 </p>

//                 <button
//                   onClick={addChapter}
//                   className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
//                 >
//                   <Plus size={17} />
//                   Create first chapter
//                 </button>

//               </div>
//             )}

//           </div>

//         </section>

//       </div>
//     </main>
//   );
// }


// export default function BookEditorPage() {
//   return (
//     <Suspense fallback={<div>Loading editor...</div>}>
//       <BookEditorContent />
//     </Suspense>
//   );
// }




"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useParams, useRouter } from "next/navigation";
import React, { Suspense } from "react";
import RichTextEditor from "@/app/components/write/RichTextEditor";

import {
  ArrowLeft,
  BookOpen,
  Plus,
  Save,
  Check,
  Trash2,
  Pencil,
  FileText,
  Clock,
  Menu,
  X,
  BookMarked,
  AlertCircle,
} from "lucide-react";

// type Chapter = {
//   id: string;
//   title: string;
//   content: string;
//   order: number;
//   updatedAt?: string;
// };





// type Chapter = {
//   id: string;
//   title: string;
//   content: string;
//   order: number;
//   updatedAt?: string;
  

//   pageBorder?: {
//     enabled: boolean;
//     width: number;
//     color: string;
//     style: string;
//     inset: number;
//   };
// };
// type Book = {
//   id: string;
//   title: string;
//   description?: string;
//   chapters?: Chapter[];
// };

type PageBorderSettings = {
  enabled: boolean;
  width: number;
  color: string;
  style: string;
  inset: number;
};

type Chapter = {
  id: string;
  title: string;
  content: string;
  order: number;
  updatedAt?: string;
  pageBorder?: PageBorderSettings;
};

type Book = {
  id: string;
  title: string;
  description?: string;
  chapters?: Chapter[];
};
function getPlainText(html = "") {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/(p|div|h1|h2|h3|li|blockquote)>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function countWords(html = "") {
  const text = getPlainText(html);
  return text ? text.split(/\s+/).length : 0;
}
// export default function BookEditorPage() {
function BookEditorContent() {
  // const params = useParams();
  // const router = useRouter();

  // const bookId = String(params.id);

    const params = useParams();
  const router = useRouter();

  const bookId = String(params.id);

  const [book, setBook] = useState<Book | null>(null);

  const [chapters, setChapters] = useState<Chapter[]>([]);

  const [activeChapterId, setActiveChapterId] =
    useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [error, setError] = useState("");

  const [sidebarOpen, setSidebarOpen] = useState(false);



  const [saveState, setSaveState] = useState<
  "saved" | "saving" | "unsaved" | "error"
>("saved");

const [isLoaded, setIsLoaded] = useState(false);


const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
const lastSavedRef = useRef("");


  const activeChapter = useMemo(
    () =>
      chapters.find(
        (chapter) => chapter.id === activeChapterId
      ) ?? null,
    [chapters, activeChapterId]
  );

  const totalWords = useMemo(
    () =>
      countWords(book?.description || "") +
      chapters.reduce(
        (total, chapter) =>
          total + countWords(chapter.content || ""),
        0
      ),
    [book?.description, chapters]
  );
    useEffect(() => {
    let cancelled = false;

    async function loadBook() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/write/books/${bookId}`,
          {
            method: "GET",
            credentials: "same-origin",
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Unable to load book."
          );
        }

        if (cancelled) return;

        const loadedBook: Book = data.book;

        const loadedChapters = Array.isArray(
          loadedBook.chapters
        )
          ? loadedBook.chapters
          : [];

        setBook(loadedBook);
        setChapters(loadedChapters);

        lastSavedRef.current = JSON.stringify({
          title: loadedBook.title,
          description: loadedBook.description || "",
          chapters: loadedChapters.map((chapter, index) => ({
            ...chapter,
            order: index + 1,
            updatedAt: chapter.updatedAt || "",
          })),
        });
        setSaved(true);
        setSaveState("saved");
        setIsLoaded(true);

        setActiveChapterId(
          loadedChapters[0]?.id ?? null
        );
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadBook();

    return () => {
      cancelled = true;
    };
  }, [bookId]);

    const updateActiveChapter = useCallback(
    (updates: Partial<Chapter>) => {
      if (!activeChapterId) return;

      setChapters((current) =>
        current.map((chapter) =>
          chapter.id === activeChapterId
            ? {
                ...chapter,
                ...updates,
                updatedAt: new Date().toISOString(),
              }
            : chapter
        )
      );

      setSaved(false);
    },
    [activeChapterId]
  );

  function updateBookTitle(value: string) {
    setBook((current) =>
      current
        ? { ...current, title: value }
        : current
    );

    setSaved(false);
  }

  function updateDescription(value: string) {
    setBook((current) =>
      current
        ? { ...current, description: value }
        : current
    );

    setSaved(false);
  }
    function addChapter() {
    const chapterNumber = chapters.length + 1;

    const newChapter: Chapter = {
      id: crypto.randomUUID(),
      title: `Chapter ${chapterNumber}`,
      content: "",
      order: chapterNumber,
      updatedAt: new Date().toISOString(),
    };

    setChapters((current) => [
      ...current,
      newChapter,
    ]);

    setActiveChapterId(newChapter.id);
    setSidebarOpen(false);
    setSaved(false);
  }
    function renameChapter(chapter: Chapter) {
    const newTitle = window.prompt(
      "Enter chapter title",
      chapter.title
    );

    if (!newTitle?.trim()) return;

    setChapters((current) =>
      current.map((item) =>
        item.id === chapter.id
          ? {
              ...item,
              title: newTitle.trim(),
              updatedAt: new Date().toISOString(),
            }
          : item
      )
    );

    setSaved(false);
  }
    function deleteChapter(chapter: Chapter) {
    const confirmed = window.confirm(
      `Delete "${chapter.title}"? This cannot be undone.`
    );

    if (!confirmed) return;

    const remaining = chapters.filter(
      (item) => item.id !== chapter.id
    );

    const normalized = remaining.map(
      (item, index) => ({
        ...item,
        order: index + 1,
      })
    );

    setChapters(normalized);

    if (activeChapterId === chapter.id) {
      setActiveChapterId(
        normalized[0]?.id ?? null
      );
    }

    setSaved(false);
  }

//     async function saveBook() {
//     if (!book || saving) return;

//     try {
//       setSaving(true);
//       setSaveState("saving");
//       setError("");

//       // const normalizedChapters = chapters.map(
//       //   (chapter, index) => ({
//       //     ...chapter,
//       //     order: index + 1,
//       //     updatedAt:
//       //       chapter.updatedAt ||
//       //       new Date().toISOString(),
//       //   })
//       // );


//       const normalizedChapters = chapters.map((chapter, index) => ({
//   ...chapter,

//   pageBorder: {
//     enabled: chapter.pageBorder?.enabled ?? true,
//     width: chapter.pageBorder?.width ?? 2,
//     color: chapter.pageBorder?.color ?? "#111827",
//     style: chapter.pageBorder?.style ?? "solid",
//     inset: chapter.pageBorder?.inset ?? 30,
//   },

//   order: index + 1,

//   updatedAt:
//     chapter.updatedAt || new Date().toISOString(),
// }));

//       const response = await fetch(
//         `/api/write/books/${bookId}`,
//         {
//           method: "PATCH",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           credentials: "same-origin",
//           body: JSON.stringify({
//             title: book.title,
//             description: book.description || "",
//             chapters: normalizedChapters,
//             chaptersCount: normalizedChapters.length,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok || !data.success) {
//         throw new Error(
//           data.message || "Unable to save book."
//         );
//       }

//       lastSavedRef.current = JSON.stringify({
//         title: book.title,
//         description: book.description || "",
//         chapters: normalizedChapters.map((chapter, index) => ({
//           ...chapter,
//           order: index + 1,
//           updatedAt: chapter.updatedAt || "",
//         })),
//       });

//       setChapters(normalizedChapters);
//       setSaved(true);
//       setSaveState("saved");
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Save failed."
//       );
//       setSaved(false);
//       setSaveState("error");
//     } finally {
//       setSaving(false);
//     }
//   }




async function saveBook(): Promise<boolean> {
  if (!book || saving) return false;

  try {
    setSaving(true);
    setSaveState("saving");
    setError("");

    const normalizedChapters = chapters.map(
      (chapter, index) => ({
        ...chapter,
        pageBorder: {
          enabled: chapter.pageBorder?.enabled ?? true,
          width: chapter.pageBorder?.width ?? 2,
          color: chapter.pageBorder?.color ?? "#111827",
          style: chapter.pageBorder?.style ?? "solid",
          inset: chapter.pageBorder?.inset ?? 30,
        },
        order: index + 1,
        updatedAt:
          chapter.updatedAt || new Date().toISOString(),
      })
    );

    const response = await fetch(
      `/api/write/books/${bookId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify({
          title: book.title,
          description: book.description || "",
          chapters: normalizedChapters,
          chaptersCount: normalizedChapters.length,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Unable to save book."
      );
    }

    lastSavedRef.current = JSON.stringify({
      title: book.title,
      description: book.description || "",
      chapters: normalizedChapters,
    });

    setChapters(normalizedChapters);
    setSaved(true);
    setSaveState("saved");

    return true;

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Save failed."
    );

    setSaved(false);
    setSaveState("error");

    return false;

  } finally {
    setSaving(false);
  }
}


  // Auto-save one second after the user stops editing.
  // useEffect(() => {
  //   if (!isLoaded || !book) return;

  //   const currentSnapshot = JSON.stringify({
  //     title: book.title,
  //     description: book.description || "",
  //     chapters: chapters.map((chapter, index) => ({
  //       ...chapter,
  //       order: index + 1,
  //       updatedAt: chapter.updatedAt || "",
  //     })),
  //   });

  //   if (currentSnapshot === lastSavedRef.current) {
  //     setSaved(true);
  //     setSaveState("saved");
  //     return;
  //   }

  //   setSaved(false);
  //   setSaveState("unsaved");

  //   if (saveTimerRef.current) {
  //     clearTimeout(saveTimerRef.current);
  //   }

  //   saveTimerRef.current = setTimeout(() => {
  //     void saveBook();
  //   }, 1000);

  //   return () => {
  //     if (saveTimerRef.current) {
  //       clearTimeout(saveTimerRef.current);
  //       saveTimerRef.current = null;
  //     }
  //   };
  // }, [book?.title, book?.description, chapters, isLoaded, saving]);

  // useEffect(() => {
  //   return () => {
  //     if (saveTimerRef.current) {
  //       clearTimeout(saveTimerRef.current);
  //     }
  //   };
  // }, []);




//   async function submitForReview() {
//   if (!book || saving) return;

//   if (chapters.length === 0) {
//     setError("Add at least one chapter before submitting.");
//     return;
//   }

//   const hasEmptyChapter = chapters.some(
//     (chapter) => !chapter.content?.trim()
//   );

//   if (hasEmptyChapter) {
//     setError("Please add content to all chapters before submitting.");
//     return;
//   }

//   try {
//     setError("");

//     // Save latest chapter changes first
//     await saveBook();

//     // const response = await fetch(
//     //   `/api/write/books/${bookId}`,
//     //   {
//     //     method: "PATCH",
//     //     headers: {
//     //       "Content-Type": "application/json",
//     //     },
//     //     credentials: "same-origin",
//     //     body: JSON.stringify({
//     //       status: "submitted",
//     //     }),
//     //   }
//     // );
// const response = await fetch(`/api/write/books/${bookId}`, {
//   method: "PATCH",
//   headers: {
//     "Content-Type": "application/json",
//   },
//   credentials: "same-origin",
//   body: JSON.stringify({
//     title: book.title.trim(),
//     description: book.description || "",
//     status: "submitted",
//   }),
// });

// if (!book.title?.trim()) {
//   setError("Please add a book title before submitting.");
//   return;
// }
//     const data = await response.json();

//     if (!response.ok || !data.success) {
//       throw new Error(
//         data.message || "Unable to submit book for review."
//       );
//     }

//     setBook((prev) =>
//       prev ? { ...prev, status: "submitted" } : prev
//     );

//     router.push("/write");
//   } catch (err) {
//     setError(
//       err instanceof Error
//         ? err.message
//         : "Submission failed."
//     );
//   }
// }





async function submitForReview() {
  if (!book || saving) return;

  if (!book.title?.trim()) {
    setError("Please add a book title before submitting.");
    return;
  }

  if (chapters.length === 0) {
    setError("Add at least one chapter before submitting.");
    return;
  }

  const hasEmptyChapter = chapters.some(
    (chapter) => !chapter.content?.trim()
  );

  if (hasEmptyChapter) {
    setError(
      "Please add content to all chapters before submitting."
    );
    return;
  }

  try {
    setError("");

    const savedSuccessfully = await saveBook();

    if (!savedSuccessfully) {
      throw new Error("Please save your book before submitting.");
    }

    const response = await fetch(
      `/api/write/books/${bookId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify({
          status: "submitted",
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Unable to submit book."
      );
    }

    setBook((prev) =>
      prev ? { ...prev, status: "submitted" } : prev
    );

    router.push("/write");

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Submission failed."
    );
  }
}




// const [isSubmitting, setIsSubmitting] = useState(false);
// const [submitMessage, setSubmitMessage] = useState("");

// const handleSubmitForReview = async () => {
//   if (!bookId) return;

//   const confirmed = window.confirm(
//     "Submit this book for admin review? You won't be able to edit it while it's under review."
//   );

//   if (!confirmed) return;

//   try {
//     setIsSubmitting(true);
//     setSubmitMessage("");

//     const response = await fetch(
//       `/api/write/books/${bookId}/submit`,
//       {
//         method: "POST",
//       }
//     );

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message || "Failed to submit book");
//     }

//     setSubmitMessage("Book submitted successfully for review.");
//   } catch (error) {
//     setSubmitMessage(
//       error instanceof Error
//         ? error.message
//         : "Something went wrong"
//     );
//   } finally {
//     setIsSubmitting(false);
//   }
// };






    if (loading) {
    return (
      <main className="min-h-screen bg-[var(--background)] p-6">
        <div className="mx-auto max-w-7xl animate-pulse space-y-6">
          <div className="h-12 w-64 rounded-xl bg-[var(--muted)]" />

          <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
            <div className="h-[75vh] rounded-2xl bg-[var(--muted)]" />

            <div className="h-[75vh] rounded-2xl bg-[var(--muted)]" />
          </div>
        </div>
      </main>
    );
  }
    if (error && !book) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--background)] p-6 text-[var(--foreground)]">
        <div className="max-w-md text-center">
          <AlertCircle
            size={42}
            className="mx-auto mb-4 text-red-500"
          />

          <h1 className="text-2xl font-bold">
            Unable to open book
          </h1>

          <p className="mt-3 text-sm text-[var(--muted-foreground)]">
            {error}
          </p>

          <button
            onClick={() => router.push("/write")}
            className="mt-6 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
          >
            Back to My Books
          </button>
        </div>
      </main>
    );
  }
    return (
    // <main className="flex h-[100dvh] flex-col overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
    // <main className="flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden">
    // <main className="flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden">
    // <main className="flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden">
    // <main className="flex h-dvh min-h-0 w-full flex-col overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
  //  <main className="book-editor-page flex flex-col">
  // <main className="book-editor-page flex h-dvh min-h-0 w-full flex-col overflow-hidden">
<main className="book-editor-page flex h-dvh min-h-0 w-full flex-col overflow-hidden">
    {/* // <main className="flex min-h-[100dvh] w-full flex-col overflow-y-auto overflow-x-hidden"> */}
{/* <main className="h-[100dvh] overflow-hidden"> */}
      {/* TOP NAVIGATION */}

      {/* <header className="z-40 flex h-[72px] shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-3 sm:px-6"> */}
{/* <header className="z-40 flex h-[72px] shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-3 sm:px-6"> */}
        {/* <header className="z-40 flex h-[72px] shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-3 sm:px-6"> */}
          {/* <header className="relative z-50 flex h-[72px] min-h-[72px] shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-3 sm:px-6"> */}
            {/* <header className="relative z-50 flex h-[72px] min-h-[72px] shrink-0 w-full items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-3 sm:px-6"> */}
              <header className="
  relative z-50 flex min-h-[64px] w-full shrink-0
  items-center justify-between gap-2
  border-b border-[var(--border)]
  bg-[var(--card)]
  px-2 sm:px-4 lg:px-6
">
        {/* <div className="flex min-w-0 items-center gap-3"> */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          <button
            onClick={() => router.push("/write")}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] transition hover:bg-[var(--muted)]"
            aria-label="Back to books"
          >
            <ArrowLeft size={19} />
          </button>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] lg:hidden"
            aria-label="Toggle chapters"
          >
            {sidebarOpen ? <X size={19} /> : <Menu size={19} />}
          </button>

          <div className="min-w-0">
            <input
              value={book?.title || ""}
              onChange={(e) =>
                updateBookTitle(e.target.value)
              }
              placeholder="Untitled book"
              // className="w-full max-w-[260px] truncate bg-transparent text-sm font-bold outline-none sm:text-lg"
              className="w-full min-w-0 max-w-[260px] truncate bg-transparent text-sm font-bold outline-none sm:text-lg"
            />

            <div className="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
              {saveState === "saving" ? (
                <>
                  <Clock size={12} className="text-blue-500" />
                  Saving...
                </>
              ) : saveState === "error" ? (
                <>
                  <AlertCircle size={12} className="text-red-500" />
                  Save failed
                </>
              ) : saved ? (
                <>
                  <Check size={12} className="text-emerald-500" />
                  Saved
                </>
              ) : (
                <>
                  <Clock size={12} />
                  Unsaved changes
                </>
              )}
            </div>
          </div>

        </div>

        <div className="flex items-center gap-3">

          <div className="hidden text-right sm:block">
            <p className="text-xs text-[var(--muted-foreground)]">
              Total words
            </p>
            <p className="text-sm font-semibold">
              {totalWords.toLocaleString()}
            </p>
          </div>

          <button
            onClick={saveBook}
            disabled={saving}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
          >
            {saving ? (
              <span>Saving...</span>
            ) : saved ? (
              <>
                <Check size={17} />
                Saved
              </>
            ) : (
              <>
                <Save size={17} />
                Save
              </>
            )}
          </button>

          {/* <button
  type="button"
  onClick={handleSubmitForReview}
  disabled={isSubmitting}
  className="rounded-xl bg-[#557363] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#456151] disabled:cursor-not-allowed disabled:opacity-50"
>
  {isSubmitting ? "Submitting..." : "Submit for Review"}
</button>

{submitMessage && (
  <p className="mt-2 text-sm">
    {submitMessage}
  </p>
)}


<button
  type="button"
  onClick={submitForReview}
  disabled={saving || !isLoaded}
  className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
>
  Submit for Review
</button> */}
        </div>
      </header>
            {/* {error && (
        <div className="z-30 border-b border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
          {error}
        </div>
      )} */}

      {/* {error && (
  <div className="z-30 shrink-0 border-b border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
    {error}
  </div>
)} */}
{error && (
  <div className="z-30 shrink-0 border-b border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
    {error}
  </div>
)}

            {/* <div className="relative flex min-h-0 flex-1 overflow-hidden"> */}
            {/* <div className="relative flex min-h-0 w-full flex-1 overflow-hidden"> */}
            {/* <div className="relative flex min-h-0 w-full flex-1 overflow-hidden"> */}
            {/* <div className="relative flex min-h-0 w-full flex-1 overflow-hidden"> */}
            
<div className="relative flex min-h-0 w-full flex-1 overflow-hidden">

        {/* MOBILE SIDEBAR OVERLAY */}

        {sidebarOpen && (
          <button
            aria-label="Close chapter sidebar"
            onClick={() => setSidebarOpen(false)}
            className="absolute inset-0 z-30 bg-black/40 lg:hidden"
          />
        )}

        {/* CHAPTER SIDEBAR */}

        {/* <aside
          className={`
            absolute inset-y-0 left-0 z-40 flex w-[290px] flex-col
            border-r border-[var(--border)]
            bg-[var(--card)] transition-transform duration-300
            lg:relative lg:z-0 lg:translate-x-0
            ${
              sidebarOpen
                ? "translate-x-0"
                : "-translate-x-full"
            }
          `}
        > */}

        {/* <aside
  className={`
    absolute inset-y-0 left-0 z-40
    flex h-full min-h-0 w-[290px] shrink-0 flex-col
    overflow-hidden
    border-r border-[var(--border)]
    bg-[var(--card)] transition-transform duration-300
    lg:relative lg:z-0 lg:translate-x-0
    ${
      sidebarOpen
        ? "translate-x-0"
        : "-translate-x-full"
    }
  `}
> */}

<aside
  // className={`
  //   absolute inset-y-0 left-0 z-40
  //   flex h-full min-h-0 w-[290px] shrink-0 flex-col
  //   overflow-hidden
  //   border-r border-[var(--border)]
  //   bg-[var(--card)] transition-transform duration-300
  //   lg:relative lg:z-0 lg:translate-x-0
  //   ${
  //     sidebarOpen
  //       ? "translate-x-0"
  //       : "-translate-x-full"
  //   }
  // `}

  className={`
  absolute inset-y-0 left-0 z-40
  flex h-full min-h-0 w-[280px] max-w-[85vw]
  shrink-0 flex-col overflow-hidden
  border-r border-[var(--border)]
  bg-[var(--card)]
  transition-transform duration-300
  lg:relative lg:z-0 lg:w-[290px] lg:max-w-none
  lg:translate-x-0
  ${
    sidebarOpen
      ? "translate-x-0"
      : "-translate-x-full"
  }
`}
>

          <div className="flex items-center justify-between border-b border-[var(--border)] p-5">

            <div>
              <div className="flex items-center gap-2">
                <BookMarked
                  size={19}
                  className="text-emerald-600"
                />

                <h2 className="font-bold">
                  Chapters
                </h2>
              </div>

              <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                {chapters.length} chapters
              </p>
            </div>

            <button
              onClick={addChapter}
              className="flex h-9 items-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              <Plus size={15} />
              Add
            </button>

          </div>

          {/* CHAPTER LIST */}

          {/* <div className="flex-1 space-y-2 overflow-y-auto p-3"> */}
{/* <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3"> */}
{/* <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain space-y-2 p-3"> */}

<div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain space-y-2 p-3">
            {chapters.map((chapter, index) => {
              const isActive =
                chapter.id === activeChapterId;

              return (
                <div
                  key={chapter.id}
                  className={`
                    group flex items-center gap-2 rounded-xl border p-3 transition
                    ${
                      isActive
                        ? "border-emerald-500/40 bg-emerald-500/10"
                        : "border-transparent hover:border-[var(--border)] hover:bg-[var(--muted)]"
                    }
                  `}
                >

                  <button
                    onClick={() => {
                      setActiveChapterId(chapter.id);
                      setSidebarOpen(false);
                    }}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >

                    <span
                      className={`
                        flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold
                        ${
                          isActive
                            ? "bg-emerald-600 text-white"
                            : "bg-[var(--muted)] text-[var(--muted-foreground)]"
                        }
                      `}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">
                        {chapter.title || "Untitled chapter"}
                      </span>

                      <span className="mt-1 block text-xs text-[var(--muted-foreground)]">
                        {countWords(chapter.content)} words
                      </span>
                    </span>

                  </button>

                  {/* CHAPTER ACTIONS */}

                  <div className="flex shrink-0 items-center gap-0.5">

                    <button
                      onClick={() => renameChapter(chapter)}
                      title="Rename chapter"
                      aria-label="Rename chapter"
                      className="rounded-lg p-2 text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                    >
                      <Pencil size={14} />
                    </button>

                    <button
                      onClick={() => deleteChapter(chapter)}
                      title="Delete chapter"
                      aria-label="Delete chapter"
                      className="rounded-lg p-2 text-[var(--muted-foreground)] hover:bg-red-500/10 hover:text-red-500"
                    >
                      <Trash2 size={14} />
                    </button>

                  </div>

                </div>
              );
            })}

            {chapters.length === 0 && (
              <div className="rounded-xl border border-dashed border-[var(--border)] p-6 text-center">

                <BookOpen
                  size={32}
                  className="mx-auto text-[var(--muted-foreground)]"
                />

                <p className="mt-3 text-sm font-semibold">
                  No chapters yet
                </p>

                <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                  Start writing your first chapter.
                </p>

                <button
                  onClick={addChapter}
                  className="mt-4 text-sm font-semibold text-emerald-600"
                >
                  + Create chapter
                </button>

              </div>
            )}

          </div>

          {/* SIDEBAR FOOTER */}

          {/* <div className="border-t border-[var(--border)] p-4"> */}
          <div className="shrink-0 border-t border-[var(--border)] p-4">
            <div className="flex items-center shrink-0 justify-between text-xs text-[var(--muted-foreground)]">
            {/* <div className="flex shrink-0 items-center justify-between border-b border-[var(--border)] p-5"> */}
              <span>Total words</span>
              <span className="font-semibold text-[var(--foreground)]">
                {totalWords.toLocaleString()}
              </span>
            </div>
          </div>

        </aside>

                {/* MAIN EDITOR AREA */}

        {/* <section className="min-h-0 min-w-0 flex-1 overflow-y-auto"> */}
        
{/* <section className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden px-3 py-4 sm:px-6 lg:px-10"> */}
    {/* <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden px-3 py-4 sm:px-6 lg:px-10"> */}
{/* <section className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 sm:px-6 lg:px-10"> */}
{/* <section className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 sm:px-6 lg:px-10"> */}
   {/* <section className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 sm:px-6 lg:px-10"> */}
   <section className="
  min-h-0 min-w-0 flex-1
  overflow-y-auto overflow-x-hidden
  bg-[var(--background)]
  px-2 py-3
  sm:px-4 sm:py-5
  lg:px-6 lg:py-6
  xl:px-10
">
   {/* <section className="min-h-0 min-w-0 flex-1  max-w-[900px] overflow-y-auto overflow-x-auto px-3 py-4 sm:px-6 lg:px-8"> */}
    {/* <section className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden px-3 py-3 sm:px-6 lg:px-10"> */}
     {/* <div className="mx-auto flex h-full min-h-0 w-full max-w-5xl flex-1 flex-col overflow-hidden"> */}
          {/* <div className="flex min-h-[700px] flex-col gap-5 overflow-visible"> */}
          <div className="min-h-0 flex-1 overflow-y-auto space-y-2 p-3">
         {/* <div className="flex min-h-[1100px] w-full flex-col gap-5 pb-8"> */}
          {/* <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-8 lg:px-12"> */}

            {/* BOOK DESCRIPTION */}



            {/* <div className="mb-10 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-7"> */}
            {/* <div className="mb-4 shrink-0  rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5"> */}
            {/* <div className="mb-4 w-full max-w-[1300px] mx-auto shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5"> */}

<div className="
  mb-4 mx-auto w-full max-w-5xl
  shrink-0 rounded-2xl
  border border-[var(--border)]
  bg-[var(--card)]
  p-3 sm:p-5 lg:p-6
">
              {/* <div className="mb-5 flex items-start gap-3"> */}
              <div className="mb-3 flex items-center gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
                  <FileText size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">
                    Book Description
                  </h2>

                  <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                    Introduce your book and tell readers what to expect.
                  </p>
                </div>

              </div>

              {/* <textarea
                value={book?.description || ""}
                onChange={(e) =>
                  updateDescription(e.target.value)
                }
                placeholder="Write something interesting about your book..."
                rows={5}
                className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 text-sm leading-7 outline-none transition placeholder:text-[var(--muted-foreground)] focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
              /> */}

              <textarea
  value={book?.description || ""}
  onChange={(e) => updateDescription(e.target.value)}
  placeholder="Write something interesting about your book..."
  rows={2}
  className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 text-sm leading-6 outline-none transition placeholder:text-[var(--muted-foreground)] focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
/>

              <div className="mt-3 flex justify-end text-xs text-[var(--muted-foreground)]">
                {countWords(book?.description || "")} words
              </div>

            </div>

                        {/* CHAPTER EDITOR */}

            {/* {activeChapter ? (
              <div className="space-y-5"> */}
              {activeChapter ? (
  // <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden">
  // <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden">
  // <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden">
    // <div className="flex flex-1 min-h-0 flex-col gap-5 overflow-hidden">
    <div className="mx-auto flex min-h-[750px] w-full max-w-5xl flex-col gap-3 sm:gap-5">
{/* <div className="flex min-h-[900px] flex-col gap-5"> */}

                {/* CHAPTER HEADER */}

                {/* <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-7"> */}
                {/* <div className="shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-5 py-3 sm:px-6"> */}
    {/* <div className="shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-7"> */}
    {/* <div className="mx-auto w-full max-w-[1300px] shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-7"> */}
                <div className="
  mx-auto w-full shrink-0
  rounded-2xl border border-[var(--border)]
  bg-[var(--card)]
  p-3 sm:p-5 lg:p-7
">
                
                  <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">

                    <BookOpen size={15} />

                    Chapter{" "}
                    {chapters.findIndex(
                      (chapter) =>
                        chapter.id === activeChapter.id
                    ) + 1}

                  </div>

                  <input
                    value={activeChapter.title}
                    onChange={(e) =>
                      updateActiveChapter({
                        title: e.target.value,
                      })
                    }
                    placeholder="Enter chapter title..."
                    className="
  w-full min-w-0 bg-transparent
  text-xl font-bold outline-none
  placeholder:text-[var(--muted-foreground)]
  sm:text-2xl lg:text-3xl
"
                    // className="w-full bg-transparent text-2xl font-bold outline-none placeholder:text-[var(--muted-foreground)] sm:text-3xl"
                  />

                  <div className="mt-3 text-xs text-[var(--muted-foreground)]">
                    {countWords(activeChapter.content)} words in this chapter
                  </div>

                </div>

                {/* RICH TEXT EDITOR */}

                {/* <div className="min-h-[650px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm">

                  <RichTextEditor
                    key={activeChapter.id}
                    content={activeChapter.content || ""}
                    onChange={(content) =>
                      updateActiveChapter({ content })
                    }
                  />

                </div> */}


{/* <div className="min-h-[750px] w-full overflow-visible"> */}
{/* <div className="min-h-[750px] mx-auto w-full max-w-[1300px] overflow-visible"> */}
<div className="
  mx-auto min-h-[650px] w-full max-w-5xl
  overflow-visible
  rounded-xl
  sm:min-h-[750px]
">
  {/* <RichTextEditor
    key={activeChapter.id}

    content={activeChapter.content || ""}
    onChange={(content) =>
      updateActiveChapter({ content })
    }
  /> */}


<RichTextEditor
  key={activeChapter.id}
  content={activeChapter.content || ""}
  onChange={(content) => {
    updateActiveChapter({ content });
  }}
  pageBorder={activeChapter.pageBorder}
  onPageBorderChange={(settings) => {
    updateActiveChapter({
      pageBorder: settings,
    });
  }}
/>

              </div>
              </div>
            ) : (
              <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] p-8 text-center">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
                  <BookOpen size={30} />
                </div>

                <h2 className="mt-5 text-xl font-bold">
                  Start your story
                </h2>

                <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--muted-foreground)]">
                  Create your first chapter and start writing your book.
                </p>

                <button
                  onClick={addChapter}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  <Plus size={17} />
                  Create first chapter
                </button>

              </div>
            )}

          </div>

        </section>

      </div>
    </main>
  );
}


export default function BookEditorPage() {
  return (
    <Suspense fallback={<div>Loading editor...</div>}>
      <BookEditorContent />
    </Suspense>
  );
}


