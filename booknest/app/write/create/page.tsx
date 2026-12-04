
// "use client";

// import { useState, type FormEvent } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import {
//   ArrowLeft,
//   BookOpen,
//   ChevronDown,
//   ImagePlus,
//   Loader2,
//   Save,
//   Sparkles,
// } from "lucide-react";

// import RichTextEditor from "@/app/components/write/RichTextEditor";

// const categories = [
//   "Fiction",
//   "Non-Fiction",
//   "Technology",
//   "Business",
//   "Finance",
//   "Education",
//   "Self-Help",
//   "Biography",
//   "Poetry",
//   "Other",
// ];

// const inputClass =
//   "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted-foreground)] focus:border-[#2f644f] focus:ring-2 focus:ring-[#2f644f]/10";

// function getPlainText(html: string) {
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

// function countWords(html: string) {
//   const text = getPlainText(html);
//   return text ? text.split(/\s+/).length : 0;
// }

// export default function CreateBookPage() {
//   const router = useRouter();

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [category, setCategory] = useState("");
//   const [language, setLanguage] = useState("English");
//   const [coverUrl, setCoverUrl] = useState("");

//   const [chapterTitle, setChapterTitle] = useState("Chapter 1");
//   const [content, setContent] = useState("");

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   async function handleSubmit(e: FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     setError("");

//     if (!title.trim()) {
//       setError("Please enter your book title.");
//       return;
//     }

//     if (!category) {
//       setError("Please select a category.");
//       return;
//     }

//     if (!chapterTitle.trim() || !getPlainText(content)) {
//       setError("Add a chapter title and start writing your book.");
//       return;
//     }

//     setLoading(true);

//     try {
//       // Step 1: Create the book
//       const createResponse = await fetch("/api/write/books", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         credentials: "same-origin",
//         body: JSON.stringify({
//           title: title.trim(),
//           description: description.trim(),
//           category,
//           coverUrl: coverUrl.trim(),
//           language,
//         }),
//       });

//       const createData = await createResponse.json();

//       if (
//         !createResponse.ok ||
//         !createData.success ||
//         !createData.book?.id
//       ) {
//         throw new Error(
//           createData.message || "Unable to create book."
//         );
//       }

//       const bookId = createData.book.id;

//       // Step 2: Save the first chapter
//       const chapter = {
//         id: crypto.randomUUID(),
//         title: chapterTitle.trim(),
//         content,
//         order: 0,
//         updatedAt: new Date().toISOString(),
//       };

//       const saveResponse = await fetch(
//         `/api/write/books/${encodeURIComponent(bookId)}`,
//         {
//           method: "PATCH",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           credentials: "same-origin",
//           body: JSON.stringify({
//             chapters: [chapter],
//             chaptersCount: 1,
//           }),
//         }
//       );

//       const saveData = await saveResponse.json();

//       if (!saveResponse.ok || !saveData.success) {
//         throw new Error(
//           "Your book was created, but the first chapter could not be saved. Open it from My Writing and try again."
//         );
//       }

//       // Step 3: Open the book editor
//       router.push(`/write/${bookId}/edit`);
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
//       {/* Top navigation */}
//       <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-xl">
//         <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
//           <Link
//             href="/write"
//             className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] transition hover:text-[#2f644f] dark:hover:text-[#8bbca7]"
//           >
//             <ArrowLeft size={17} />
//             <span className="hidden sm:inline">
//               Writing dashboard
//             </span>
//             <span className="sm:hidden">Back</span>
//           </Link>

//           <div className="flex items-center gap-2 text-sm font-semibold">
//             <BookOpen
//               size={18}
//               className="text-[#2f644f] dark:text-[#8bbca7]"
//             />
//             BookNest

//             <span className="hidden rounded-full bg-[var(--muted)] px-2 py-1 text-xs font-normal text-[var(--muted-foreground)] sm:inline">
//               New book
//             </span>
//           </div>

//           <span className="text-xs text-[var(--muted-foreground)]">
//             Draft
//           </span>
//         </div>
//       </header>

//       <form onSubmit={handleSubmit}>
//         <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-10">
//           {/* Page heading */}
//           <div className="mb-8">
//             <p className="text-xs font-semibold tracking-[0.18em] text-[#2f644f] dark:text-[#8bbca7]">
//               YOUR NEXT STORY
//             </p>

//             <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
//               Start writing
//             </h1>

//             <p className="mt-2 max-w-xl text-sm text-[var(--muted-foreground)]">
//               Set up your book and start writing your first chapter
//               in one place.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
//             {/* Writing area */}
//             <section className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm">
//               <div className="border-b border-[var(--border)] px-5 py-4 sm:px-8">
//                 <div className="flex items-center gap-2 text-xs font-medium text-[var(--muted-foreground)]">
//                   <span className="h-2 w-2 rounded-full bg-[#2f644f]" />
//                   CHAPTER EDITOR
//                 </div>
//               </div>

//               <div className="px-5 py-6 sm:px-8 sm:py-10">
//                 {/* Book title */}
//                 <input
//                   value={title}
//                   onChange={(e) => setTitle(e.target.value)}
//                   placeholder="Your book title..."
//                   maxLength={120}
//                   required
//                   className="w-full border-0 bg-transparent text-3xl font-semibold tracking-tight text-[var(--foreground)] outline-none placeholder:text-[var(--muted-foreground)]/50 sm:text-4xl"
//                 />

//                 {/* Book description */}
//                 <textarea
//                   value={description}
//                   onChange={(e) => setDescription(e.target.value)}
//                   placeholder="Write a short description of your book..."
//                   rows={2}
//                   maxLength={2000}
//                   className="mt-4 w-full resize-y border-0 bg-transparent text-sm leading-6 text-[var(--muted-foreground)] outline-none placeholder:text-[var(--muted-foreground)]/60"
//                 />

//                 <div className="my-7 h-px bg-[var(--border)]" />

//                 {/* Chapter title */}
//                 <input
//                   value={chapterTitle}
//                   onChange={(e) => setChapterTitle(e.target.value)}
//                   placeholder="Chapter title"
//                   maxLength={200}
//                   required
//                   className="w-full border-0 bg-transparent text-xl font-semibold text-[var(--foreground)] outline-none placeholder:text-[var(--muted-foreground)]/50"
//                 />

//                 {/* Rich text editor */}
//                 <div className="mt-6">
//                   <RichTextEditor
//                     content={content}
//                     onChange={setContent}
//                   />
//                 </div>

//                 {/* Word count */}
//                 <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs text-[var(--muted-foreground)]">
//                   <span>{countWords(content)} words</span>
//                   <span>Chapter 1</span>
//                 </div>
//               </div>
//             </section>

//             {/* Book settings */}
//             <aside className="space-y-5">
//               {/* Settings */}
//               <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
//                 <h2 className="text-sm font-semibold">
//                   Book settings
//                 </h2>

//                 <div className="mt-5 space-y-4">
//                   {/* Category */}
//                   <div>
//                     <label className="mb-2 block text-xs font-medium text-[var(--muted-foreground)]">
//                       Category
//                     </label>

//                     <div className="relative">
//                       <select
//                         value={category}
//                         onChange={(e) => setCategory(e.target.value)}
//                         required
//                         className={`${inputClass} appearance-none pr-10`}
//                       >
//                         <option value="">Choose category</option>

//                         {categories.map((item) => (
//                           <option key={item} value={item}>
//                             {item}
//                           </option>
//                         ))}
//                       </select>

//                       <ChevronDown
//                         size={16}
//                         className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
//                       />
//                     </div>
//                   </div>

//                   {/* Language */}
//                   <div>
//                     <label className="mb-2 block text-xs font-medium text-[var(--muted-foreground)]">
//                       Language
//                     </label>

//                     <select
//                       value={language}
//                       onChange={(e) => setLanguage(e.target.value)}
//                       className={inputClass}
//                     >
//                       <option>English</option>
//                       <option>Hindi</option>
//                       <option>Hinglish</option>
//                       <option>Other</option>
//                     </select>
//                   </div>
//                 </div>
//               </section>

//               {/* Cover */}
//               <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
//                 <h2 className="text-sm font-semibold">
//                   Book cover
//                 </h2>

//                 <div className="mt-4 flex aspect-[3/4] items-center justify-center overflow-hidden rounded-xl border border-dashed border-[var(--border)] bg-[var(--muted)]">
//                   {coverUrl ? (
//                     <img
//                       src={coverUrl}
//                       alt="Book cover preview"
//                       className="h-full w-full object-cover"
//                     />
//                   ) : (
//                     <div className="px-5 text-center">
//                       <ImagePlus
//                         size={30}
//                         className="mx-auto text-[var(--muted-foreground)]"
//                       />

//                       <p className="mt-3 text-sm font-medium">
//                         Add your cover
//                       </p>

//                       <p className="mt-1 text-xs text-[var(--muted-foreground)]">
//                         Paste an image URL below
//                       </p>
//                     </div>
//                   )}
//                 </div>

//                 <input
//                   type="url"
//                   value={coverUrl}
//                   onChange={(e) => setCoverUrl(e.target.value)}
//                   placeholder="https://image-url..."
//                   className={`${inputClass} mt-4`}
//                 />
//               </section>

//               {/* Draft information */}
//               <section className="rounded-2xl border border-[#2f644f]/20 bg-[#2f644f]/5 p-5 dark:bg-[#2f644f]/10">
//                 <div className="flex items-center gap-2 text-[#2f644f] dark:text-[#8bbca7]">
//                   <Sparkles size={17} />

//                   <p className="text-sm font-semibold">
//                     Your book starts as a draft
//                   </p>
//                 </div>

//                 <p className="mt-2 text-xs leading-5 text-[var(--muted-foreground)]">
//                   You can keep writing, add chapters and submit
//                   your book for review when it is ready.
//                 </p>
//               </section>
//             </aside>
//           </div>

//           {/* Error message */}
//           {error && (
//             <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">
//               {error}
//             </div>
//           )}

//           {/* Bottom actions */}
//           <div className="mt-6 flex flex-col-reverse justify-between gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center">
//             <p className="text-xs text-[var(--muted-foreground)]">
//               Your book and first chapter will be saved to your account.
//             </p>

//             <button
//               type="submit"
//               disabled={loading}
//               className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#2f644f] px-6 text-sm font-semibold text-white transition hover:bg-[#254f3e] disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {loading ? (
//                 <Loader2 size={17} className="animate-spin" />
//               ) : (
//                 <Save size={17} />
//               )}

//               {loading
//                 ? "Creating your book..."
//                 : "Create Book & Start Writing"}
//             </button>
//           </div>
//         </div>
//       </form>
//     </main>
//   );
// }




/// error code

// "use client";

// import { useCallback, useEffect, useMemo, useState } from "react";
// import { useParams, useRouter } from "next/navigation";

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

// export default function EditBookPage() {
//   const params = useParams();
//   const router = useRouter();
//   const bookId = String(params.id);


//   const [book, setBook] = useState<Book | null>(null);
//   const [chapters, setChapters] = useState<Chapter[]>([]);
//   const [activeChapterId, setActiveChapterId] = useState<string | null>(null);

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [saved, setSaved] = useState(false);
//   const [error, setError] = useState("");

//   const activeChapter = useMemo(
//     () => chapters.find((chapter) => chapter.id === activeChapterId) ?? null,
//     [chapters, activeChapterId]
//   );

//   // Fetch book data
//   useEffect(() => {
//     let cancelled = false;

//     async function loadBook() {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await fetch(`/api/write/books/${bookId}`, {
//           credentials: "same-origin",
//         });
 

//         const data = await response.json();

//         if (!response.ok || !data.success) {
//           throw new Error(data.message || "Could not load book.");
//         }

//         if (cancelled) return;

//         const loadedBook: Book = data.book;

//         const loadedChapters = Array.isArray(loadedBook.chapters)
//           ? loadedBook.chapters
//           : [];

//         setBook(loadedBook);
//         setChapters(loadedChapters);
//         setActiveChapterId(loadedChapters[0]?.id ?? null);
//       } catch (err) {
//         if (!cancelled) {
//           setError(
//             err instanceof Error ? err.message : "Something went wrong."
//           );
//         }
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     }

//     loadBook();

//     return () => {
//       cancelled = true;
//     };
//   }, [bookId]);

// //   useEffect(() => {
// //   if (!bookId) return;

// //   let cancelled = false;

// //   async function loadBook() {
// //     try {
// //       setLoading(true);
// //       setError("");

// //       const response = await fetch(
// //         `/api/write/books/${encodeURIComponent(bookId)}`,
// //         {
// //           method: "GET",
// //           credentials: "same-origin",
// //           cache: "no-store",
// //           headers: {
// //             Accept: "application/json",
// //           },
// //         }
// //       );

// //       const data = await response.json();

// //       console.log("Book ID:", bookId);
// //       console.log("API Status:", response.status);
// //       console.log("API Response:", data);

// //       if (!response.ok) {
// //         throw new Error(
// //           data.message || `API Error: ${response.status}`
// //         );
// //       }

// //       if (!data.success || !data.book) {
// //         throw new Error(data.message || "Book data not found.");
// //       }

// //       if (cancelled) return;

// //       const loadedBook: Book = data.book;

// //       const loadedChapters = Array.isArray(loadedBook.chapters)
// //         ? loadedBook.chapters
// //         : [];

// //       setBook(loadedBook);
// //       setChapters(loadedChapters);
// //       setActiveChapterId(loadedChapters[0]?.id ?? null);

// //     } catch (err) {
// //       console.error("Load Book Error:", err);

// //       if (!cancelled) {
// //         setError(
// //           err instanceof Error
// //             ? err.message
// //             : "Unable to load book."
// //         );

// //         setBook(null);
// //       }
// //     } finally {
// //       if (!cancelled) {
// //         setLoading(false);
// //       }
// //     }
// //   }

// //   loadBook();

// //   return () => {
// //     cancelled = true;
// //   };

// // }, [bookId]);


//   const updateBook = useCallback((updates: Partial<Book>) => {
//     setBook((current) => (current ? { ...current, ...updates } : current));
//     setSaved(false);
//   }, []);

//   const updateChapter = useCallback(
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

//   function addChapter() {
//     const chapter: Chapter = {
//       id: crypto.randomUUID(),
//       title: `Chapter ${chapters.length + 1}`,
//       content: "",
//       order: chapters.length + 1,
//       updatedAt: new Date().toISOString(),
//     };

//     setChapters((current) => [...current, chapter]);
//     setActiveChapterId(chapter.id);
//     setSaved(false);
//   }

//   function renameChapter(chapter: Chapter) {
//     const title = window.prompt("Chapter title", chapter.title);

//     if (!title?.trim()) return;

//     setChapters((current) =>
//       current.map((item) =>
//         item.id === chapter.id ? { ...item, title: title.trim() } : item
//       )
//     );

//     setSaved(false);
//   }

//   function deleteChapter(chapter: Chapter) {
//     if (!window.confirm(`Delete "${chapter.title}"?`)) return;

//     const remaining = chapters
//       .filter((item) => item.id !== chapter.id)
//       .map((item, index) => ({ ...item, order: index + 1 }));

//     setChapters(remaining);

//     if (activeChapterId === chapter.id) {
//       setActiveChapterId(remaining[0]?.id ?? null);
//     }

//     setSaved(false);
//   }

//   async function saveBook() {
//     if (!book) return;

//     try {
//       setSaving(true);
//       setError("");

//       const normalizedChapters = chapters.map((chapter, index) => ({
//         ...chapter,
//         order: index + 1,
//         updatedAt: chapter.updatedAt || new Date().toISOString(),
//       }));

//       const response = await fetch(`/api/write/books/${bookId}`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         credentials: "same-origin",
//         body: JSON.stringify({
//           title: book.title,
//           description: book.description || "",
//           chapters: normalizedChapters,
//           chaptersCount: normalizedChapters.length,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok || !data.success) {
//         throw new Error(data.message || "Could not save book.");
//       }

//       setChapters(normalizedChapters);
//       setSaved(true);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Save failed.");
//     } finally {
//       setSaving(false);
//     }
//   }

//   if (loading) {
//     return (
//       <main className="min-h-screen bg-[var(--background)] p-6 text-[var(--foreground)]">
//         <div className="mx-auto max-w-6xl animate-pulse">
//           <div className="mb-6 h-8 w-48 rounded-lg bg-[var(--muted)]" />
//           <div className="h-[65vh] rounded-2xl border border-[var(--border)] bg-[var(--card)]" />
//         </div>
//       </main>
//     );
//   }

//   if (!book) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[var(--background)] p-6 text-[var(--foreground)]">
//         <div className="text-center">
//           <h1 className="text-xl font-semibold">Book not found</h1>
//           <p className="mt-2 text-sm text-[var(--muted-foreground)]">
//             {error || "This book may have been deleted."}
//           </p>
//           <button
//             onClick={() => router.push("/write")}
//             className="mt-5 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600"
//           >
//             Back to My Books
//           </button>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
//       {/* Header */}
//       <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur">
//         <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
//           <div className="flex min-w-0 items-center gap-3">
//             <button
//               onClick={() => router.push("/write")}
//               className="rounded-xl border border-[var(--border)] px-3 py-2 hover:bg-[var(--muted)]"
//               aria-label="Back to books"
//             >
//               ←
//             </button>

//             <div className="min-w-0">
//               <input
//                 value={book.title}
//                 onChange={(e) => updateBook({ title: e.target.value })}
//                 placeholder="Untitled book"
//                 className="w-full max-w-[260px] truncate bg-transparent text-base font-semibold outline-none sm:text-lg"
//               />
//               <p className="text-xs text-[var(--muted-foreground)]">
//                 {saved ? "All changes saved" : "Unsaved changes"}
//               </p>
//             </div>
//           </div>

//           <button
//             onClick={saveBook}
//             disabled={saving}
//             className="shrink-0 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
//           >
//             {saving ? "Saving..." : "Save"}
//           </button>
//         </div>
//       </header>

//       {error && (
//         <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
//           <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
//             {error}
//           </div>
//         </div>
//       )}

//       <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)]">
//         {/* Chapter panel */}
//         <aside className="border-b border-[var(--border)] lg:min-h-[calc(100vh-65px)] lg:border-b-0 lg:border-r">
//           <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-4">
//             <div>
//               <h2 className="font-semibold">Chapters</h2>
//               <p className="mt-1 text-xs text-[var(--muted-foreground)]">
//                 {chapters.length} chapters
//               </p>
//             </div>

//             <button
//               onClick={addChapter}
//               className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm hover:bg-[var(--muted)]"
//             >
//               + Add
//             </button>
//           </div>

//           <div className="flex gap-2 overflow-x-auto px-4 pb-4 sm:px-6 lg:flex-col lg:overflow-visible lg:px-3">
//             {chapters.map((chapter, index) => (
//               <div
//                 key={chapter.id}
//                 className={`flex min-w-[210px] items-center gap-2 rounded-xl border p-3 lg:min-w-0 ${
//                   chapter.id === activeChapterId
//                     ? "border-orange-500/50 bg-orange-500/10"
//                     : "border-[var(--border)] hover:bg-[var(--muted)]"
//                 }`}
//               >
//                 <button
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

//                 <button
//                   onClick={() => renameChapter(chapter)}
//                   className="rounded-lg p-1.5 text-sm text-[var(--muted-foreground)] hover:bg-[var(--muted)]"
//                   title="Rename chapter"
//                 >
//                   ✎
//                 </button>

//                 <button
//                   onClick={() => deleteChapter(chapter)}
//                   className="rounded-lg p-1.5 text-sm text-[var(--muted-foreground)] hover:bg-red-500/10 hover:text-red-500"
//                   title="Delete chapter"
//                 >
//                   ×
//                 </button>
//               </div>
//             ))}

//             {chapters.length === 0 && (
//               <div className="rounded-xl border border-dashed border-[var(--border)] p-5 text-center">
//                 <p className="text-sm text-[var(--muted-foreground)]">
//                   No chapters yet.
//                 </p>
//                 <button
//                   onClick={addChapter}
//                   className="mt-3 text-sm font-semibold text-orange-500"
//                 >
//                   Create first chapter
//                 </button>
//               </div>
//             )}
//           </div>
//         </aside>

//         {/* Writing area */}
//         <section className="min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
//           {/* Book description */}
//           <div className="mx-auto mb-8 max-w-4xl">
//             <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
//               Book description
//             </label>
//             <textarea
//               value={book.description || ""}
//               onChange={(e) => updateBook({ description: e.target.value })}
//               placeholder="Write a short description about your book..."
//               rows={2}
//               className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--card)] p-3 text-sm outline-none focus:border-orange-500"
//             />
//           </div>

//           {activeChapter ? (
//             <div className="mx-auto max-w-4xl">
//               <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-orange-500">
//                 Chapter{" "}
//                 {chapters.findIndex((c) => c.id === activeChapter.id) + 1}
//               </p>

//               <input
//                 value={activeChapter.title}
//                 onChange={(e) => updateChapter({ title: e.target.value })}
//                 placeholder="Chapter title"
//                 className="mb-6 w-full bg-transparent text-3xl font-bold tracking-tight outline-none placeholder:text-[var(--muted-foreground)] sm:text-4xl"
//               />

//               <textarea
//                 value={activeChapter.content}
//                 onChange={(e) => updateChapter({ content: e.target.value })}
//                 placeholder="Start writing your chapter..."
//                 className="min-h-[55vh] w-full resize-y bg-transparent text-base leading-8 outline-none placeholder:text-[var(--muted-foreground)] sm:text-lg"
//               />

//               <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted-foreground)]">
//                 <span>
//                   {activeChapter.content.trim()
//                     ? activeChapter.content.trim().split(/\s+/).length
//                     : 0}{" "}
//                   words
//                 </span>
//                 <span>Click Save to store your changes</span>
//               </div>
//             </div>
//           ) : (
//             <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
//               <h2 className="text-xl font-semibold">Start writing your book</h2>
//               <p className="mt-2 text-sm text-[var(--muted-foreground)]">
//                 Add your first chapter to begin.
//               </p>
//               <button
//                 onClick={addChapter}
//                 className="mt-5 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600"
//               >
//                 Add Chapter
//               </button>
//             </div>
//           )}
//         </section>
//       </div>
//     </main>
//   );
// }




// "use client";

// import { useState, type FormEvent } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import {
//   ArrowLeft,
//   BookOpen,
//   ChevronDown,
//   ImagePlus,
//   Loader2,
//   Save,
//   Sparkles,
// } from "lucide-react";

// const categories = [
//   "Fiction",
//   "Non-Fiction",
//   "Self-Help",
//   "Business",
//   "Finance",
//   "Technology",
//   "Education",
//   "Biography",
//   "Romance",
//   "Mystery",
//   "Fantasy",
//   "Other",
// ];

// const languages = ["English", "Hindi", "Hinglish", "Other"];

// const inputClass =
//   "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted-foreground)] focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10";

// export default function CreateBookPage() {
//   const router = useRouter();

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [category, setCategory] = useState("");
//   const [language, setLanguage] = useState("English");
//   const [coverUrl, setCoverUrl] = useState("");

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [coverError, setCoverError] = useState(false);

//   async function handleSubmit(e: FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     setError("");

//     if (!title.trim()) {
//       setError("Please enter your book title.");
//       return;
//     }

//     if (!category) {
//       setError("Please select a book category.");
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await fetch("/api/write/books", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         credentials: "same-origin",
//         body: JSON.stringify({
//           title: title.trim(),
//           description: description.trim(),
//           category,
//           language,
//           coverUrl: coverUrl.trim(),
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok || !data.success || !data.book?.id) {
//         throw new Error(data.message || "Unable to create your book.");
//       }

//       const bookId = data.book.id;

//       router.push(`/write/${encodeURIComponent(bookId)}/edit`);
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-200">
//       <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
//         {/* Header */}
//         <header className="mb-8">
//           <div className="mb-6">
//             <Link
//               href="/write/my-books"
//               className="inline-flex min-h-10 items-center gap-2 rounded-lg text-sm text-[var(--muted-foreground)] transition hover:text-orange-500"
//             >
//               <ArrowLeft size={17} />
//               <span>My Writing</span>
//             </Link>
//           </div>

//           <div className="flex items-start gap-3 sm:gap-4">
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500 sm:h-14 sm:w-14">
//               <BookOpen size={25} />
//             </div>

//             <div className="min-w-0">
//               <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
//                 Create a new book
//               </h1>

//               <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted-foreground)] sm:text-base">
//                 Bring your ideas to life. Add your book details and create a
//                 space for your next story.
//               </p>
//             </div>
//           </div>
//         </header>

//         <form onSubmit={handleSubmit}>
//           <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-7">
//             {/* Book details */}
//             <section className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:p-7">
//               <div className="mb-6">
//                 <h2 className="text-lg font-semibold sm:text-xl">
//                   Book details
//                 </h2>

//                 <p className="mt-1 text-sm text-[var(--muted-foreground)]">
//                   Tell readers what your book is about.
//                 </p>
//               </div>

//               <div className="space-y-5">
//                 {/* Title */}
//                 <div>
//                   <label
//                     htmlFor="book-title"
//                     className="mb-2 block text-sm font-medium"
//                   >
//                     Book title <span className="text-orange-500">*</span>
//                   </label>

//                   <input
//                     id="book-title"
//                     value={title}
//                     onChange={(e) => setTitle(e.target.value)}
//                     placeholder="Enter your book title"
//                     maxLength={150}
//                     required
//                     className={inputClass}
//                   />

//                   <p className="mt-2 text-right text-xs text-[var(--muted-foreground)]">
//                     {title.length}/150
//                   </p>
//                 </div>

//                 {/* Description */}
//                 <div>
//                   <label
//                     htmlFor="book-description"
//                     className="mb-2 block text-sm font-medium"
//                   >
//                     Description
//                   </label>

//                   <textarea
//                     id="book-description"
//                     value={description}
//                     onChange={(e) => setDescription(e.target.value)}
//                     placeholder="Write a short description of your book..."
//                     rows={5}
//                     maxLength={2000}
//                     className={`${inputClass} resize-y leading-6`}
//                   />

//                   <p className="mt-2 text-xs text-[var(--muted-foreground)]">
//                     {description.length}/2000 characters
//                   </p>
//                 </div>

//                 {/* Category */}
//                 <div>
//                   <label
//                     htmlFor="book-category"
//                     className="mb-2 block text-sm font-medium"
//                   >
//                     Category <span className="text-orange-500">*</span>
//                   </label>

//                   <div className="relative">
//                     <select
//                       id="book-category"
//                       value={category}
//                       onChange={(e) => setCategory(e.target.value)}
//                       required
//                       className={`${inputClass} appearance-none pr-10`}
//                     >
//                       <option value="">Select a category</option>

//                       {categories.map((item) => (
//                         <option key={item} value={item}>
//                           {item}
//                         </option>
//                       ))}
//                     </select>

//                     <ChevronDown
//                       size={16}
//                       className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
//                     />
//                   </div>
//                 </div>

//                 {/* Language */}
//                 <div>
//                   <label
//                     htmlFor="book-language"
//                     className="mb-2 block text-sm font-medium"
//                   >
//                     Language
//                   </label>

//                   <div className="relative">
//                     <select
//                       id="book-language"
//                       value={language}
//                       onChange={(e) => setLanguage(e.target.value)}
//                       className={`${inputClass} appearance-none pr-10`}
//                     >
//                       {languages.map((item) => (
//                         <option key={item} value={item}>
//                           {item}
//                         </option>
//                       ))}
//                     </select>

//                     <ChevronDown
//                       size={16}
//                       className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </section>

//             {/* Cover and tips */}
//             <aside className="flex min-w-0 flex-col gap-5">
//               {/* Cover image */}
//               <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
//                 <h2 className="text-base font-semibold">Book cover</h2>

//                 <p className="mt-1 text-sm text-[var(--muted-foreground)]">
//                   Add a cover image for your book.
//                 </p>

//                 <div className="mt-5">
//                   <div className="relative mx-auto aspect-[3/4] w-full max-w-[210px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)]">
//                     {coverUrl.trim() && !coverError ? (
//                       <img
//                         src={coverUrl}
//                         alt="Book cover preview"
//                         className="h-full w-full object-cover"
//                         onError={() => setCoverError(true)}
//                       />
//                     ) : (
//                       <div className="flex h-full flex-col items-center justify-center gap-3 text-[var(--muted-foreground)]">
//                         <ImagePlus size={32} />

//                         <span className="text-xs">
//                           {coverError ? "Image unavailable" : "Cover preview"}
//                         </span>
//                       </div>
//                     )}
//                   </div>

//                   <div className="mt-4">
//                     <label
//                       htmlFor="cover-url"
//                       className="mb-2 block text-sm font-medium"
//                     >
//                       Cover image URL
//                     </label>

//                     <input
//                       id="cover-url"
//                       type="url"
//                       value={coverUrl}
//                       onChange={(e) => {
//                         setCoverUrl(e.target.value);
//                         setCoverError(false);
//                       }}
//                       placeholder="https://example.com/cover.jpg"
//                       className={`${inputClass} px-3`}
//                     />
//                   </div>
//                 </div>
//               </section>

//               {/* Writing journey */}
//               <section className="rounded-2xl border border-orange-500/20 bg-orange-500/[0.06] p-5 sm:p-6">
//                 <div className="flex items-center gap-2 text-orange-500">
//                   <Sparkles size={18} />

//                   <h3 className="text-sm font-semibold">
//                     Your writing journey
//                   </h3>
//                 </div>

//                 <p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)]">
//                   After creating your book, you can open the editor to write
//                   chapters, continue your draft, and organize your content.
//                 </p>
//               </section>
//             </aside>
//           </div>

//           {/* Error message */}
//           {error && (
//             <div
//               role="alert"
//               className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500"
//             >
//               {error}
//             </div>
//           )}

//           {/* Footer actions */}
//           <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
//             <Link
//               href="/write/my-books"
//               className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-medium text-[var(--muted-foreground)] transition hover:bg-[var(--muted)]"
//             >
//               Cancel
//             </Link>

//             <button
//               type="submit"
//               disabled={loading}
//               className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-60 sm:min-w-[220px]"
//             >
//               {loading ? (
//                 <>
//                   <Loader2 size={17} className="animate-spin" />
//                   Creating book...
//                 </>
//               ) : (
//                 <>
//                   <Save size={17} />
//                   Create Book & Start Writing
//                 </>
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </main>
//   );
// }





// "use client";

// // import { useState, type FormEvent } from "react";
// import { useState,useEffect, type FormEvent } from "react";
// import { useRouter } from "next/navigation";
// import { useSearchParams } from "next/navigation";

// import {
//   BookOpen,
//   UserRound,
//   PenLine,
//   BookCheck,
//   ChevronLeft,
//   ChevronRight,
//   ImagePlus,
//   Loader2,
//   Save,
//   Sparkles,
//   X,
// } from "lucide-react";

// // Book form type
// type BookForm = {
//   title: string;
//   subtitle: string;
//   description: string;
//   synopsis: string;
//   category: string;
//   subcategory: string;
//   genre: string[];
//   tags: string[];
//   language: string;
//   coverUrl: string;

//   authorName: string;
//   coAuthor: string;
//   targetAudience: string;
//   ageGroup: string;

//   writingStyle: string;
//   pointOfView: string;
//   estimatedWordCount: number;
//   mainCharacters: string;
//   bookOutline: string;

//   seriesName: string;
//   seriesNumber: number;
//   isbn: string;
//   publisher: string;
//   publicationDate: string;
//   copyright: string;
//   visibility: string;
// };

// // Categories
// const categories = [
//   "Fiction",
//   "Non-Fiction",
//   "Self-Help",
//   "Business",
//   "Finance",
//   "Technology",
//   "Education",
//   "Biography",
//   "Romance",
//   "Mystery",
//   "Fantasy",
//   "Science Fiction",
//   "Poetry",
//   "History",
//   "Other",
// ];

// // Languages
// const languages = [
//   "English",
//   "Hindi",
//   "Hinglish",
//   "Bengali",
//   "Tamil",
//   "Telugu",
//   "Marathi",
//   "Other",
// ];

// // Target audience
// const audiences = [
//   "Children",
//   "Young Adults",
//   "Adults",
//   "General Audience",
//   "Professionals",
//   "Students",
// ];

// // Writing styles
// const writingStyles = [
//   "Simple",
//   "Descriptive",
//   "Academic",
//   "Conversational",
//   "Poetic",
//   "Formal",
//   "Narrative",
// ];

// // Point of view
// const pointsOfView = [
//   "First Person",
//   "Second Person",
//   "Third Person",
// ];

// // CSS
// const inputClass =
//   "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm outline-none focus:border-orange-500";

// const labelClass =
//   "mb-2 block text-sm font-medium";
  
// function TextField({
//   label,
//   value,
//   onChange,
//   placeholder,
//   type = "text",
//   maxLength,
// }: {
//   label: string;
//   value: string | number;
//   onChange: (value: string) => void;
//   placeholder?: string;
//   type?: string;
//   maxLength?: number;
// }) {
//   return (
//     <div>
//       <label className={labelClass}>{label}</label>

//       <input
//         type={type}
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         placeholder={placeholder}
//         maxLength={maxLength}
//         className={inputClass}
//       />
//     </div>
//   );
// }

// function SelectField({
//   label,
//   value,
//   options,
//   onChange,
// }: {
//   label: string;
//   value: string;
//   options: string[];
//   onChange: (value: string) => void;
// }) {
//   return (
//     <div>
//       <label className={labelClass}>{label}</label>

//       <select
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         className={inputClass}
//       >
//         <option value="">Select {label}</option>

//         {options.map((option) => (
//           <option key={option} value={option}>
//             {option}
//           </option>
//         ))}
//       </select>
//     </div>
//   );
// }

// function TextAreaField({
//   label,
//   value,
//   onChange,
//   placeholder,
//   rows = 4,
// }: {
//   label: string;
//   value: string;
//   onChange: (value: string) => void;
//   placeholder?: string;
//   rows?: number;
// }) {
//   return (
//     <div>
//       <label className={labelClass}>{label}</label>

//       <textarea
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         placeholder={placeholder}
//         rows={rows}
//         className={`${inputClass} resize-y leading-6`}
//       />
//     </div>
//   );
// }

// export default function CreateBookPage() {
//   const searchParams = useSearchParams();

// const bookId = searchParams.get("id");

// const isEditing = Boolean(bookId);
//   const router = useRouter();

//   const [step, setStep] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [coverError, setCoverError] = useState(false);
//   const [tagInput, setTagInput] = useState("");

//   const [form, setForm] = useState<BookForm>({
//     title: "",
//     subtitle: "",
//     description: "",
//     synopsis: "",
//     category: "",
//     subcategory: "",
//     genre: [],
//     tags: [],
//     language: "English",
//     coverUrl: "",

//     authorName: "",
//     coAuthor: "",
//     targetAudience: "General Audience",
//     ageGroup: "",

//     writingStyle: "Simple",
//     pointOfView: "Third Person",
//     estimatedWordCount: 50000,
//     mainCharacters: "",
//     bookOutline: "",

//     seriesName: "",
//     seriesNumber: 1,
//     isbn: "",
//     publisher: "",
//     publicationDate: "",
//     copyright: "",
//     visibility: "private",
//   });

//   // Update form
//   function update<K extends keyof BookForm>(
//     key: K,
//     value: BookForm[K]
//   ) {
//     setForm((previous) => ({
//       ...previous,
//       [key]: value,
//     }));
//   }

//   // Navigation steps
//   const steps = [
//     { title: "Basic Details", icon: BookOpen },
//     { title: "Author Details", icon: UserRound },
//     { title: "Writing Details", icon: PenLine },
//     { title: "Publishing Details", icon: BookCheck },
//   ];

//   // Add tag
//   function addTag() {
//     const tag = tagInput.trim();

//     if (!tag) return;

//     if (!form.tags.includes(tag)) {
//       update("tags", [...form.tags, tag]);
//     }

//     setTagInput("");
//   }

//   // Remove tag
//   function removeTag(tag: string) {
//     update(
//       "tags",
//       form.tags.filter((item) => item !== tag)
//     );
//   }

//   // Jump to any section
//   function goToStep(index: number) {
//     setError("");
//     setStep(index);
//   }

//   // Next section
//   // function nextStep() {
//   //   setError("");

//   //   if (step === 0) {
//   //     if (!form.title.trim()) {
//   //       setError("Please enter your book title.");
//   //       return;
//   //     }

//   //     if (!form.category) {
//   //       setError("Please select a category.");
//   //       return;
//   //     }
//   //   }

//   //   setStep((current) => Math.min(current + 1, 3));
//   // }

//   function nextStep() {
//   setError("");

//   if (step === 0) {
//     if (!form.title.trim()) {
//       setError("Please enter your book title.");
//       return;
//     }

//     if (!form.category) {
//       setError("Please select a category.");
//       return;
//     }
//   }

//   setStep((current) => Math.min(current + 1, 3));
// }

//   // Previous section
//   function previousStep() {
//     setError("");
//     setStep((current) => Math.max(current - 1, 0));
//   }

// //   async function handleSubmit(e: FormEvent<HTMLFormElement>) {
// //     e.preventDefault();
// //     setError("");

// //     if (!form.title.trim() || !form.category) {
// //       setError("Book title and category are required.");
// //       setStep(0);
// //       return;
// //     }

// //     setLoading(true);

// //     try {
// //       // const response = await fetch("/api/write/books", {
// //       //   method: "POST",
// //       //   headers: {
// //       //     "Content-Type": "application/json",
// //       //   },
// //       //   credentials: "same-origin",
// //       //   body: JSON.stringify(form),
// //       // });

// //       const response = await fetch(
// //   isEditing
// //     ? `/api/write/books/${bookId}`
// //     : "/api/write/books",
// //   {
// //     method: isEditing ? "PATCH" : "POST",
// //     headers: {
// //       "Content-Type": "application/json",
// //     },
// //     credentials: "same-origin",
// //     body: JSON.stringify(form),
// //   }
// // );
// // // router.push("/write");
// // // router.refresh();

// //       const data = await response.json();

// //       if (!response.ok || !data.success || !data.book?.id) {
// //         throw new Error(
// //           data.message || "Unable to create book."
// //         );
// //       }

// //       router.push(
// //         `/write/${encodeURIComponent(data.book.id)}/edit`
// //       );
// //     } catch (err) {
// //       setError(
// //         err instanceof Error
// //           ? err.message
// //           : "Something went wrong."
// //       );
// //     } finally {
// //       setLoading(false);
// //     }
// //   }



// // async function handleSubmit(e: FormEvent<HTMLFormElement>) {
// //   e.preventDefault();
// //   setError("");

// //   if (!form.title.trim() || !form.category) {
// //     setError("Book title and category are required.");
// //     setStep(0);
// //     return;
// //   }

// //   setLoading(true);

// //   try {
// //     const response = await fetch(
// //       isEditing
// //         ? `/api/write/books/${encodeURIComponent(bookId!)}`
// //         : "/api/write/books",
// //       {
// //         method: isEditing ? "PATCH" : "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //         credentials: "same-origin",
// //         body: JSON.stringify(form),
// //       }
// //     );

// //     const data = await response.json();

// //     if (!response.ok || !data.success) {
// //       throw new Error(data.message || "Unable to save book.");
// //     }

// //     // Edit existing book details
// //     if (isEditing) {
// //       router.push("/write");
// //       router.refresh();
// //       return;
// //     }

// //     // Newly created book: API must return book.id
// //     const newBookId = data.book?.id;

// //     if (!newBookId) {
// //       throw new Error("Book was created, but the book ID was not returned.");
// //     }

// //     router.push(`/write/${encodeURIComponent(newBookId)}/edit`);
// //   } catch (err) {
// //     setError(
// //       err instanceof Error
// //         ? err.message
// //         : "Something went wrong."
// //     );
// //   } finally {
// //     setLoading(false);
// //   }
// // }


// // async function handleSubmit(e: FormEvent<HTMLFormElement>) {
// //   e.preventDefault();
// //   setError("");

// //   // Only create/save the book on the final step (step 3)
// //   if (step !== 4) {
// //     return;
// //   }

// //   if (!form.title.trim() || !form.category) {
// //     setError("Book title and category are required.");
// //     setStep(0);
// //     return;
// //   }

// //   setLoading(true);

// //   try {
// //     const response = await fetch(
// //       isEditing
// //         ? `/api/write/books/${encodeURIComponent(bookId!)}`
// //         : "/api/write/books",
// //       {
// //         method: isEditing ? "PATCH" : "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //         credentials: "same-origin",
// //         body: JSON.stringify(form),
// //       }
// //     );

// //     const data = await response.json();

// //     if (!response.ok || !data.success) {
// //       throw new Error(data.message || "Unable to save book.");
// //     }

// //     if (isEditing) {
// //       router.push("/write");
// //       router.refresh();
// //       return;
// //     }

// //     const newBookId = data.book?.id;

// //     if (!newBookId) {
// //       throw new Error(
// //         "Book was created, but the book ID was not returned."
// //       );
// //     }

// //     router.push(`/write/${encodeURIComponent(newBookId)}/edit`);
// //   } catch (err) {
// //     setError(
// //       err instanceof Error
// //         ? err.message
// //         : "Something went wrong."
// //     );
// //   } finally {
// //     setLoading(false);
// //   }
// // } 




// async function handleSubmit(e: FormEvent<HTMLFormElement>) {
//   e.preventDefault();
//   setError("");

//   // Submit only on the final step (step 3)
//   if (step !== 3) {
//     return;
//   }

//   if (!form.title.trim() || !form.category) {
//     setError("Book title and category are required.");
//     setStep(0);
//     return;
//   }

//   setLoading(true);

//   try {
//     const response = await fetch(
//       isEditing
//         ? `/api/write/books/${encodeURIComponent(bookId!)}`
//         : "/api/write/books",
//       {
//         method: isEditing ? "PATCH" : "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         credentials: "same-origin",
//         body: JSON.stringify(form),
//       }
//     );

//     const data = await response.json();

//     if (!response.ok || !data.success) {
//       throw new Error(data.message || "Unable to save book.");
//     }

//     if (isEditing) {
//       router.push("/write");
//       router.refresh();
//       return;
//     }

//     const newBookId = data.book?.id;

//     if (!newBookId) {
//       throw new Error(
//         "Book was created, but the book ID was not returned."
//       );
//     }

//     router.push(`/write/${encodeURIComponent(newBookId)}/edit`);

//   } catch (err) {
//     setError(
//       err instanceof Error
//         ? err.message
//         : "Something went wrong."
//     );
//   } finally {
//     setLoading(false);
//   }
// }






// //   useEffect(() => {
// //   if (!bookId) return;

// //   async function loadBook() {
// //     try {
// //       const response = await fetch(`/api/write/books/${bookId}`, {
// //         cache: "no-store",
// //       });

// //       const data = await response.json();

// //       if (!response.ok || !data.success) {
// //         throw new Error(data.message || "Unable to load book.");
// //       }

// //       setForm((previous) => ({
// //         ...previous,
// //         ...data.book,
// //       }));
// //     } catch (error) {
// //       console.error(error);
// //     }
// //   }

// //   loadBook();
// // }, [bookId]);

// useEffect(() => {
//   if (!bookId) return;

//   async function loadBook() {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         `/api/write/books/${bookId}`,
//         {
//           method: "GET",
//           cache: "no-store",
//           credentials: "same-origin",
//         }
//       );

//       const data = await response.json();

//       if (!response.ok || !data.success || !data.book) {
//         throw new Error(data.message || "Unable to load book details.");
//       }

//       const book = data.book;

//       setForm((previous) => ({
//         ...previous,

//         title: book.title ?? "",
//         subtitle: book.subtitle ?? "",
//         description: book.description ?? "",
//         synopsis: book.synopsis ?? "",

//         category: book.category ?? "",
//         subcategory: book.subcategory ?? "",
//         genre: book.genre ?? [],
//         tags: book.tags ?? [],
//         language: book.language ?? "English",
//         coverUrl: book.coverUrl ?? "",

//         authorName: book.authorName ?? "",
//         coAuthor: book.coAuthor ?? "",
//         targetAudience: book.targetAudience ?? "General Audience",
//         ageGroup: book.ageGroup ?? "",

//         writingStyle: book.writingStyle ?? "Simple",
//         pointOfView: book.pointOfView ?? "Third Person",
//         estimatedWordCount: book.estimatedWordCount ?? 50000,
//         mainCharacters: book.mainCharacters ?? "",
//         bookOutline: book.bookOutline ?? "",

//         seriesName: book.seriesName ?? "",
//         seriesNumber: book.seriesNumber ?? 1,

//         isbn: book.isbn ?? "",
//         publisher: book.publisher ?? "",
//         publicationDate: book.publicationDate
//           ? String(book.publicationDate).slice(0, 10)
//           : "",
//         copyright: book.copyright ?? "",
//         visibility: book.visibility ?? "private",
//       }));

//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "Unable to load book."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   loadBook();
// }, [bookId]);

  

//   const CurrentIcon = steps[step].icon;
// function BasicDetails() {
//     return (
//       <div className="space-y-5">
//         <TextField
//           label="Book Title *"
//           value={form.title}
//           onChange={(v) => update("title", v)}
//           placeholder="Enter book title"
//           maxLength={120}
//         />

//         <TextField
//           label="Subtitle"
//           value={form.subtitle}
//           onChange={(v) => update("subtitle", v)}
//           placeholder="Enter book subtitle"
//         />

//         <TextAreaField
//           label="Description"
//           value={form.description}
//           onChange={(v) => update("description", v)}
//           placeholder="Write a short book description..."
//           rows={3}
//         />

//         <TextAreaField
//           label="Book Synopsis"
//           value={form.synopsis}
//           onChange={(v) => update("synopsis", v)}
//           placeholder="Explain your story or main idea..."
//           rows={5}
//         />

//         <div className="grid gap-4 sm:grid-cols-2">
//           <SelectField
//             label="Category *"
//             value={form.category}
//             options={categories}
//             onChange={(v) => update("category", v)}
//           />

//           <SelectField
//             label="Language"
//             value={form.language}
//             options={languages}
//             onChange={(v) => update("language", v)}
//           />
//         </div>

//         <TextField
//           label="Subcategory"
//           value={form.subcategory}
//           onChange={(v) => update("subcategory", v)}
//           placeholder="Example: Personal Development"
//         />

//         <TextField
//           label="Cover Image URL"
//           value={form.coverUrl}
//           onChange={(v) => {
//             update("coverUrl", v);
//             setCoverError(false);
//           }}
//           placeholder="https://example.com/cover.jpg"
//         />

//         {/* <img
//   src={form.coverUrl}
//   alt="Book cover preview"
//   onLoad={() => {
//     console.log("Cover loaded:", form.coverUrl);
//     setCoverError(false);
//   }}
//   onError={() => {
//     console.error("Cover failed to load:", form.coverUrl);
//     setCoverError(true);
//   }}
//   className="h-56 w-40 rounded-lg object-cover"
// /> */}

//         {form.coverUrl && (
//           <div className="rounded-xl border border-[var(--border)] p-3">
//             {!coverError ? (
//               <img
//                 src={form.coverUrl}
//                 alt="Book cover preview"
//                 onError={() => setCoverError(true)}
//                 className="h-56 w-40 rounded-lg object-cover"
//               />
//             ) : (
//                <p className="mt-2 text-sm text-red-500">
//     Image could not load. Please use a direct image URL or upload the cover.
//   </p>
//             )}
//           </div>
//         )}

//         <div>
//           <label className={labelClass}>
//             Tags (press Enter to add)
//           </label>

//           <input
//             className={inputClass}
//             value={tagInput}
//             placeholder="Example: motivation"
//             onChange={(e) => setTagInput(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") {
//                 e.preventDefault();
//                 addTag();
//               }
//             }}
//           />

//           <div className="mt-3 flex flex-wrap gap-2">
//             {form.tags.map((tag) => (
//               <button
//                 type="button"
//                 key={tag}
//                 onClick={() => removeTag(tag)}
//                 className="rounded-full bg-orange-500/10 px-3 py-1.5 text-xs text-orange-500"
//               >
//                 {tag} ×
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>
//     );
//   }
//    function AuthorDetails() {
//     return (
//       <div className="space-y-5">
//         <TextField
//           label="Author Name"
//           value={form.authorName}
//           onChange={(v) => update("authorName", v)}
//           placeholder="Enter author name"
//         />

//         <TextField
//           label="Co-Author"
//           value={form.coAuthor}
//           onChange={(v) => update("coAuthor", v)}
//           placeholder="Optional co-author name"
//         />

//         <SelectField
//           label="Target Audience"
//           value={form.targetAudience}
//           options={audiences}
//           onChange={(v) => update("targetAudience", v)}
//         />

//         <TextField
//           label="Age Group"
//           value={form.ageGroup}
//           onChange={(v) => update("ageGroup", v)}
//           placeholder="Example: 18+"
//         />
//       </div>
//     );
//   }
//   function WritingDetails() {
//     return (
//       <div className="space-y-5">
//         <SelectField
//           label="Writing Style"
//           value={form.writingStyle}
//           options={writingStyles}
//           onChange={(v) => update("writingStyle", v)}
//         />

//         <SelectField
//           label="Point of View"
//           value={form.pointOfView}
//           options={pointsOfView}
//           onChange={(v) => update("pointOfView", v)}
//         />

//         <TextField
//           label="Estimated Word Count"
//           value={form.estimatedWordCount}
//           type="number"
//           onChange={(v) =>
//             update("estimatedWordCount", Math.max(0, Number(v)))
//           }
//         />

//         <TextField
//           label="Series Name"
//           value={form.seriesName}
//           onChange={(v) => update("seriesName", v)}
//           placeholder="Optional series name"
//         />

//         <TextField
//           label="Series Number"
//           value={form.seriesNumber}
//           type="number"
//           onChange={(v) =>
//             update("seriesNumber", Math.max(1, Number(v)))
//           }
//         />

//         <TextAreaField
//           label="Main Characters / Topics"
//           value={form.mainCharacters}
//           onChange={(v) => update("mainCharacters", v)}
//           placeholder="Describe your main characters or important topics..."
//           rows={4}
//         />

//         <TextAreaField
//           label="Book Outline"
//           value={form.bookOutline}
//           onChange={(v) => update("bookOutline", v)}
//           placeholder="Write your planned chapters and book outline..."
//           rows={6}
//         />
//       </div>
//     );
//   }
//   function PublishingDetails() {
//     return (
//       <div className="space-y-5">
//         <TextField
//           label="ISBN"
//           value={form.isbn}
//           onChange={(v) => update("isbn", v)}
//           placeholder="Optional ISBN"
//         />

//         <TextField
//           label="Publisher"
//           value={form.publisher}
//           onChange={(v) => update("publisher", v)}
//           placeholder="Publisher name"
//         />

//         <TextField
//           label="Publication Date"
//           type="date"
//           value={form.publicationDate}
//           onChange={(v) => update("publicationDate", v)}
//         />

//         <TextField
//           label="Copyright Information"
//           value={form.copyright}
//           onChange={(v) => update("copyright", v)}
//           placeholder="Copyright © 2026 Author"
//         />

//         <SelectField
//           label="Book Visibility"
//           value={form.visibility}
//           options={["private", "public"]}
//           onChange={(v) => update("visibility", v)}
//         />

//         <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
//           <div className="flex items-center gap-2 text-orange-500">
//             <Sparkles size={18} />
//             <p className="font-semibold">Publishing Reminder</p>
//           </div>

//           <p className="mt-2 text-sm text-[var(--muted-foreground)]">
//             ISBN and publisher information are optional.
//             You can keep your book private while writing
//             and publish it when ready.
//           </p>
//         </div>
//       </div>
//     );
//   }
  
//   return (
//     <main className="min-h-screen bg-[var(--background)] p-4 text-[var(--foreground)] sm:p-8">
//       <div className="mx-auto max-w-5xl">

//         {/* Header */}
//         <header className="mb-8">
//           <button
//             type="button"
//             onClick={() => router.push("/write")}
//             className="mb-6 flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2 text-sm hover:bg-[var(--muted)]"
//           >
//             <ChevronLeft size={17} />
//             Back to My Books
//           </button>

//           {/* <h1 className="text-3xl font-bold">
//             Create Your Book
//           </h1> */}

//           <h1 className="text-3xl font-bold">
//   {isEditing ? "Edit Your Book" : "Create Your Book"}
// </h1>

//           <p className="mt-2 text-sm text-[var(--muted-foreground)]">
//             Add your book information and organize your writing project.
//           </p>
//         </header>

//         {/* Step Navigation */}
//         <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
//           {steps.map((item, index) => {
//             const Icon = item.icon;

//             return (
//               <button
//                 type="button"
//                 key={item.title}
//                 onClick={() => goToStep(index)}
//                 className={`rounded-xl border p-4 text-left transition ${
//                   step === index
//                     ? "border-orange-500 bg-orange-500/10"
//                     : "border-[var(--border)] hover:bg-[var(--muted)]"
//                 }`}
//               >
//                 <Icon
//                   size={22}
//                   className={
//                     step === index ? "text-orange-500" : ""
//                   }
//                 />

//                 <p className="mt-3 text-sm font-semibold">
//                   {index + 1}. {item.title}
//                 </p>

//                 {step === index && (
//                   <p className="mt-1 text-xs text-orange-500">
//                     Current section
//                   </p>
//                 )}
//               </button>
//             );
//           })}
//         </div>

//         {/* Form */}
//         <form
//           onSubmit={handleSubmit}
//           className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:p-8"
//         >
//           {/* Section Header */}
//           <div className="mb-7 flex items-center gap-3">
//             <CurrentIcon size={26} className="text-orange-500" />

//             <div>
//               <h2 className="text-xl font-semibold">
//                 {steps[step].title}
//               </h2>

//               <p className="text-xs text-[var(--muted-foreground)]">
//                 Step {step + 1} of 4
//               </p>
//             </div>
//           </div>

//           {/* Section Content */}
//           {step === 0 && BasicDetails()}
//           {step === 1 && AuthorDetails()}
//           {step === 2 && WritingDetails()}
//           {step === 3 && PublishingDetails()}

//           {/* Error */}
//           {error && (
//             <div
//               role="alert"
//               className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-500"
//             >
//               {error}
//             </div>
//           )}

//           {/* Navigation Buttons */}
//           <div className="mt-8 flex flex-col-reverse justify-between gap-3 border-t border-[var(--border)] pt-5 sm:flex-row">

//             <button
//               type="button"
//               onClick={previousStep}
//               disabled={step === 0 || loading}
//               className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-5 py-3 text-sm disabled:opacity-40"
//             >
//               <ChevronLeft size={17} />
//               Previous
//             </button>

//            {step < 3 ? (
//   <button
//     type="button"
//     onClick={nextStep}
//     disabled={loading}
//     className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50"
//   >
//     Continue
//     <ChevronRight size={17} />
//   </button>
// ) : (
//   <button
//     type="submit"
//     disabled={loading}
//     className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50"
//   >
//     {loading ? (
//       <>
//         <Loader2 size={17} className="animate-spin" />
//         {isEditing ? "Saving..." : "Creating..."}
//       </>
//     ) : (
//       <>
//         {isEditing ? "Save Book Changes" : "Create Book & Start Writing"}
//       </>
//     )}
//   </button>
// )}     
//           </div>
//         </form>
//       </div>
//     </main>
//   );
// }





"use client";

// import { useState, type FormEvent } from "react";
import { useState,useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

import {
  BookOpen,
  UserRound,
  PenLine,
  BookCheck,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Loader2,
  Save,
  Sparkles,
  X,
  CheckCircle2,
} from "lucide-react";

// Book form type
type BookForm = {
  title: string;
  subtitle: string;
  description: string;
  synopsis: string;
  category: string;
  subcategory: string;
  genre: string[];
  tags: string[];
  language: string;
  coverUrl: string;

  authorName: string;
  coAuthor: string;
  targetAudience: string;
  ageGroup: string;

  writingStyle: string;
  pointOfView: string;
  estimatedWordCount: number;
  mainCharacters: string;
  bookOutline: string;

  seriesName: string;
  seriesNumber: number;
  isbn: string;
  publisher: string;
  publicationDate: string;
  copyright: string;
  visibility: string;
};

// Categories
const categories = [
  "Fiction",
  "Non-Fiction",
  "Self-Help",
  "Business",
  "Finance",
  "Technology",
  "Education",
  "Biography",
  "Romance",
  "Mystery",
  "Fantasy",
  "Science Fiction",
  "Poetry",
  "History",
  "Other",
];

// Languages
const languages = [
  "English",
  "Hindi",
  "Hinglish",
  "Bengali",
  "Tamil",
  "Telugu",
  "Marathi",
  "Other",
];

// Target audience
const audiences = [
  "Children",
  "Young Adults",
  "Adults",
  "General Audience",
  "Professionals",
  "Students",
];

// Writing styles
const writingStyles = [
  "Simple",
  "Descriptive",
  "Academic",
  "Conversational",
  "Poetic",
  "Formal",
  "Narrative",
];

// Point of view
const pointsOfView = [
  "First Person",
  "Second Person",
  "Third Person",
];

// CSS
const inputClass =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm outline-none focus:border-orange-500";

const labelClass =
  "mb-2 block text-sm font-medium";
  
function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  maxLength,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  maxLength?: number;
}) {
  return (
    <div>
      <label className={labelClass}>{label}</label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className={inputClass}
      />
    </div>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className={labelClass}>{label}</label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      >
        <option value="">Select {label}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div>
      <label className={labelClass}>{label}</label>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className={`${inputClass} resize-y leading-6`}
      />
    </div>
  );
}

export default function CreateBookPage() {
  const searchParams = useSearchParams();

const bookId = searchParams.get("id");

const isEditing = Boolean(bookId);
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [coverError, setCoverError] = useState(false);
  const [tagInput, setTagInput] = useState("");

  const [form, setForm] = useState<BookForm>({
    title: "",
    subtitle: "",
    description: "",
    synopsis: "",
    category: "",
    subcategory: "",
    genre: [],
    tags: [],
    language: "English",
    coverUrl: "",

    authorName: "",
    coAuthor: "",
    targetAudience: "General Audience",
    ageGroup: "",

    writingStyle: "Simple",
    pointOfView: "Third Person",
    estimatedWordCount: 50000,
    mainCharacters: "",
    bookOutline: "",

    seriesName: "",
    seriesNumber: 1,
    isbn: "",
    publisher: "",
    publicationDate: "",
    copyright: "",
    visibility: "private",
  });

  // Update form
  function update<K extends keyof BookForm>(
    key: K,
    value: BookForm[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  // Navigation steps
  const steps = [
    { title: "Basic Details", icon: BookOpen },
    { title: "Author Details", icon: UserRound },
    { title: "Writing Details", icon: PenLine },
    { title: "Publishing Details", icon: BookCheck },
  ];

  // Add tag
  function addTag() {
    const tag = tagInput.trim();

    if (!tag) return;

    if (!form.tags.includes(tag)) {
      update("tags", [...form.tags, tag]);
    }

    setTagInput("");
  }

  // Remove tag
  function removeTag(tag: string) {
    update(
      "tags",
      form.tags.filter((item) => item !== tag)
    );
  }

  // Jump to any section
  // function goToStep(index: number) {
  //   setError("");
  //   setStep(index);
  // }

  // Next section
  // function nextStep() {
  //   setError("");

  //   if (step === 0) {
  //     if (!form.title.trim()) {
  //       setError("Please enter your book title.");
  //       return;
  //     }

  //     if (!form.category) {
  //       setError("Please select a category.");
  //       return;
  //     }
  //   }

  //   setStep((current) => Math.min(current + 1, 3));
  // }

 
function nextStep() {
  setError("");

  if (step === 0) {
    if (!form.title.trim()) {
      setError("Please enter your book title.");
      return;
    }

    if (!form.category) {
      setError("Please select a category.");
      return;
    }
  }

  setStep((current) =>
    Math.min(current + 1, steps.length - 1)
  );
}

function previousStep() {
  setError("");

  setStep((current) => Math.max(current - 1, 0));
}

function goToStep(index: number) {
  setError("");

  if (index >= 0 && index < steps.length) {
    setStep(index);
  }
}



async function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  // Prevent submission unless final step is active
  if (step !== steps.length - 1) {
    return;
  }

  // Prevent duplicate requests
  if (loading) return;

  setError("");

  if (!form.title.trim() || !form.category) {
    setError("Book title and category are required.");
    setStep(0);
    return;
  }

  setLoading(true);

  try {
    const response = await fetch(
      isEditing
        ? `/api/write/books/${encodeURIComponent(bookId!)}`
        : "/api/write/books",
      {
        method: isEditing ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify(form),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Unable to save book."
      );
    }

    if (isEditing) {
      router.replace("/write");
      router.refresh();
      return;
    }

    const newBookId = data.book?.id;

    if (!newBookId) {
      throw new Error(
        "Book was created, but book ID was not returned."
      );
    }

    router.replace(
      `/write/${encodeURIComponent(newBookId)}/edit`
    );

    router.refresh();

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Something went wrong."
    );
  } finally {
    setLoading(false);
  }
}



useEffect(() => {
  if (!bookId) return;

  async function loadBook() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `/api/write/books/${bookId}`,
        {
          method: "GET",
          cache: "no-store",
          credentials: "same-origin",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success || !data.book) {
        throw new Error(data.message || "Unable to load book details.");
      }

      const book = data.book;

      setForm((previous) => ({
        ...previous,

        title: book.title ?? "",
        subtitle: book.subtitle ?? "",
        description: book.description ?? "",
        synopsis: book.synopsis ?? "",

        category: book.category ?? "",
        subcategory: book.subcategory ?? "",
        genre: book.genre ?? [],
        tags: book.tags ?? [],
        language: book.language ?? "English",
        coverUrl: book.coverUrl ?? "",

        authorName: book.authorName ?? "",
        coAuthor: book.coAuthor ?? "",
        targetAudience: book.targetAudience ?? "General Audience",
        ageGroup: book.ageGroup ?? "",

        writingStyle: book.writingStyle ?? "Simple",
        pointOfView: book.pointOfView ?? "Third Person",
        estimatedWordCount: book.estimatedWordCount ?? 50000,
        mainCharacters: book.mainCharacters ?? "",
        bookOutline: book.bookOutline ?? "",

        seriesName: book.seriesName ?? "",
        seriesNumber: book.seriesNumber ?? 1,

        isbn: book.isbn ?? "",
        publisher: book.publisher ?? "",
        publicationDate: book.publicationDate
          ? String(book.publicationDate).slice(0, 10)
          : "",
        copyright: book.copyright ?? "",
        visibility: book.visibility ?? "private",
      }));

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load book."
      );
    } finally {
      setLoading(false);
    }
  }

  loadBook();
}, [bookId]);

  

const CurrentStep = steps[step] ?? steps[0];
const CurrentIcon = CurrentStep.icon;
function BasicDetails() {
    return (
      <div className="space-y-5">
        <TextField
          label="Book Title *"
          value={form.title}
          onChange={(v) => update("title", v)}
          placeholder="Enter book title"
          maxLength={120}
        />

        <TextField
          label="Subtitle"
          value={form.subtitle}
          onChange={(v) => update("subtitle", v)}
          placeholder="Enter book subtitle"
        />

        <TextAreaField
          label="Description"
          value={form.description}
          onChange={(v) => update("description", v)}
          placeholder="Write a short book description..."
          rows={3}
        />

        <TextAreaField
          label="Book Synopsis"
          value={form.synopsis}
          onChange={(v) => update("synopsis", v)}
          placeholder="Explain your story or main idea..."
          rows={5}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            label="Category *"
            value={form.category}
            options={categories}
            onChange={(v) => update("category", v)}
          />

          <SelectField
            label="Language"
            value={form.language}
            options={languages}
            onChange={(v) => update("language", v)}
          />
        </div>

        <TextField
          label="Subcategory"
          value={form.subcategory}
          onChange={(v) => update("subcategory", v)}
          placeholder="Example: Personal Development"
        />

        <TextField
          label="Cover Image URL"
          value={form.coverUrl}
          onChange={(v) => {
            update("coverUrl", v);
            setCoverError(false);
          }}
          placeholder="https://example.com/cover.jpg"
        />

        {/* <img
  src={form.coverUrl}
  alt="Book cover preview"
  onLoad={() => {
    console.log("Cover loaded:", form.coverUrl);
    setCoverError(false);
  }}
  onError={() => {
    console.error("Cover failed to load:", form.coverUrl);
    setCoverError(true);
  }}
  className="h-56 w-40 rounded-lg object-cover"
/> */}

        {form.coverUrl && (
          <div className="rounded-xl border border-[var(--border)] p-3">
            {!coverError ? (
              <img
                src={form.coverUrl}
                alt="Book cover preview"
                onError={() => setCoverError(true)}
                className="h-56 w-40 rounded-lg object-cover"
              />
            ) : (
               <p className="mt-2 text-sm text-red-500">
    Image could not load. Please use a direct image URL or upload the cover.
  </p>
            )}
          </div>
        )}

        <div>
          <label className={labelClass}>
            Tags (press Enter to add)
          </label>

          <input
            className={inputClass}
            value={tagInput}
            placeholder="Example: motivation"
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addTag();
              }
            }}
          />

          <div className="mt-3 flex flex-wrap gap-2">
            {form.tags.map((tag) => (
              <button
                type="button"
                key={tag}
                onClick={() => removeTag(tag)}
                className="rounded-full bg-orange-500/10 px-3 py-1.5 text-xs text-orange-500"
              >
                {tag} ×
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }
   function AuthorDetails() {
    return (
      <div className="space-y-5">
        <TextField
          label="Author Name"
          value={form.authorName}
          onChange={(v) => update("authorName", v)}
          placeholder="Enter author name"
        />

        <TextField
          label="Co-Author"
          value={form.coAuthor}
          onChange={(v) => update("coAuthor", v)}
          placeholder="Optional co-author name"
        />

        <SelectField
          label="Target Audience"
          value={form.targetAudience}
          options={audiences}
          onChange={(v) => update("targetAudience", v)}
        />

        <TextField
          label="Age Group"
          value={form.ageGroup}
          onChange={(v) => update("ageGroup", v)}
          placeholder="Example: 18+"
        />
      </div>
    );
  }
  function WritingDetails() {
    return (
      <div className="space-y-5">
        <SelectField
          label="Writing Style"
          value={form.writingStyle}
          options={writingStyles}
          onChange={(v) => update("writingStyle", v)}
        />

        <SelectField
          label="Point of View"
          value={form.pointOfView}
          options={pointsOfView}
          onChange={(v) => update("pointOfView", v)}
        />

        <TextField
          label="Estimated Word Count"
          value={form.estimatedWordCount}
          type="number"
          onChange={(v) =>
            update("estimatedWordCount", Math.max(0, Number(v)))
          }
        />

        <TextField
          label="Series Name"
          value={form.seriesName}
          onChange={(v) => update("seriesName", v)}
          placeholder="Optional series name"
        />

        <TextField
          label="Series Number"
          value={form.seriesNumber}
          type="number"
          onChange={(v) =>
            update("seriesNumber", Math.max(1, Number(v)))
          }
        />

        <TextAreaField
          label="Main Characters / Topics"
          value={form.mainCharacters}
          onChange={(v) => update("mainCharacters", v)}
          placeholder="Describe your main characters or important topics..."
          rows={4}
        />

        <TextAreaField
          label="Book Outline"
          value={form.bookOutline}
          onChange={(v) => update("bookOutline", v)}
          placeholder="Write your planned chapters and book outline..."
          rows={6}
        />
      </div>
    );
  }
  function PublishingDetails() {
    return (
      <div className="space-y-5">
        <TextField
          label="ISBN"
          value={form.isbn}
          onChange={(v) => update("isbn", v)}
          placeholder="Optional ISBN"
        />

        <TextField
          label="Publisher"
          value={form.publisher}
          onChange={(v) => update("publisher", v)}
          placeholder="Publisher name"
        />

        <TextField
          label="Publication Date"
          type="date"
          value={form.publicationDate}
          onChange={(v) => update("publicationDate", v)}
        />

        <TextField
          label="Copyright Information"
          value={form.copyright}
          onChange={(v) => update("copyright", v)}
          placeholder="Copyright © 2026 Author"
        />

        <SelectField
          label="Book Visibility"
          value={form.visibility}
          options={["private", "public"]}
          onChange={(v) => update("visibility", v)}
        />

        <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
          <div className="flex items-center gap-2 text-orange-500">
            <Sparkles size={18} />
            <p className="font-semibold">Publishing Reminder</p>
          </div>

          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            ISBN and publisher information are optional.
            You can keep your book private while writing
            and publish it when ready.
          </p>
        </div>
      </div>
    );
  }
  
  return (
    <main className="min-h-screen bg-[var(--background)] p-4 text-[var(--foreground)] sm:p-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <header className="mb-8">
          <button
            type="button"
            onClick={() => router.push("/write")}
            className="mb-6 flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2 text-sm hover:bg-[var(--muted)]"
          >
            <ChevronLeft size={17} />
            Back to My Books
          </button>

          {/* <h1 className="text-3xl font-bold">
            Create Your Book
          </h1> */}

          <h1 className="text-3xl font-bold">
  {isEditing ? "Edit Your Book" : "Create Your Book"}
</h1>

          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            Add your book information and organize your writing project.
          </p>
        </header>

        {/* Step Navigation */}
     
{/* Step Navigation */}
<div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
  {steps.map((item, index) => {
    const Icon = item.icon;
    const isCompleted = index < step;
    const isCurrent = index === step;

    return (
      <button
        type="button"
        key={item.title}
        onClick={() => goToStep(index)}
        className={`rounded-xl border p-4 text-left transition-all ${
          isCompleted
            ? "border-green-500 bg-green-500/10"
            : isCurrent
            ? "border-orange-500 bg-orange-500/10"
            : "border-[var(--border)] hover:bg-[var(--muted)]"
        }`}
      >
        <div className="flex items-center justify-between">
          <Icon
            size={22}
            className={
              isCompleted
                ? "text-green-500"
                : isCurrent
                ? "text-orange-500"
                : "text-[var(--muted-foreground)]"
            }
          />

          {isCompleted && (
            <CheckCircle2
              size={20}
              className="text-green-500"
            />
          )}
        </div>

        <p className={`mt-3 text-sm font-semibold ${
          isCompleted
            ? "text-green-500"
            : isCurrent
            ? "text-orange-500"
            : ""
        }`}>
          {index + 1}. {item.title}
        </p>

        <p className={`mt-1 text-xs ${
          isCompleted
            ? "text-green-500"
            : isCurrent
            ? "text-orange-500"
            : "text-[var(--muted-foreground)]"
        }`}>
          {isCompleted
            ? "Completed"
            : isCurrent
            ? "Current section"
            : "Not started"}
        </p>
      </button>
    );
  })}
</div>

        {/* Form */}
        {/* <form
  onSubmit={handleSubmit}
  className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:p-8"
> */}
<form
  id="book-form"
  onSubmit={handleSubmit}
  className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:p-8"
>
          {/* Section Header */}
          <div className="mb-7 flex items-center gap-3">
            <CurrentIcon size={26} className="text-orange-500" />

            <div>
             <h2 className="text-xl font-semibold">
  {CurrentStep.title}
</h2>

<p className="text-xs text-[var(--muted-foreground)]">
  Step {step + 1} of {steps.length}
</p>
            </div>
          </div>

          {/* Section Content */}
          {step === 0 && BasicDetails()}
          {step === 1 && AuthorDetails()}
          {step === 2 && WritingDetails()}
          {step === 3 && PublishingDetails()}

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-500"
            >
              {error}
            </div>
          )}

          {/* Navigation Buttons */}
         
{/* Navigation Buttons */}

{/* Navigation Buttons */}

<div className="mt-8 flex flex-col-reverse justify-between gap-3 border-t border-[var(--border)] pt-5 sm:flex-row">

  <button
    type="button"
    onClick={previousStep}
    disabled={step === 0 || loading}
    className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-5 py-3 text-sm disabled:opacity-40"
  >
    <ChevronLeft size={17} />
    Previous
  </button>

  {step < steps.length - 1 ? (
   <button
      type="button"
      onClick={nextStep}
      disabled={loading}
      className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50"
    >
      Continue
      <ChevronRight size={17} />
    </button>
  ) : (
    <button
      type="button"
      onClick={() => {
        const formElement = document.getElementById(
          "book-form"
        ) as HTMLFormElement | null;

        if (formElement) {
          handleSubmit({
            preventDefault: () => {},
          } as FormEvent<HTMLFormElement>);
        }
      }}
      disabled={loading}
      className="rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
    >
      {loading
        ? "Saving..."
        : isEditing
        ? "Save Book Changes"
        : "Create Book & Start Writing"}
    </button>
  )}
</div>



        </form>
      </div>
    </main>
  );
}

