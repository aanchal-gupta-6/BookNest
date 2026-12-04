
// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   BookOpen,
//   Check,
//   Clock,
//   Loader2,
//   RefreshCw,
//   X,
// } from "lucide-react";

// type ReviewBook = {
//   id: string;
//   title: string;
//   description: string;
//   category: string;
//   coverUrl: string;
//   language: string;
//   authorName: string;
//   authorEmail: string;
//   chaptersCount: number;
//   submittedAt: string | null;
// };

// export default function AdminBookReviewPage() {
//   const [books, setBooks] = useState<ReviewBook[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [processingId, setProcessingId] = useState("");
//   const [error, setError] = useState("");
//   const [selectedBook, setSelectedBook] = useState<ReviewBook | null>(null);
//   const [rejectionReason, setRejectionReason] = useState("");

//   async function loadBooks() {
//     setLoading(true);
//     setError("");

//     try {
//       const response = await fetch("/api/admin/write/review", {
//         cache: "no-store",
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.message || "Unable to load books.");
//         return;
//       }

//       setBooks(data.books || []);
//     } catch {
//       setError("Something went wrong while loading review books.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadBooks();
//   }, []);

//   async function reviewBook(action: "approve" | "reject") {
//     if (!selectedBook) return;

//     if (action === "reject" && !rejectionReason.trim()) {
//       setError("Please enter a reason for rejection.");
//       return;
//     }

//     const confirmed = window.confirm(
//       action === "approve"
//         ? `Approve and publish "${selectedBook.title}"?`
//         : `Reject "${selectedBook.title}"?`
//     );

//     if (!confirmed) return;

//     setProcessingId(selectedBook.id);
//     setError("");

//     try {
//       const response = await fetch("/api/admin/write/review", {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           bookId: selectedBook.id,
//           action,
//           rejectionReason,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.message || "Review action failed.");
//         return;
//       }

//       setBooks((current) =>
//         current.filter((book) => book.id !== selectedBook.id)
//       );

//       setSelectedBook(null);
//       setRejectionReason("");
//     } catch {
//       setError("Unable to complete review action.");
//     } finally {
//       setProcessingId("");
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-[#101714] dark:text-white">
//       <header className="border-b border-gray-200 bg-white dark:border-white/10 dark:bg-[#101714]">
//         <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
//           <div className="flex items-center gap-3">
//             <Link
//               href="/admin"
//               className="rounded-xl p-2 hover:bg-gray-100 dark:hover:bg-white/5"
//             >
//               <ArrowLeft size={19} />
//             </Link>

//             <div>
//               <h1 className="text-lg font-bold">Book Review</h1>
//               <p className="text-xs text-gray-500">
//                 Review and publish submitted books
//               </p>
//             </div>
//           </div>

//           <button
//             onClick={loadBooks}
//             disabled={loading}
//             className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm dark:border-white/10"
//           >
//             <RefreshCw
//               size={15}
//               className={loading ? "animate-spin" : ""}
//             />
//             <span className="hidden sm:inline">Refresh</span>
//           </button>
//         </div>
//       </header>

//       <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6">
//         <div className="mb-6 flex items-center justify-between">
//           <div>
//             <h2 className="text-2xl font-bold">Pending Reviews</h2>
//             <p className="mt-1 text-sm text-gray-500">
//               Books waiting for admin approval
//             </p>
//           </div>

//           <div className="rounded-xl bg-[#0e925d]/10 px-4 py-2 text-sm font-semibold text-[#0e925d]">
//             {books.length} pending
//           </div>
//         </div>

//         {error && (
//           <div className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
//             {error}
//           </div>
//         )}

//         {loading ? (
//           <div className="flex justify-center py-20">
//             <Loader2 className="animate-spin text-[#0e925d]" size={28} />
//           </div>
//         ) : books.length === 0 ? (
//           <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center dark:border-white/10 dark:bg-white/[0.03]">
//             <BookOpen
//               className="mx-auto mb-3 text-gray-400"
//               size={36}
//             />
//             <h3 className="font-semibold">No books pending review</h3>
//             <p className="mt-2 text-sm text-gray-500">
//               Submitted books will appear here.
//             </p>
//           </div>
//         ) : (
//           <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
//             {books.map((book) => (
//               <article
//                 key={book.id}
//                 className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-white/10 dark:bg-white/[0.03]"
//               >
//                 <div className="flex gap-4 p-4">
//                   <div className="h-28 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-100 dark:bg-white/5">
//                     {book.coverUrl ? (
//                       <img
//                         src={book.coverUrl}
//                         alt={book.title}
//                         className="h-full w-full object-cover"
//                       />
//                     ) : (
//                       <div className="flex h-full items-center justify-center">
//                         <BookOpen className="text-gray-400" size={25} />
//                       </div>
//                     )}
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <h3 className="line-clamp-2 font-semibold">
//                       {book.title}
//                     </h3>

//                     <p className="mt-1 text-sm text-gray-500">
//                       {book.authorName}
//                     </p>

//                     <p className="mt-2 text-xs text-gray-500">
//                       {book.category || "Uncategorized"} ·{" "}
//                       {book.chaptersCount} chapters
//                     </p>

//                     <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs text-amber-600">
//                       <Clock size={12} />
//                       Pending
//                     </div>
//                   </div>
//                 </div>

//                 <div className="border-t border-gray-100 p-4 dark:border-white/10">
//                   <p className="mb-3 line-clamp-2 text-sm text-gray-500">
//                     {book.description || "No description provided."}
//                   </p>

//                   {/* <button
//                     onClick={() => {
//                       setSelectedBook(book);
//                       setRejectionReason("");
//                       setError("");
//                     }}
//                     className="w-full rounded-xl bg-[#0e925d] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0b7d4e]"
//                   >
//                     Review Book
//                   </button> */}


// <Link
//   href={`/admin/write/review/${book.id}`}
//   className="block w-full rounded-xl bg-[#0e925d] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#0b7d4e]"
// >
//   Review Book
// </Link>

//                 </div>
//               </article>
//             ))}
//           </div>
//         )}
//       </main>

//       {selectedBook && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
//           <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 text-gray-900 shadow-xl dark:bg-[#17211b] dark:text-white sm:p-6">
//             <div className="mb-5 flex items-start justify-between gap-3">
//               <div>
//                 <h2 className="text-xl font-bold">
//                   Review Book
//                 </h2>
//                 <p className="mt-1 text-sm text-gray-500">
//                   Check the details before approving.
//                 </p>
//               </div>

//               <button
//                 onClick={() => setSelectedBook(null)}
//                 className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-white/5"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             <div className="space-y-3 rounded-xl bg-gray-50 p-4 dark:bg-black/20">
//               <h3 className="text-lg font-semibold">
//                 {selectedBook.title}
//               </h3>

//               <p className="text-sm text-gray-500">
//                 Author: {selectedBook.authorName}
//               </p>

//               <p className="text-sm text-gray-500">
//                 {selectedBook.authorEmail}
//               </p>

//               <p className="text-sm">
//                 {selectedBook.description || "No description."}
//               </p>

//               <div className="text-sm text-gray-500">
//                 Category: {selectedBook.category || "N/A"}
//               </div>

//               <div className="text-sm text-gray-500">
//                 Language: {selectedBook.language}
//               </div>

//               <div className="text-sm text-gray-500">
//                 Chapters: {selectedBook.chaptersCount}
//               </div>
//             </div>

//             <label className="mb-2 mt-5 block text-sm font-medium">
//               Rejection reason (required only when rejecting)
//             </label>

//             <textarea
//               value={rejectionReason}
//               onChange={(e) => setRejectionReason(e.target.value)}
//               rows={3}
//               placeholder="Explain what needs to be corrected..."
//               className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm outline-none focus:border-[#0e925d] dark:border-white/10 dark:bg-black/20"
//             />

//             <div className="mt-5 grid grid-cols-2 gap-3">
//               <button
//                 onClick={() => reviewBook("reject")}
//                 disabled={Boolean(processingId)}
//                 className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 disabled:opacity-50"
//               >
//                 {processingId === selectedBook.id ? (
//                   <Loader2 size={16} className="animate-spin" />
//                 ) : (
//                   <X size={16} />
//                 )}
//                 Reject
//               </button>

//               <button
//                 onClick={() => reviewBook("approve")}
//                 disabled={Boolean(processingId)}
//                 className="flex items-center justify-center gap-2 rounded-xl bg-[#0e925d] px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
//               >
//                 {processingId === selectedBook.id ? (
//                   <Loader2 size={16} className="animate-spin" />
//                 ) : (
//                   <Check size={16} />
//                 )}
//                 Approve & Publish
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }





// "use client";

// import { useEffect, useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";

// import {
//   BookOpen,
//   UserRound,
//   PenLine,
//   BookCheck,
//   CheckCircle2,
//   ChevronLeft,
//   Loader2,
//   Save,
//   AlertCircle,
// } from "lucide-react";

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

// const defaultBook: BookForm = {
//   title: "",
//   subtitle: "",
//   description: "",
//   synopsis: "",
//   category: "",
//   subcategory: "",
//   genre: [],
//   tags: [],
//   language: "English",
//   coverUrl: "",

//   authorName: "",
//   coAuthor: "",
//   targetAudience: "General Audience",
//   ageGroup: "",

//   writingStyle: "Simple",
//   pointOfView: "Third Person",
//   estimatedWordCount: 50000,
//   mainCharacters: "",
//   bookOutline: "",

//   seriesName: "",
//   seriesNumber: 1,
//   isbn: "",
//   publisher: "",
//   publicationDate: "",
//   copyright: "",
//   visibility: "private",
// };

// export default function BookReviewPage() {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const bookId = searchParams.get("id");
//   const isEditing = Boolean(bookId);

//   const [book, setBook] = useState<BookForm>(defaultBook);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   // Load book review data
//   useEffect(() => {
//     let cancelled = false;

//     async function loadBook() {
//       setLoading(true);
//       setError("");

//       try {
//         // First check data from CreateBookPage
//         const savedData = sessionStorage.getItem(
//           "bookReviewData"
//         );

//         if (savedData) {
//           const parsedData = JSON.parse(savedData);

//           if (parsedData && parsedData.title !== undefined) {
//             if (!cancelled) {
//               setBook({
//                 ...defaultBook,
//                 ...parsedData,
//               });

//               setLoading(false);
//             }

//             return;
//           }
//         }

//         // If no session data, load existing book from API
//         if (bookId) {
//           const response = await fetch(
//             `/api/write/books/${encodeURIComponent(bookId)}`,
//             {
//               method: "GET",
//               cache: "no-store",
//               credentials: "same-origin",
//             }
//           );

//           const data = await response.json();

//           if (!response.ok || !data.success || !data.book) {
//             throw new Error(
//               data.message || "Unable to load book details."
//             );
//           }

//           if (!cancelled) {
//             setBook({
//               ...defaultBook,
//               ...data.book,
//             });
//           }

//           return;
//         }

//         throw new Error(
//           "Book details not found. Please return and complete the book form."
//         );

//       } catch (err) {
//         if (!cancelled) {
//           setError(
//             err instanceof Error
//               ? err.message
//               : "Unable to load book details."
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

//   // Save or create book ONLY after manual click
//   async function handleSave() {
//     if (saving || !book) return;

//     if (!book.title.trim() || !book.category) {
//       setError("Book title and category are required.");
//       return;
//     }

//     setSaving(true);
//     setError("");

//     try {
//       const response = await fetch(
//         isEditing
//           ? `/api/write/books/${encodeURIComponent(bookId!)}`
//           : "/api/write/books",
//         {
//           method: isEditing ? "PATCH" : "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           credentials: "same-origin",
//           body: JSON.stringify(book),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok || !data.success) {
//         throw new Error(
//           data.message || "Unable to save book."
//         );
//       }

//       // Clear temporary review data
//       sessionStorage.removeItem("bookReviewData");

//       // Existing book updated
//       if (isEditing) {
//         router.push("/write");
//         router.refresh();
//         return;
//       }

//       // Newly created book
//       const newBookId = data.book?.id;

//       if (!newBookId) {
//         throw new Error(
//           "Book was created, but book ID was not returned."
//         );
//       }

//       router.push(
//         `/write/${encodeURIComponent(newBookId)}/edit`
//       );

//       router.refresh();

//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong."
//       );
//     } finally {
//       setSaving(false);
//     }
//   }

//   // Go back to edit form
//   function handleEdit() {
//     if (book) {
//       sessionStorage.setItem(
//         "bookReviewData",
//         JSON.stringify(book)
//       );
//     }

//     router.back();
//   }

//   const sections = [
//     {
//       title: "Basic Details",
//       icon: BookOpen,
//       fields: [
//         ["Book Title", book.title],
//         ["Subtitle", book.subtitle],
//         ["Category", book.category],
//         ["Subcategory", book.subcategory],
//         ["Language", book.language],
//         ["Description", book.description],
//         ["Synopsis", book.synopsis],
//         ["Genres", book.genre?.join(", ")],
//         ["Tags", book.tags?.join(", ")],
//       ],
//     },
//     {
//       title: "Author Details",
//       icon: UserRound,
//       fields: [
//         ["Author Name", book.authorName],
//         ["Co-Author", book.coAuthor],
//         ["Target Audience", book.targetAudience],
//         ["Age Group", book.ageGroup],
//       ],
//     },
//     {
//       title: "Writing Details",
//       icon: PenLine,
//       fields: [
//         ["Writing Style", book.writingStyle],
//         ["Point of View", book.pointOfView],
//         ["Estimated Word Count", book.estimatedWordCount],
//         ["Series Name", book.seriesName],
//         ["Series Number", book.seriesNumber],
//         ["Main Characters / Topics", book.mainCharacters],
//         ["Book Outline", book.bookOutline],
//       ],
//     },
//     {
//       title: "Publishing Details",
//       icon: BookCheck,
//       fields: [
//         ["ISBN", book.isbn],
//         ["Publisher", book.publisher],
//         ["Publication Date", book.publicationDate],
//         ["Copyright", book.copyright],
//         ["Visibility", book.visibility],
//       ],
//     },
//   ];

//   // Loading screen
//   if (loading) {
//     return (
//       <main className="min-h-screen grid place-items-center bg-[var(--background)]">
//         <div className="text-center">
//           <Loader2
//             size={36}
//             className="mx-auto animate-spin text-orange-500"
//           />

//           <p className="mt-3 text-sm text-[var(--muted-foreground)]">
//             Loading book details...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   // Error screen
  
// if (error && !book.title) {
//   return (
//     <main className="min-h-screen flex items-center justify-center bg-[var(--background)] p-5">

//       <div className="w-full max-w-lg rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 text-center shadow-sm">

//         <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10">
//           <BookOpen
//             size={38}
//             className="text-green-600"
//           />
//         </div>

//         <h1 className="text-2xl font-bold">
//           Your Review Is Waiting
//         </h1>

//         <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[var(--muted-foreground)]">
//           We couldn't find your book information right now.
//           Please return to the book editor and complete your
//           details to continue.
//         </p>

//         <div className="mt-6 rounded-xl border border-green-500/20 bg-green-500/5 p-4 text-left">
//           <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
//             <AlertCircle size={18} />
//             <span className="text-sm font-semibold">
//               What you can do
//             </span>
//           </div>

//           <p className="mt-2 text-sm text-[var(--muted-foreground)]">
//             Return to the editor and select Review Book Details
//             again. Your review page will load when the book
//             information is available.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => router.back()}
//           className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
//         >
//           <ChevronLeft size={18} />
//           Return to Book Editor
//         </button>

//         <p className="mt-4 text-xs text-[var(--muted-foreground)]">
//           Book Management · Review Section
//         </p>

//       </div>
//     </main>
//   );
// }


//   return (
//     <main className="min-h-screen bg-[var(--background)] p-4 text-[var(--foreground)] sm:p-8">

//       <div className="mx-auto max-w-5xl">

//         {/* Header */}
//        <header className="mb-8">

//   <button
//     type="button"
//     onClick={handleEdit}
//     className="mb-7 flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2 text-sm transition hover:bg-[var(--muted)]"
//   >
//     <ChevronLeft size={17} />
//     Back to Editing
//   </button>

//   <div className="flex items-start gap-4">

//     <div className="rounded-2xl bg-green-500/10 p-3">
//       <BookOpen
//         size={30}
//         className="text-green-600"
//       />
//     </div>

//     <div>
//       <div className="mb-2 flex items-center gap-2">
//         <span className="text-xs font-semibold uppercase tracking-wider text-green-600">
//           Final Review
//         </span>

//         <CheckCircle2 size={15} className="text-green-600" />
//       </div>

//       <h1 className="text-3xl font-bold">
//         Review Your Book
//       </h1>

//       <p className="mt-2 text-sm text-[var(--muted-foreground)]">
//         Everything looks good? Check your details before
//         saving your book.
//       </p>
//     </div>

//   </div>
// </header>

//         {/* Book Cover */}
//         {book.coverUrl && (
//           <div className="mb-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">

//             <h2 className="mb-4 font-semibold">
//               Book Cover Preview
//             </h2>

//             <img
//               src={book.coverUrl}
//               alt="Book cover preview"
//               onError={(e) => {
//                 e.currentTarget.style.display = "none";
//               }}
//               className="h-64 w-44 rounded-xl border border-[var(--border)] object-cover"
//             />
//           </div>
//         )}

//         {/* Book Sections */}
//         <div className="space-y-5">

//           {sections.map((section, index) => {
//             const Icon = section.icon;

//             return (
//               <section
//                 key={section.title}
//                 className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:p-7"
//               >

//                 {/* Section Header */}
//                 <div className="mb-6 flex items-center gap-3">

//                   <div className="rounded-xl bg-orange-500/10 p-3">
//                     <Icon
//                       size={23}
//                       className="text-orange-500"
//                     />
//                   </div>

//                   <div>
//                     <h2 className="text-lg font-semibold">
//                       {index + 1}. {section.title}
//                     </h2>

//                     <p className="text-xs text-green-500">
//                       Information loaded
//                     </p>
//                   </div>

//                   <CheckCircle2
//                     size={21}
//                     className="ml-auto text-green-500"
//                   />

//                 </div>

//                 {/* Section Fields */}
//                 <div className="grid gap-5 sm:grid-cols-2">

//                   {section.fields.map(([label, value]) => (
//                     <div
//                       key={label}
//                       className="min-w-0"
//                     >
//                       <p className="mb-1 text-xs font-medium text-[var(--muted-foreground)]">
//                         {label}
//                       </p>

//                       <p className="whitespace-pre-wrap break-words text-sm leading-6">
//                         {value === null ||
//                         value === undefined ||
//                         value === ""
//                           ? "Not provided"
//                           : String(value)}
//                       </p>
//                     </div>
//                   ))}

//                 </div>
//               </section>
//             );
//           })}

//         </div>

//         {/* Error */}
//         {error && (
//           <div
//             role="alert"
//             className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-500"
//           >
//             {error}
//           </div>
//         )}

//         {/* Bottom Buttons */}
//         <div className="mt-8 flex flex-col-reverse justify-between gap-3 border-t border-[var(--border)] pt-6 sm:flex-row">

//           <button
//             type="button"
//             onClick={handleEdit}
//             disabled={saving}
//             className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-6 py-3 text-sm font-semibold hover:bg-[var(--muted)] disabled:opacity-50"
//           >
//             <ChevronLeft size={17} />
//             Edit Details
//           </button>

//           <button
//             type="button"
//             onClick={handleSave}
//             disabled={saving}
//             className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             {saving ? (
//               <>
//                 <Loader2
//                   size={18}
//                   className="animate-spin"
//                 />

//                 {isEditing ? "Saving Changes..." : "Creating Book..."}
//               </>
//             ) : (
//               <>
//                 <Save size={18} />

//                 {isEditing
//                   ? "Save Book Changes"
//                   : "Create Book & Start Writing"}
//               </>
//             )}
//           </button>

//         </div>

//         <p className="mt-4 text-center text-xs text-[var(--muted-foreground)]">
//           Your book will only be saved when you click the green button.
//         </p>

//       </div>
//     </main>
//   );
// }





// "use client";

// import { useCallback, useEffect, useState } from "react";

// type ReviewBook = {
//   id: string;
//   title: string;
//   description?: string;
//   category?: string;
//   coverUrl?: string;
//   language?: string;
//   authorName?: string;
//   authorEmail?: string;
//   chaptersCount?: number;
//   submittedAt?: string | Date;
// };

// type ReviewAction = "approve" | "reject";

// export default function AdminWriterPage() {
//   const [books, setBooks] = useState<ReviewBook[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [processingId, setProcessingId] = useState<string | null>(null);
//   const [error, setError] = useState("");

//   const [selectedBook, setSelectedBook] = useState<ReviewBook | null>(null);
//   const [rejectionReason, setRejectionReason] = useState("");

//   const loadBooks = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch("/api/admin/write/review", {
//         method: "GET",
//         cache: "no-store",
//       });

//       const data = await response.json();

//       if (!response.ok || data.success === false) {
//         throw new Error(data.message || "Failed to load submitted books.");
//       }

//       const receivedBooks = Array.isArray(data.books)
//         ? data.books
//         : Array.isArray(data.data)
//           ? data.data
//           : [];

//       setBooks(receivedBooks);
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong while loading books."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     void loadBooks();
//   }, [loadBooks]);

//   const openReview = (book: ReviewBook) => {
//     setSelectedBook(book);
//     setRejectionReason("");
//     setError("");
//   };

//   const closeReview = () => {
//     if (processingId) return;

//     setSelectedBook(null);
//     setRejectionReason("");
//     setError("");
//   };

//   const reviewBook = async (action: ReviewAction) => {
//     if (!selectedBook) return;

//     if (action === "reject" && !rejectionReason.trim()) {
//       setError("Please enter a reason for rejecting this book.");
//       return;
//     }

//     const actionText =
//       action === "approve" ? "approve and publish" : "reject";

//     const confirmed = window.confirm(
//       `Are you sure you want to ${actionText} "${selectedBook.title}"?`
//     );

//     if (!confirmed) return;

//     try {
//       setProcessingId(selectedBook.id);
//       setError("");

//       const response = await fetch("/api/admin/write/review", {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           bookId: selectedBook.id,
//           action,
//           rejectionReason:
//             action === "reject" ? rejectionReason.trim() : undefined,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok || data.success === false) {
//         throw new Error(
//           data.message || `Failed to ${actionText} this book.`
//         );
//       }

//       setBooks((previousBooks) =>
//         previousBooks.filter((book) => book.id !== selectedBook.id)
//       );

//       setSelectedBook(null);
//       setRejectionReason("");
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong while reviewing this book."
//       );
//     } finally {
//       setProcessingId(null);
//     }
//   };

//   const formatDate = (value?: string | Date) => {
//     if (!value) return "Not available";

//     const date = new Date(value);

//     if (Number.isNaN(date.getTime())) {
//       return "Not available";
//     }

//     return date.toLocaleDateString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 dark:bg-[#0b1120] dark:text-white sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-7xl">
//         {/* Page Header */}
//         <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <p className="mb-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
//               ADMINISTRATION
//             </p>

//             <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
//               Writer Book Reviews
//             </h1>

//             <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//               Review submitted books before publishing them on BookNest.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={() => void loadBooks()}
//             disabled={loading}
//             className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
//           >
//             {loading ? "Refreshing..." : "Refresh"}
//           </button>
//         </div>

//         {/* Stats */}
//         <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
//           <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
//             <p className="text-sm text-slate-500 dark:text-slate-400">
//               Pending Reviews
//             </p>

//             <p className="mt-2 text-3xl font-bold">{books.length}</p>
//           </div>

//           <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
//             <p className="text-sm text-slate-500 dark:text-slate-400">
//               Waiting for Approval
//             </p>

//             <p className="mt-2 text-3xl font-bold text-amber-600 dark:text-amber-400">
//               {books.length}
//             </p>
//           </div>

//           <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
//             <p className="text-sm text-slate-500 dark:text-slate-400">
//               Review Status
//             </p>

//             <p className="mt-2 text-lg font-semibold text-emerald-600 dark:text-emerald-400">
//               {loading ? "Loading..." : "Up to date"}
//             </p>
//           </div>
//         </div>

//         {/* Error */}
//         {error && !selectedBook && (
//           <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
//             {error}
//           </div>
//         )}

//         {/* Loading */}
//         {loading && (
//           <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
//             <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-emerald-600" />

//             <p className="text-sm text-slate-500 dark:text-slate-400">
//               Loading submitted books...
//             </p>
//           </div>
//         )}

//         {/* Empty State */}
//         {!loading && !error && books.length === 0 && (
//           <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center dark:border-slate-800 dark:bg-slate-900">
//             <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl dark:bg-emerald-950/40">
//               📚
//             </div>

//             <h2 className="text-lg font-semibold">No books to review</h2>

//             <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//               Submitted books will appear here when writers request approval.
//             </p>
//           </div>
//         )}

//         {/* Book Cards */}
//         {!loading && books.length > 0 && (
//           <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
//             {books.map((book) => (
//               <article
//                 key={book.id}
//                 className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
//               >
//                 <div className="flex gap-4 p-5">
//                   {/* Cover */}
//                   <div className="h-28 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
//                     {book.coverUrl ? (
//                       <img
//                         src={book.coverUrl}
//                         alt={`${book.title} cover`}
//                         className="h-full w-full object-cover"
//                       />
//                     ) : (
//                       <div className="flex h-full items-center justify-center text-2xl">
//                         📖
//                       </div>
//                     )}
//                   </div>

//                   {/* Book Info */}
//                   <div className="min-w-0 flex-1">
//                     <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
//                       Pending Review
//                     </span>

//                     <h2 className="mt-3 line-clamp-2 text-base font-bold">
//                       {book.title || "Untitled Book"}
//                     </h2>

//                     <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">
//                       {book.authorName || "Unknown Author"}
//                     </p>

//                     <p className="mt-2 text-xs text-slate-400">
//                       {book.category || "Uncategorized"}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Description */}
//                 <div className="flex-1 px-5 pb-4">
//                   <p className="line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
//                     {book.description || "No description provided."}
//                   </p>

//                   <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
//                     <span>
//                       {book.chaptersCount ?? 0} chapters
//                     </span>

//                     <span>•</span>

//                     <span>{book.language || "Language not set"}</span>
//                   </div>

//                   <p className="mt-2 text-xs text-slate-400">
//                     Submitted: {formatDate(book.submittedAt)}
//                   </p>
//                 </div>

//                 {/* Review Button */}
//                 <div className="border-t border-slate-100 p-5 dark:border-slate-800">
//                   <button
//                     type="button"
//                     onClick={() => openReview(book)}
//                     className="block w-full rounded-xl bg-emerald-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-700"
//                   >
//                     Review Book
//                   </button>
//                 </div>
//               </article>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Review Modal */}
//       {selectedBook && (
//         <div
//           className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
//           onClick={closeReview}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="review-modal-title"
//             className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-950 sm:rounded-3xl sm:p-7"
//             onClick={(event) => event.stopPropagation()}
//           >
//             {/* Modal Header */}
//             <div className="mb-6 flex items-start justify-between gap-4">
//               <div>
//                 <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
//                   Book Review
//                 </p>

//                 <h2
//                   id="review-modal-title"
//                   className="mt-2 text-xl font-bold sm:text-2xl"
//                 >
//                   Review submitted book
//                 </h2>
//               </div>

//               <button
//                 type="button"
//                 onClick={closeReview}
//                 disabled={Boolean(processingId)}
//                 aria-label="Close review"
//                 className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 disabled:opacity-50 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
//               >
//                 ✕
//               </button>
//             </div>

//             {/* Book Details */}
//             <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
//               <div className="flex gap-4">
//                 <div className="h-32 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800">
//                   {selectedBook.coverUrl ? (
//                     <img
//                       src={selectedBook.coverUrl}
//                       alt={`${selectedBook.title} cover`}
//                       className="h-full w-full object-cover"
//                     />
//                   ) : (
//                     <div className="flex h-full items-center justify-center text-3xl">
//                       📖
//                     </div>
//                   )}
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <h3 className="text-lg font-bold">
//                     {selectedBook.title || "Untitled Book"}
//                   </h3>

//                   <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
//                     By {selectedBook.authorName || "Unknown Author"}
//                   </p>

//                   <div className="mt-3 space-y-1 text-sm text-slate-600 dark:text-slate-300">
//                     <p>
//                       <span className="font-medium">Category:</span>{" "}
//                       {selectedBook.category || "Not specified"}
//                     </p>

//                     <p>
//                       <span className="font-medium">Language:</span>{" "}
//                       {selectedBook.language || "Not specified"}
//                     </p>

//                     <p>
//                       <span className="font-medium">Chapters:</span>{" "}
//                       {selectedBook.chaptersCount ?? 0}
//                     </p>

//                     <p>
//                       <span className="font-medium">Submitted:</span>{" "}
//                       {formatDate(selectedBook.submittedAt)}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {selectedBook.authorEmail && (
//                 <div className="mt-4 border-t border-slate-200 pt-3 text-sm dark:border-slate-700">
//                   <span className="font-medium">Author Email:</span>{" "}
//                   <span className="break-all text-slate-500 dark:text-slate-400">
//                     {selectedBook.authorEmail}
//                   </span>
//                 </div>
//               )}

//               <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-700">
//                 <h4 className="mb-2 text-sm font-semibold">Description</h4>

//                 <p className="whitespace-pre-wrap text-sm leading-6 text-slate-600 dark:text-slate-300">
//                   {selectedBook.description || "No description provided."}
//                 </p>
//               </div>
//             </div>

//             {/* Rejection Reason */}
//             <div className="mt-6">
//               <label
//                 htmlFor="rejection-reason"
//                 className="mb-2 block text-sm font-semibold"
//               >
//                 Rejection Reason
//                 <span className="ml-1 font-normal text-slate-400">
//                   (required when rejecting)
//                 </span>
//               </label>

//               <textarea
//                 id="rejection-reason"
//                 value={rejectionReason}
//                 onChange={(event) => setRejectionReason(event.target.value)}
//                 rows={4}
//                 placeholder="Explain what the writer needs to correct..."
//                 disabled={Boolean(processingId)}
//                 className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
//               />
//             </div>

//             {/* Modal Error */}
//             {error && (
//               <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
//                 {error}
//               </div>
//             )}

//             {/* Actions */}
//             <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
//               <button
//                 type="button"
//                 onClick={() => void reviewBook("reject")}
//                 disabled={Boolean(processingId)}
//                 className="rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900/50 dark:bg-slate-900 dark:text-red-400 dark:hover:bg-red-950/30"
//               >
//                 {processingId === selectedBook.id
//                   ? "Processing..."
//                   : "Reject Book"}
//               </button>

//               <button
//                 type="button"
//                 onClick={() => void reviewBook("approve")}
//                 disabled={Boolean(processingId)}
//                 className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 {processingId === selectedBook.id
//                   ? "Processing..."
//                   : "Approve & Publish"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }



// "use client";

// import { useCallback, useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import {
//   BookOpen,
//   Search,
//   RefreshCw,
//   Clock,
//   CheckCircle2,
//   XCircle,
//   UserRound,
//   Filter,
//   ArrowUpDown,
//   X,
//   Check,
//   Loader2,
//   CalendarDays,
//   BookText,
//   Eye,
//   AlertCircle,
//   RotateCcw,
// } from "lucide-react";

// // ================================
// // TYPES
// // ================================

// type ReviewBook = {
//   id: string;
//   title: string;
//   subtitle?: string;
//   description?: string;
//   synopsis?: string;
//   category?: string;
//   subcategory?: string;
//   genre?: string[];
//   tags?: string[];
//   coverUrl?: string;
//   language?: string;

//   authorName?: string;
//   authorEmail?: string;

//   chaptersCount?: number;
//   submittedAt?: string | Date;

//   writingStyle?: string;
//   pointOfView?: string;
//   estimatedWordCount?: number;
//   mainCharacters?: string;
//   bookOutline?: string;

//   seriesName?: string;
//   seriesNumber?: number;
//   isbn?: string;
//   publisher?: string;
//   publicationDate?: string;
//   copyright?: string;
//   visibility?: string;
// };

// type ReviewAction = "approve" | "reject";

// type SortOption = "newest" | "oldest" | "title";

// export default function AdminWriterPage() {

//   // ================================
//   // STATES
//   // ================================
  

//   const [books, setBooks] = useState<ReviewBook[]>([]);

//   const [loading, setLoading] = useState(true);

//   const [processingId, setProcessingId] = useState<string | null>(null);

//   const [error, setError] = useState("");

//   const [success, setSuccess] = useState("");

//   const [selectedBook, setSelectedBook] =
//     useState<ReviewBook | null>(null);

//   const [rejectionReason, setRejectionReason] = useState("");

//   const [search, setSearch] = useState("");

//   const [categoryFilter, setCategoryFilter] = useState("all");

//   const [sortBy, setSortBy] = useState<SortOption>("newest");

//   const [showModal, setShowModal] = useState(false);

  
//   // ================================
//   // LOAD BOOKS
//   // ================================

//   const loadBooks = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         "/api/admin/write/review",
//         {
//           method: "GET",
//           cache: "no-store",
//           credentials: "same-origin",
//         }
//       );

//       const data = await response.json();

//       if (!response.ok || data.success === false) {
//         throw new Error(
//           data.message || "Unable to load submitted books."
//         );
//       }

//       const receivedBooks = Array.isArray(data.books)
//         ? data.books
//         : Array.isArray(data.data)
//         ? data.data
//         : [];

//       setBooks(receivedBooks);

//     } catch (err) {

//       setError(
//         err instanceof Error
//           ? err.message
//           : "Unable to load books."
//       );

//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     void loadBooks();
//   }, [loadBooks]);

//   // ================================
//   // FILTER CATEGORIES
//   // ================================

//   const categories = useMemo(() => {
//     return [
//       ...new Set(
//         books
//           .map((book) => book.category)
//           .filter((category): category is string =>
//             Boolean(category)
//           )
//       ),
//     ];
//   }, [books]);

//   // ================================
//   // SEARCH + FILTER + SORT
//   // ================================

//   const filteredBooks = useMemo(() => {

//     let result = [...books];

//     if (search.trim()) {
//       const query = search.toLowerCase();

//       result = result.filter((book) =>
//         `${book.title} ${book.authorName || ""}`
//           .toLowerCase()
//           .includes(query)
//       );
//     }

//     if (categoryFilter !== "all") {
//       result = result.filter(
//         (book) => book.category === categoryFilter
//       );
//     }

//     result.sort((a, b) => {

//       if (sortBy === "title") {
//         return a.title.localeCompare(b.title);
//       }

//       const dateA = new Date(
//         a.submittedAt || 0
//       ).getTime();

//       const dateB = new Date(
//         b.submittedAt || 0
//       ).getTime();

//       return sortBy === "newest"
//         ? dateB - dateA
//         : dateA - dateB;
//     });

//     return result;

//   }, [books, search, categoryFilter, sortBy]);

//   // ================================
//   // DATE FORMAT
//   // ================================

//   const formatDate = (value?: string | Date) => {

//     if (!value) return "Not available";

//     const date = new Date(value);

//     if (Number.isNaN(date.getTime())) {
//       return "Not available";
//     }

//     return date.toLocaleDateString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   // ================================
//   // OPEN REVIEW
//   // ================================

//   const openReview = (book: ReviewBook) => {
//     setSelectedBook(book);
//     setRejectionReason("");
//     setError("");
//     setSuccess("");
//     setShowModal(true);
//   };

//   // ================================
//   // CLOSE REVIEW
//   // ================================

//   const closeReview = () => {

//     if (processingId) return;

//     setShowModal(false);
//     setSelectedBook(null);
//     setRejectionReason("");
//     setError("");
//   };

  
//   // ================================
//   // APPROVE / REJECT BOOK
//   // ================================

//   const reviewBook = async (action: ReviewAction) => {

//     if (!selectedBook || processingId) return;

//     //  const bookId = selectedBook.id;
//   const bookTitle = selectedBook.title;

//     if (
//       action === "reject" &&
//       !rejectionReason.trim()
//     ) {
//       setError(
//         "Please provide a rejection reason."
//       );
//       return;
//     }

//     const confirmed = window.confirm(
//       action === "approve"
//         ? `Approve and publish "${selectedBook.title}"?`
//         : `Reject "${selectedBook.title}"?`
//     );

//     if (!confirmed) return;

//     const bookId = selectedBook.id;

//     try {

//       setProcessingId(bookId);
//       setError("");
//       setSuccess("");

//       const response = await fetch(
//         "/api/admin/write/review",
//         {
//           method: "PATCH",

//           headers: {
//             "Content-Type": "application/json",
//           },

//           credentials: "same-origin",

//           body: JSON.stringify({
//             bookId,
//             action,
//             rejectionReason:
//               action === "reject"
//                 ? rejectionReason.trim()
//                 : undefined,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok || data.success === false) {
//         throw new Error(
//           data.message ||
//           "Unable to complete review."
//         );
//       }

//       // Remove reviewed book from pending list

//       setBooks((previous) =>
//         previous.filter(
//           (book) => book.id !== bookId
//         )
//       );

//       setShowModal(false);
//       setSelectedBook(null);
//       setRejectionReason("");

//       setSuccess(
//         action === "approve"
//           ? "Book approved and published successfully."
//           : "Book rejected successfully."
//       );

//     } catch (err) {

//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong."
//       );

//     } finally {

//       setProcessingId(null);

//     }
//   };

//   // ================================
//   // STATISTICS
//   // ================================

//   const totalBooks = books.length;

//   const totalChapters = books.reduce(
//     (total, book) =>
//       total + (book.chaptersCount || 0),
//     0
//   );

//   const totalCategories = categories.length;



  




//   return (
//     <main className="min-h-screen bg-slate-50 p-4 text-slate-900 transition-colors dark:bg-[#0b1120] dark:text-white sm:p-6 lg:p-8">
//     {/* // <main className="min-h-screen overflow-x-clip bg-[#FAF9F5] pb-20 text-[#203B30] md:pb-0"></main> */}
// {/* <main className="min-h-screen overflow-x-clip bg-[#FAF9F5] pb-20 text-[#203B30] transition-colors dark:bg-[#0b1120] dark:text-white md:pb-0"> */}
//       <div className="mx-auto max-w-7xl">

//         {/* HEADER */}

//         {/* <header className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

//           <div>

//             <p className="mb-2 text-xs font-bold tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
//               BOOKNEST ADMINISTRATION
//             </p>

//             <h1 className="text-2xl font-bold sm:text-3xl">
//               Writer Book Reviews
//             </h1>

//             <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//               Manage, review and approve writer submissions.
//             </p>

//           </div>

//           <button
//             type="button"
//             onClick={() => void loadBooks()}
//             disabled={loading}
//             className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
//           >

//             <RefreshCw
//               size={17}
//               className={loading ? "animate-spin" : ""}
//             />

//             Refresh

//           </button>

//         </header> */}

//         <header className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
//   <div>
//     <p className="mb-2 text-xs font-bold tracking-[0.2em] text-[#A77B45]">
//       BOOKNEST ADMINISTRATION
//     </p>

//     <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
//       Writer Book Reviews.
//     </h1>

//     <p className="mt-3 text-sm text-[#718078] dark:text-slate-400">
//       Manage, review and approve writer submissions.
//     </p>
//   </div>

//   <button
//     type="button"
//     onClick={() => void loadBooks()}
//     disabled={loading}
//     //  className="relative flex h-10 w-10 items-center justify-center rounded-full text-[var(--muted)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--primary)]"
  
//     className="flex items-center justify-center gap-2 rounded-xl bg-[#203B30] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#315443] disabled:opacity-50 dark:bg-[#557363] dark:hover:bg-[#668875]"
//   >
//     <RefreshCw
//       size={17}
//       className={loading ? "animate-spin" : ""}
//     />
//     Refresh
//   </button>
// </header>

//         {/* STATISTICS */}
// {/* 
//         <section className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

//           {[
//             {
//               title: "Pending Books",
//               value: totalBooks,
//               icon: BookOpen,
//               color: "text-emerald-600 bg-emerald-500/10",
//             },
//             {
//               title: "Total Chapters",
//               value: totalChapters,
//               icon: BookText,
//               color: "text-blue-600 bg-blue-500/10",
//             },
//             {
//               title: "Categories",
//               value: totalCategories,
//               icon: Filter,
//               color: "text-purple-600 bg-purple-500/10",
//             },
//             {
//               title: "Review Status",
//               value: loading ? "Loading" : "Active",
//               icon: Clock,
//               color: "text-amber-600 bg-amber-500/10",
//             },
//           ].map((item) => {

//             const Icon = item.icon;

//             return (
//               <div
//                 key={item.title}
//                 className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
//               >

//                 <div className="flex items-center justify-between">

//                   <p className="text-sm text-slate-500 dark:text-slate-400">
//                     {item.title}
//                   </p>

//                   <div className={`rounded-xl p-3 ${item.color}`}>
//                     <Icon size={21} />
//                   </div>

//                 </div>

//                 <h2 className="mt-4 text-2xl font-bold">
//                   {item.value}
//                 </h2>

//               </div>
//             );
//           })}

//         </section> */}

//         <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//   {[
//     {
//       title: "Pending Books",
//       value: totalBooks,
//       icon: BookOpen,
//       color: "text-[#557363] bg-[#557363]/10",
//     },
//     {
//       title: "Total Chapters",
//       value: totalChapters,
//       icon: BookText,
//       color: "text-blue-600 bg-blue-500/10",
//     },
//     {
//       title: "Categories",
//       value: totalCategories,
//       icon: Filter,
//       color: "text-purple-600 bg-purple-500/10",
//     },
//     {
//       title: "Review Status",
//       value: loading ? "Loading" : "Active",
//       icon: Clock,
//       color: "text-[#A77B45] bg-[#A77B45]/10",
//     },
//   ].map((item) => {
//     const Icon = item.icon;

//     return (
//       <div
//         key={item.title}
//         className="rounded-2xl border border-[#E9E6DE] bg-white p-5 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900"
//       >
//         <div className="flex items-center justify-between">
//           <p className="text-sm text-[#718078] dark:text-slate-400">
//             {item.title}
//           </p>

//           <div className={`rounded-xl p-3 ${item.color}`}>
//             <Icon size={21} />
//           </div>
//         </div>

//         <h2 className="mt-4 text-2xl font-bold">
//           {item.value}
//         </h2>
//       </div>
//     );
//   })}
// </section>

//         {/* SUCCESS MESSAGE */}

//         {success && (
//           <div className="mb-5 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-400">

//             <CheckCircle2 size={19} />

//             {success}

//             <button
//               type="button"
//               onClick={() => setSuccess("")}
//               className="ml-auto"
//               aria-label="Dismiss notification"
//             >
//               <X size={17} />
//             </button>

//           </div>
//         )}

//         {/* ERROR MESSAGE */}

//         {error && !selectedBook && (
//           <div className="mb-5 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">

//             <AlertCircle size={19} />

//             {error}

//             <button
//               type="button"
//               onClick={() => setError("")}
//               className="ml-auto"
//               aria-label="Dismiss error"
//             >
//               <X size={17} />
//             </button>

//           </div>
//         )}

//         {/* FILTER SECTION */}

//         {/* <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"> */}
// <section className="mb-7 rounded-2xl border border-[#E9E6DE] bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

//           <div className="mb-4">
//             <h2 className="font-semibold">
//               Manage Submissions
//             </h2>

//             <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
//               Search and organize submitted books.
//             </p>
//           </div>

//           <div className="grid gap-3 md:grid-cols-3">

//             {/* SEARCH */}

//             <div className="relative">

//               <Search
//                 size={18}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//               />

//               <input
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Search title or author..."
//                 className="w-full rounded-xl border border-[#E3E1D8] bg-[#FAF9F5] py-3 pl-10 pr-4 text-sm text-[#203B30] outline-none transition focus:border-[#557363] dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"

//                 // className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800"
//               />

//             </div>

//             {/* CATEGORY */}

//             <select
//               value={categoryFilter}
//               onChange={(e) => setCategoryFilter(e.target.value)}
//               className="rounded-xl border border-[#E3E1D8] bg-[#FAF9F5] px-4 py-3 text-sm text-[#203B30] outline-none focus:border-[#557363] dark:border-slate-700 dark:bg-slate-800 dark:text-white"

//               // className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800"
//             >

//               <option value="all">
//                 All Categories
//               </option>

//               {categories.map((category) => (
//                 <option key={category} value={category}>
//                   {category}
//                 </option>
//               ))}

//             </select>

//             {/* SORT */}

//             <select
//               value={sortBy}
//               onChange={(e) =>
//                 setSortBy(e.target.value as SortOption)
//               }
//               className="rounded-xl border border-[#E3E1D8] bg-[#FAF9F5] px-4 py-3 text-sm text-[#203B30] outline-none focus:border-[#557363] dark:border-slate-700 dark:bg-slate-800 dark:text-white"

//               // className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800"
//             >

//               <option value="newest">
//                 Newest First
//               </option>

//               <option value="oldest">
//                 Oldest First
//               </option>

//               <option value="title">
//                 Book Title A-Z
//               </option>

//             </select>

//           </div>

//           <div className="mt-4 text-xs text-slate-500 dark:text-slate-400">
//             Showing {filteredBooks.length} of {totalBooks} pending books
//           </div>

//         </section>

//         {/* LOADING */}

//         {loading && (
//           <div className="rounded-2xl border border-slate-200 bg-white py-20 text-center dark:border-slate-800 dark:bg-slate-900">

//             <Loader2
//               size={32}
//               className="mx-auto animate-spin text-emerald-600"
//             />

//             <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
//               Loading submitted books...
//             </p>

//           </div>
//         )}

//         {/* EMPTY STATE */}

//         {!loading && filteredBooks.length === 0 && (
//           <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center dark:border-slate-700 dark:bg-slate-900">

//             <BookOpen
//               size={42}
//               className="mx-auto text-slate-400"
//             />

//             <h3 className="mt-4 text-lg font-bold">
//               {books.length === 0
//                 ? "No pending book submissions"
//                 : "No matching books found"}
//             </h3>

//             <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//               {books.length === 0
//                 ? "New writer submissions will appear here."
//                 : "Try changing your search or filters."}
//             </p>

//             <button
//               type="button"
//               onClick={() => {
//                 setSearch("");
//                 setCategoryFilter("all");
//                 setSortBy("newest");
//               }}
//               className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
//             >
//               <RotateCcw size={16} />
//               Reset Filters
//             </button>

//           </div>
//         )}

//         {/* BOOK CARDS */}

//         {!loading && filteredBooks.length > 0 && (

//           <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

//             {filteredBooks.map((book) => (

//               <article
//                 key={book.id}
//                 className="flex flex-col overflow-hidden rounded-2xl border border-[#E9E6DE] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#203B30]/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:shadow-black/30"

//                 // className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
//               >

//                 <div className="flex gap-4 p-5">

//                   {/* COVER */}

//                   <div className="h-32 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F0EEE7] dark:bg-slate-800">

//                     {book.coverUrl ? (

//                       <img
//                         src={book.coverUrl}
//                         alt={`${book.title} cover`}
//                         className="h-full w-full object-cover"
//                       />

//                     ) : (

//                       <div className="flex h-full items-center justify-center">
//                         <BookOpen size={30} className="text-slate-400" />
//                       </div>

//                     )}

//                   </div>

//                   {/* DETAILS */}

//                   <div className="min-w-0 flex-1">

//                     <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/40 dark:text-amber-400">

//                       <Clock size={12} />
//                       Pending

//                     </span>

//                     <h3 className="mt-3 line-clamp-2 font-bold">
//                       {book.title || "Untitled Book"}
//                     </h3>

//                     <p className="mt-2 flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">

//                       <UserRound size={14} />

//                       <span className="truncate">
//                         {book.authorName || "Unknown Author"}
//                       </span>

//                     </p>

//                     <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
//                       {book.category || "Uncategorized"}
//                     </p>

//                   </div>

//                 </div>

//                 {/* DESCRIPTION */}

//                 <div className="flex-1 px-5 pb-5">

//                   {/* <p className="line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
//                     {book.description || "No description provided."}
//                   </p> */}
//                   <p className="line-clamp-3 text-sm leading-6 text-[#718078] dark:text-slate-300">
//   {book.description || "No description provided."}
// </p>

//                   <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">

//                     <span className="flex items-center gap-1">
//                       <BookText size={14} />
//                       {book.chaptersCount ?? 0} Chapters
//                     </span>

//                     <span className="flex items-center gap-1">
//                       <CalendarDays size={14} />
//                       {formatDate(book.submittedAt)}
//                     </span>

//                   </div>

//                 </div>

//                 {/* REVIEW BUTTON */}

//                 <div className="border-t border-slate-100 p-5 dark:border-slate-800">

//                   {/* <button
//                     type="button"
//                     onClick={() => openReview(book)}
//                     className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
//                   >

//                     <Eye size={17} />

//                     Review Book

//                   </button> */}
//                   <button
//   type="button"
//   onClick={() => openReview(book)}
//   className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#203B30] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#315443] dark:bg-[#557363] dark:hover:bg-[#668875]"
// >
//   <Eye size={17} />
//   Review Book
// </button>


// {/* BOOK PDF PREVIEW */}



//                 </div>

//               </article>

//             ))}

//           </div>

//         )}

//         {/* REVIEW MODAL */}

//         {showModal && selectedBook && (

//           <div
//             // className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
//             // onClick={closeReview}
//             className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
//           >

//             <div
//               role="dialog"
//               aria-modal="true"
//               aria-labelledby="review-title"
//               className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-[#E9E6DE] bg-[#FAF9F5] p-5 text-[#203B30] shadow-2xl dark:border-slate-700 dark:bg-slate-950 dark:text-white sm:rounded-3xl sm:p-7"

//               // className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-950 sm:rounded-3xl sm:p-7"
//               onClick={(e) => e.stopPropagation()}
//             >

//               {/* HEADER */}

//               <div className="mb-6 flex items-center justify-between">

//                 <div>

//                   <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
//                     BookNest Administration
//                   </p>

//                   <h2
//                     id="review-title"
//                     className="mt-2 text-xl font-bold sm:text-2xl"
//                   >
//                     Review Book Submission
//                   </h2>

//                 </div>

//                 <button
//                   type="button"
//                   onClick={closeReview}
//                   disabled={Boolean(processingId)}
//                   className="rounded-2xl border border-[#E9E6DE] bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
//                   // className="rounded-full bg-slate-100 p-2 dark:bg-slate-800"
//                   aria-label="Close modal"
//                 >
//                   <X size={20} />
//                 </button>

//               </div>

//               {/* BOOK INFORMATION */}

//               <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">

//                 <div className="flex flex-col gap-5 sm:flex-row">

//                   {/* COVER */}

//                   <div className="h-44 w-32 shrink-0 overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800">

//                     {selectedBook.coverUrl ? (

//                       <img
//                         src={selectedBook.coverUrl}
//                         alt={selectedBook.title}
//                         className="h-full w-full object-cover"
//                       />

//                     ) : (

//                       <div className="flex h-full items-center justify-center">
//                         <BookOpen size={35} />
//                       </div>

//                     )}

//                   </div>

//                   {/* MAIN DETAILS */}

//                   <div className="min-w-0 flex-1">

//                     <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/40 dark:text-amber-400">
//                       Pending Approval
//                     </span>

//                     <h3 className="mt-4 text-xl font-bold">
//                       {selectedBook.title}
//                     </h3>

//                     {selectedBook.subtitle && (
//                       <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
//                         {selectedBook.subtitle}
//                       </p>
//                     )}

//                     <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
//                       Author: {selectedBook.authorName || "Unknown"}
//                     </p>

//                     <p className="mt-1 break-all text-sm text-slate-500 dark:text-slate-400">
//                       {selectedBook.authorEmail || "No email provided"}
//                     </p>

//                   </div>

//                 </div>

//                 {/* DETAILS GRID */}

//                 <div className="mt-6 grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2 dark:border-slate-700">

//                   {[
//                     ["Category", selectedBook.category],
//                     ["Subcategory", selectedBook.subcategory],
//                     ["Language", selectedBook.language],
//                     ["Chapters", selectedBook.chaptersCount],
//                     ["Genres", selectedBook.genre?.join(", ")],
//                     ["Tags", selectedBook.tags?.join(", ")],
//                     ["Writing Style", selectedBook.writingStyle],
//                     ["Point of View", selectedBook.pointOfView],
//                     ["Estimated Word Count", selectedBook.estimatedWordCount],
//                     ["Series", selectedBook.seriesName],
//                     ["Series Number", selectedBook.seriesNumber],
//                     ["ISBN", selectedBook.isbn],
//                     ["Publisher", selectedBook.publisher],
//                     ["Publication Date", selectedBook.publicationDate],
//                     ["Copyright", selectedBook.copyright],
//                     ["Visibility", selectedBook.visibility],
//                     ["Submitted", formatDate(selectedBook.submittedAt)],
//                   ].map(([label, value]) => (

//                     <div key={String(label)}>

//                       <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
//                         {label}
//                       </p>

//                       <p className="mt-1 break-words text-sm font-medium">
//                         {value === null ||
//                         value === undefined ||
//                         value === ""
//                           ? "Not provided"
//                           : String(value)}
//                       </p>

//                     </div>

//                   ))}

//                 </div>

//                 {/* DESCRIPTION */}

//                 <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-700">

//                   <h4 className="mb-2 font-semibold">
//                     Book Description
//                   </h4>

//                   <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-300">
//                     {selectedBook.description || "No description provided."}
//                   </p>

//                 </div>

//                 {/* SYNOPSIS */}

//                 <div className="mt-5">

//                   <h4 className="mb-2 font-semibold">
//                     Synopsis
//                   </h4>

//                   <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-300">
//                     {selectedBook.synopsis || "No synopsis provided."}
//                   </p>

//                 </div>

//                 {/* OUTLINE */}

//                 <div className="mt-5">

//                   <h4 className="mb-2 font-semibold">
//                     Book Outline
//                   </h4>

//                   <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-300">
//                     {selectedBook.bookOutline || "No outline provided."}
//                   </p>

//                 </div>

//                 {/* CHARACTERS */}

//                 <div className="mt-5">

//                   <h4 className="mb-2 font-semibold">
//                     Main Characters / Topics
//                   </h4>

//                   <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-300">
//                     {selectedBook.mainCharacters || "Not provided."}
//                   </p>

//                 </div>

//               </div>


//               {/* REJECTION REASON */}

//               <div className="mt-6">

//                 <label
//                   htmlFor="rejection-reason"
//                   className="mb-2 block text-sm font-semibold"
//                 >
//                   Rejection Reason

//                   <span className="ml-1 text-xs font-normal text-slate-400">
//                     (Required only when rejecting)
//                   </span>

//                 </label>

//                 <textarea
//                   id="rejection-reason"
//                   rows={4}
//                   value={rejectionReason}
//                   onChange={(e) =>
//                     setRejectionReason(e.target.value)
//                   }
//                   disabled={Boolean(processingId)}
//                   placeholder="Explain what the writer needs to correct..."
//                   className="w-full resize-y rounded-xl border border-[#E3E1D8] bg-white p-4 text-sm text-[#203B30] outline-none focus:border-[#557363] focus:ring-2 focus:ring-[#557363]/20 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"

//                   // className="w-full resize-y rounded-xl border border-slate-200 bg-white p-4 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900"
//                 />

//               </div>

//               {/* MODAL ERROR */}

//               {error && (
//                 <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">

//                   <div className="flex items-center gap-2">
//                     <AlertCircle size={17} />
//                     {error}
//                   </div>

//                 </div>
//               )}

//               {/* ACTION BUTTONS */}

//               <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

//                 <button
//                   type="button"
//                   onClick={() => void reviewBook("reject")}
//                   disabled={Boolean(processingId)}
//                   className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900/50 dark:hover:bg-red-950/30"

//                   // className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900/50 dark:hover:bg-red-950/30"
//                 >

//                   {processingId === selectedBook.id ? (
//                     <Loader2 size={17} className="animate-spin" />
//                   ) : (
//                     <XCircle size={17} />
//                   )}

//                   Reject Book

//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => void reviewBook("approve")}
//                   disabled={Boolean(processingId)}
//                   className="flex items-center justify-center gap-2 rounded-xl bg-[#203B30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#315443] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#557363] dark:hover:bg-[#668875]"
                  
//                   // className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
//                 >

//                   {processingId === selectedBook.id ? (
//                     <Loader2 size={17} className="animate-spin" />
//                   ) : (
//                     <Check size={17} />
//                   )}

//                   Approve & Publish

//                 </button>

//               </div>

//               <p className="mt-4 text-center text-xs text-slate-400">
//                 Please verify all book information before publishing.
//               </p>

//             </div>

//           </div>

//         )}

//       </div>

//     </main>
//   );
// }





"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";

import {
  BookOpen,
  Search,
  RefreshCw,
  Clock,
  CheckCircle2,
  XCircle,
  UserRound,
  Filter,
  X,
  Check,
  Loader2,
  CalendarDays,
  BookText,
  Eye,
  AlertCircle,
  RotateCcw,
} from "lucide-react";

// ================================
// TYPES
// ================================

type ReviewBook = {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  synopsis?: string;
  category?: string;
  subcategory?: string;
  genre?: string[];
  tags?: string[];
  coverUrl?: string;
  language?: string;

  authorName?: string;
  authorEmail?: string;

  chaptersCount?: number;
  submittedAt?: string | Date;

  writingStyle?: string;
  pointOfView?: string;
  estimatedWordCount?: number;
  mainCharacters?: string;
  bookOutline?: string;

  seriesName?: string;
  seriesNumber?: number;
  isbn?: string;
  publisher?: string;
  publicationDate?: string;
  copyright?: string;
  visibility?: string;
};

type ReviewAction = "approve" | "reject";

type SortOption = "newest" | "oldest" | "title";

// ================================
// MAIN COMPONENT
// ================================

export default function AdminWriterPage() {

  // ================================
  // STATES
  // ================================

  const [books, setBooks] = useState<ReviewBook[]>([]);

  const [loading, setLoading] = useState(true);

  const [processingId, setProcessingId] =
    useState<string | null>(null);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const [selectedBook, setSelectedBook] =
    useState<ReviewBook | null>(null);

  const [rejectionReason, setRejectionReason] =
    useState("");

  const [search, setSearch] = useState("");

  const [categoryFilter, setCategoryFilter] =
    useState("all");

  const [sortBy, setSortBy] =
    useState<SortOption>("newest");

  const [showModal, setShowModal] = useState(false);

  // ================================
  // LOAD BOOKS
  // ================================

  const loadBooks = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "/api/admin/write/review",
        {
          method: "GET",
          cache: "no-store",
          credentials: "same-origin",
        }
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message || "Unable to load submitted books."
        );
      }

      const receivedBooks = Array.isArray(data.books)
        ? data.books
        : Array.isArray(data.data)
        ? data.data
        : [];

      setBooks(receivedBooks);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load books."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadBooks();
  }, [loadBooks]);

  // ================================
  // FILTER CATEGORIES
  // ================================

  const categories = useMemo(() => {
    return [
      ...new Set(
        books
          .map((book) => book.category)
          .filter(
            (category): category is string =>
              Boolean(category)
          )
      ),
    ];
  }, [books]);

  // ================================
  // SEARCH + FILTER + SORT
  // ================================

  const filteredBooks = useMemo(() => {
    let result = [...books];

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((book) =>
        `${book.title} ${book.authorName || ""}`
          .toLowerCase()
          .includes(query)
      );
    }

    if (categoryFilter !== "all") {
      result = result.filter(
        (book) => book.category === categoryFilter
      );
    }

    result.sort((a, b) => {
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }

      const dateA = new Date(
        a.submittedAt || 0
      ).getTime();

      const dateB = new Date(
        b.submittedAt || 0
      ).getTime();

      return sortBy === "newest"
        ? dateB - dateA
        : dateA - dateB;
    });

    return result;
  }, [books, search, categoryFilter, sortBy]);

  // ================================
  // DATE FORMAT
  // ================================

  const formatDate = (value?: string | Date) => {
    if (!value) return "Not available";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "Not available";
    }

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ================================
  // OPEN REVIEW
  // ================================

  const openReview = (book: ReviewBook) => {
    setSelectedBook(book);
    setRejectionReason("");
    setError("");
    setSuccess("");
    setShowModal(true);
  };

  // ================================
  // CLOSE REVIEW
  // ================================

  const closeReview = () => {
    if (processingId) return;

    setShowModal(false);
    setSelectedBook(null);
    setRejectionReason("");
    setError("");
  };

  // ================================
  // APPROVE / REJECT BOOK
  // ================================

  const reviewBook = async (action: ReviewAction) => {
    const book = selectedBook;

    if (!book || processingId) return;

    if (
      action === "reject" &&
      !rejectionReason.trim()
    ) {
      setError("Please provide a rejection reason.");
      return;
    }

    const confirmed = window.confirm(
      action === "approve"
        ? `Approve and publish "${book.title}"?`
        : `Reject "${book.title}"?`
    );

    if (!confirmed) return;

    try {
      setProcessingId(book.id);
      setError("");
      setSuccess("");

      const response = await fetch(
        "/api/admin/write/review",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "same-origin",
          body: JSON.stringify({
            bookId: book.id,
            action,
            rejectionReason:
              action === "reject"
                ? rejectionReason.trim()
                : undefined,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message || "Unable to complete review."
        );
      }

      setBooks((previous) =>
        previous.filter(
          (item) => item.id !== book.id
        )
      );

      setShowModal(false);
      setSelectedBook(null);
      setRejectionReason("");

      setSuccess(
        action === "approve"
          ? "Book approved and published successfully."
          : "Book rejected successfully."
      );

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setProcessingId(null);
    }
  };

  // ================================
  // STATISTICS
  // ================================

  const totalBooks = books.length;

  const totalChapters = books.reduce(
    (total, book) =>
      total + (book.chaptersCount || 0),
    0
  );

  const totalCategories = categories.length;

  // ================================
  // SUBMIT FOR REVIEW
  // ================================

  const handleSubmitForReview = async (
    bookId: string
  ) => {
    const confirmed = window.confirm(
      "Have you checked your PDF? Submit this book for admin approval?"
    );

    if (!confirmed) return;

    try {
      setProcessingId(bookId);
      setError("");

      const response = await fetch(
        `/api/write/books/${bookId}/submit`,
        {
          method: "POST",
          credentials: "same-origin",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Submission failed."
        );
      }

      setSuccess(
        "Book submitted for admin approval."
      );

      await loadBooks();

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setProcessingId(null);
    }
  };

  // ================================
  // RETURN JSX
  // ================================

  return (
    <main className="min-h-screen bg-slate-50 p-4 text-slate-900 transition-colors dark:bg-[#0b1120] dark:text-white sm:p-6 lg:p-8">

      <div className="mx-auto max-w-7xl">
 {/* HEADER */}

        <header className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.2em] text-[#A77B45]">
              BOOKNEST ADMINISTRATION
            </p>

            <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
              Writer Book Reviews.
            </h1>

            <p className="mt-3 text-sm text-[#718078] dark:text-slate-400">
              Manage, review and approve writer submissions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadBooks()}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#203B30] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#315443] disabled:opacity-50 dark:bg-[#557363] dark:hover:bg-[#668875]"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

        </header>
          {/* STATISTICS */}

        <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {[
            {
              title: "Pending Books",
              value: totalBooks,
              icon: BookOpen,
              color: "text-[#557363] bg-[#557363]/10",
            },
            {
              title: "Total Chapters",
              value: totalChapters,
              icon: BookText,
              color: "text-blue-600 bg-blue-500/10",
            },
            {
              title: "Categories",
              value: totalCategories,
              icon: Filter,
              color: "text-purple-600 bg-purple-500/10",
            },
            {
              title: "Review Status",
              value: loading ? "Loading" : "Active",
              icon: Clock,
              color: "text-[#A77B45] bg-[#A77B45]/10",
            },
          ].map((item) => {

            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E9E6DE] bg-white p-5 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900"
              >

                <div className="flex items-center justify-between">

                  <p className="text-sm text-[#718078] dark:text-slate-400">
                    {item.title}
                  </p>

                  <div className={`rounded-xl p-3 ${item.color}`}>
                    <Icon size={21} />
                  </div>

                </div>

                <h2 className="mt-4 text-2xl font-bold">
                  {item.value}
                </h2>

              </div>
            );
          })}

        </section>
         {/* SUCCESS MESSAGE */}

        {success && (
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-400">

            <CheckCircle2 size={19} />

            {success}

            <button
              type="button"
              onClick={() => setSuccess("")}
              className="ml-auto"
              aria-label="Dismiss notification"
            >
              <X size={17} />
            </button>

          </div>
        )}

        {/* ERROR MESSAGE */}

        {error && !selectedBook && (
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">

            <AlertCircle size={19} />

            {error}

            <button
              type="button"
              onClick={() => setError("")}
              className="ml-auto"
              aria-label="Dismiss error"
            >
              <X size={17} />
            </button>

          </div>
        )}

         {/* FILTER SECTION */}

        <section className="mb-7 rounded-2xl border border-[#E9E6DE] bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

          <div className="mb-4">

            <h2 className="font-semibold">
              Manage Submissions
            </h2>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Search and organize submitted books.
            </p>

          </div>

          <div className="grid gap-3 md:grid-cols-3">

            {/* SEARCH */}

            <div className="relative">

              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title or author..."
                className="w-full rounded-xl border border-[#E3E1D8] bg-[#FAF9F5] py-3 pl-10 pr-4 text-sm text-[#203B30] outline-none transition focus:border-[#557363] dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
              />

            </div>

            {/* CATEGORY */}

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-xl border border-[#E3E1D8] bg-[#FAF9F5] px-4 py-3 text-sm text-[#203B30] outline-none focus:border-[#557363] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >

              <option value="all">
                All Categories
              </option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}

            </select>

            {/* SORT */}

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as SortOption)
              }
              className="rounded-xl border border-[#E3E1D8] bg-[#FAF9F5] px-4 py-3 text-sm text-[#203B30] outline-none focus:border-[#557363] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >

              <option value="newest">
                Newest First
              </option>

              <option value="oldest">
                Oldest First
              </option>

              <option value="title">
                Book Title A-Z
              </option>

            </select>

          </div>

          <div className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            Showing {filteredBooks.length} of {totalBooks} pending books
          </div>

        </section>

        
        {/* LOADING */}

        {loading && (
          <div className="rounded-2xl border border-slate-200 bg-white py-20 text-center dark:border-slate-800 dark:bg-slate-900">

            <Loader2
              size={32}
              className="mx-auto animate-spin text-emerald-600"
            />

            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              Loading submitted books...
            </p>

          </div>
        )}

        {/* EMPTY STATE */}

        {!loading && filteredBooks.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center dark:border-slate-700 dark:bg-slate-900">

            <BookOpen
              size={42}
              className="mx-auto text-slate-400"
            />

            <h3 className="mt-4 text-lg font-bold">
              {books.length === 0
                ? "No pending book submissions"
                : "No matching books found"}
            </h3>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {books.length === 0
                ? "New writer submissions will appear here."
                : "Try changing your search or filters."}
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategoryFilter("all");
                setSortBy("newest");
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >

              <RotateCcw size={16} />

              Reset Filters

            </button>

          </div>
        )}

        {/* BOOK CARDS */}

        {!loading && filteredBooks.length > 0 && (

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {filteredBooks.map((book) => (

              <article
                key={book.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E9E6DE] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#203B30]/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:shadow-black/30"
              >

                {/* COVER AND DETAILS */}

                <div className="flex gap-4 p-5">

                  <div className="h-32 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F0EEE7] dark:bg-slate-800">

                    {book.coverUrl ? (

                      <img
                        src={book.coverUrl}
                        alt={`${book.title} cover`}
                        className="h-full w-full object-cover"
                      />

                    ) : (

                      <div className="flex h-full items-center justify-center">
                        <BookOpen size={30} className="text-slate-400" />
                      </div>

                    )}

                  </div>

                  <div className="min-w-0 flex-1">

                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/40 dark:text-amber-400">

                      <Clock size={12} />

                      Pending

                    </span>

                    <h3 className="mt-3 line-clamp-2 font-bold">
                      {book.title || "Untitled Book"}
                    </h3>

                    <p className="mt-2 flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">

                      <UserRound size={14} />

                      <span className="truncate">
                        {book.authorName || "Unknown Author"}
                      </span>

                    </p>

                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                      {book.category || "Uncategorized"}
                    </p>

                  </div>

                </div>

                {/* DESCRIPTION */}

                <div className="flex-1 px-5 pb-5">

                  <p className="line-clamp-3 text-sm leading-6 text-[#718078] dark:text-slate-300">
                    {book.description || "No description provided."}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">

                    <span className="flex items-center gap-1">
                      <BookText size={14} />
                      {book.chaptersCount ?? 0} Chapters
                    </span>

                    <span className="flex items-center gap-1">
                      <CalendarDays size={14} />
                      {formatDate(book.submittedAt)}
                    </span>

                  </div>

                </div>

                {/* REVIEW BUTTON */}

                <div className="border-t border-slate-100 p-5 dark:border-slate-800">

                  <button
                    type="button"
                    onClick={() => openReview(book)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#203B30] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#315443] dark:bg-[#557363] dark:hover:bg-[#668875]"
                  >

                    <Eye size={17} />

                    Review Book

                  </button>

                </div>

              </article>

            ))}

          </div>

        )}

        {/* REVIEW MODAL */}

        {showModal && selectedBook && (

          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4">

            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="review-title"
              className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-[#E9E6DE] bg-[#FAF9F5] p-5 text-[#203B30] shadow-2xl dark:border-slate-700 dark:bg-slate-950 dark:text-white sm:rounded-3xl sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >

              {/* HEADER */}

              <div className="mb-6 flex items-center justify-between">

                <div>

                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                    BookNest Administration
                  </p>

                  <h2
                    id="review-title"
                    className="mt-2 text-xl font-bold sm:text-2xl"
                  >
                    Review Book Submission
                  </h2>

                </div>

                <button
                  type="button"
                  onClick={closeReview}
                  disabled={Boolean(processingId)}
                  className="rounded-2xl border border-[#E9E6DE] bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>

              </div>

              {/* BOOK INFORMATION */}

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">

                <div className="flex flex-col gap-5 sm:flex-row">

                  {/* COVER */}

                  <div className="h-44 w-32 shrink-0 overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800">

                    {selectedBook.coverUrl ? (

                      <img
                        src={selectedBook.coverUrl}
                        alt={selectedBook.title}
                        className="h-full w-full object-cover"
                      />

                    ) : (

                      <div className="flex h-full items-center justify-center">
                        <BookOpen size={35} />
                      </div>

                    )}

                  </div>

                  {/* MAIN DETAILS */}

                  <div className="min-w-0 flex-1">

                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/40 dark:text-amber-400">
                      Pending Approval
                    </span>

                    <h3 className="mt-4 text-xl font-bold">
                      {selectedBook.title}
                    </h3>

                    {selectedBook.subtitle && (
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {selectedBook.subtitle}
                      </p>
                    )}

                    <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                      Author: {selectedBook.authorName || "Unknown"}
                    </p>

                    <p className="mt-1 break-all text-sm text-slate-500 dark:text-slate-400">
                      {selectedBook.authorEmail || "No email provided"}
                    </p>

                  </div>

                </div>

                {/* DETAILS GRID */}

                <div className="mt-6 grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2 dark:border-slate-700">

                  {[
                    ["Category", selectedBook.category],
                    ["Subcategory", selectedBook.subcategory],
                    ["Language", selectedBook.language],
                    ["Chapters", selectedBook.chaptersCount],
                    ["Genres", selectedBook.genre?.join(", ")],
                    ["Tags", selectedBook.tags?.join(", ")],
                    ["Writing Style", selectedBook.writingStyle],
                    ["Point of View", selectedBook.pointOfView],
                    ["Estimated Word Count", selectedBook.estimatedWordCount],
                    ["Series", selectedBook.seriesName],
                    ["Series Number", selectedBook.seriesNumber],
                    ["ISBN", selectedBook.isbn],
                    ["Publisher", selectedBook.publisher],
                    ["Publication Date", selectedBook.publicationDate],
                    ["Copyright", selectedBook.copyright],
                    ["Visibility", selectedBook.visibility],
                    ["Submitted", formatDate(selectedBook.submittedAt)],
                  ].map(([label, value]) => (

                    <div key={String(label)}>

                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {label}
                      </p>

                      <p className="mt-1 break-words text-sm font-medium">
                        {value === null ||
                        value === undefined ||
                        value === ""
                          ? "Not provided"
                          : String(value)}
                      </p>

                    </div>

                  ))}

                </div>

                {/* DESCRIPTION */}

                <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-700">

                  <h4 className="mb-2 font-semibold">
                    Book Description
                  </h4>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {selectedBook.description || "No description provided."}
                  </p>

                </div>

                {/* SYNOPSIS */}

                <div className="mt-5">

                  <h4 className="mb-2 font-semibold">
                    Synopsis
                  </h4>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {selectedBook.synopsis || "No synopsis provided."}
                  </p>

                </div>

                {/* OUTLINE */}

                <div className="mt-5">

                  <h4 className="mb-2 font-semibold">
                    Book Outline
                  </h4>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {selectedBook.bookOutline || "No outline provided."}
                  </p>

                </div>

                {/* CHARACTERS */}

                <div className="mt-5">

                  <h4 className="mb-2 font-semibold">
                    Main Characters / Topics
                  </h4>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {selectedBook.mainCharacters || "Not provided."}
                  </p>

                </div>

              </div>

              {/* PDF PREVIEW */}

              {/* <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-700">

                <h4 className="mb-3 font-semibold">
                  Book PDF Preview
                </h4>

                <Link
                  href={`/write/${selectedBook.id}/preview?format=pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#203B30] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#315443] dark:bg-[#557363] dark:hover:bg-[#668875]"
                >

                  <Eye size={17} />

                  View Complete PDF

                </Link>

              </div> */}

              <div className="mt-6 border-t pt-5">

  <h4 className="mb-3 font-semibold">
    Book PDF Preview
  </h4>

  <Link
    href={`/write/${selectedBook.id}/preview?format=pdf`}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 rounded-xl bg-[#203B30] px-5 py-3 text-sm font-semibold text-white"
  >
    <Eye size={17} />
    View Complete PDF
  </Link>

</div>

              {/* REJECTION REASON */}

              <div className="mt-6">

                <label
                  htmlFor="rejection-reason"
                  className="mb-2 block text-sm font-semibold"
                >
                  Rejection Reason

                  <span className="ml-1 text-xs font-normal text-slate-400">
                    (Required only when rejecting)
                  </span>

                </label>

                <textarea
                  id="rejection-reason"
                  rows={4}
                  value={rejectionReason}
                  onChange={(e) =>
                    setRejectionReason(e.target.value)
                  }
                  disabled={Boolean(processingId)}
                  placeholder="Explain what the writer needs to correct..."
                  className="w-full resize-y rounded-xl border border-[#E3E1D8] bg-white p-4 text-sm text-[#203B30] outline-none focus:border-[#557363] focus:ring-2 focus:ring-[#557363]/20 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
                />

              </div>

              {/* MODAL ERROR */}

              {error && (
                <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">

                  <div className="flex items-center gap-2">
                    <AlertCircle size={17} />
                    {error}
                  </div>

                </div>
              )}

              {/* ACTION BUTTONS */}

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                {/* REJECT */}

                <button
                  type="button"
                  onClick={() => void reviewBook("reject")}
                  disabled={Boolean(processingId)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900/50 dark:hover:bg-red-950/30"
                >

                  {processingId === selectedBook.id ? (
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />
                  ) : (
                    <XCircle size={17} />
                  )}

                  Reject Book

                </button>

                {/* APPROVE */}

                <button
                  type="button"
                  onClick={() => void reviewBook("approve")}
                  disabled={Boolean(processingId)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#203B30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#315443] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#557363] dark:hover:bg-[#668875]"
                >

                  {processingId === selectedBook.id ? (
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />
                  ) : (
                    <Check size={17} />
                  )}

                  Approve & Publish

                </button>

              </div>

              <p className="mt-4 text-center text-xs text-slate-400">
                Please verify all book information before publishing.
              </p>

            </div>

          </div>

        )}

      </div>

    </main>
  );

}



