
// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   BookOpen,
//   FileUp,
//   ImagePlus,
//   Plus,
//   Search,
//   Pencil,
//   Trash2,
//   X,
// } from "lucide-react";

// type Book = {
//   id: number;
//   title: string;
//   author: string;
//   category: string;
//   cover: string;
//   description: string;
//   format?: "text" | "pdf" | "epub";
//   status?: "draft" | "published";
// };

// const emptyForm = {
//   title: "",
//   author: "",
//   category: "Fiction",
//   description: "",
//   format: "pdf" as "text" | "pdf" | "epub",
//   status: "draft" as "draft" | "published",
// };

// export default function AdminBooksPage() {
//   const [books, setBooks] = useState<Book[]>([]);
//   const [search, setSearch] = useState("");
//   const [showForm, setShowForm] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [form, setForm] = useState(emptyForm);
//   const [cover, setCover] = useState<File | null>(null);
//   const [ebook, setEbook] = useState<File | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   async function loadBooks() {
//     try {
//       const response = await fetch("/api/books");
//       if (!response.ok) throw new Error("Could not load books.");

//       const data = await response.json();
//       setBooks(Array.isArray(data.books) ? data.books : []);
//     } catch {
//       setError("Unable to load books. Check your API.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadBooks();
//   }, []);

//   const filteredBooks = books.filter((book) =>
//     `${book.title} ${book.author} ${book.category}`
//       .toLowerCase()
//       .includes(search.toLowerCase())
//   );

//   function openAddForm() {
//     setEditingId(null);
//     setForm(emptyForm);
//     setCover(null);
//     setEbook(null);
//     setError("");
//     setShowForm(true);
//   }

//   function openEditForm(book: Book) {
//     setEditingId(book.id);
//     setForm({
//       title: book.title,
//       author: book.author,
//       category: book.category,
//       description: book.description,
//       format: book.format || "text",
//       status: book.status || "published",
//     });
//     setCover(null);
//     setEbook(null);
//     setError("");
//     setShowForm(true);
//   }

//   async function saveBook(event: React.FormEvent<HTMLFormElement>) {
//     event.preventDefault();
//     setSaving(true);
//     setError("");

//     try {
//       if (!editingId && form.format !== "text" && !ebook) {
//         throw new Error("Please select an ebook file.");
//       }

//       const payload = new FormData();

//       Object.entries(form).forEach(([key, value]) => {
//         payload.append(key, value);
//       });

//       if (cover) payload.append("cover", cover);
//       if (ebook) payload.append("ebook", ebook);

//       const response = await fetch(
//         editingId
//           ? `/api/books/${editingId}`
//           : "/api/books",
//         {
//           method: editingId ? "PATCH" : "POST",
//           body: payload,
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Unable to save book.");
//       }

//       setShowForm(false);
//       await loadBooks();
//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "Something went wrong."
//       );
//     } finally {
//       setSaving(false);
//     }
//   }

//   async function deleteBook(id: number) {
//     if (!window.confirm("Delete this book permanently?")) return;

//     try {
//       const response = await fetch(`/api/books/${id}`, {
//         method: "DELETE",
//       });

//       if (!response.ok) {
//         const data = await response.json();
//         throw new Error(data.error || "Delete failed.");
//       }

//       setBooks((previous) =>
//         previous.filter((book) => book.id !== id)
//       );
//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "Unable to delete book."
//       );
//     }
//   }

//   const published = books.filter(
//     (book) => book.status === "published"
//   ).length;

//   const drafts = books.filter(
//     (book) => book.status === "draft"
//   ).length;

//   return (
//     <main className="min-h-screen bg-[#F7F5F0] text-[#243D30]">
//       <header className="border-b border-[#E5E1D8] bg-white px-5 py-4">
//         <div className="mx-auto flex max-w-7xl items-center justify-between">
//           <Link href="/" className="text-xl font-bold">
//             📖 BookNest
//             <span className="ml-2 text-sm font-normal text-[#779477]">
//               Admin
//             </span>
//           </Link>

//           <Link href="/" className="text-sm underline">
//             <ArrowLeft className="mr-1 inline" size={16} />
//             View library
//           </Link>
//         </div>
//       </header>

//       <div className="mx-auto max-w-7xl px-5 py-10">
//         <div className="flex flex-wrap items-center justify-between gap-4">
//           <div>
//             <p className="text-sm uppercase tracking-widest text-[#779477]">
//               Library management
//             </p>
//             <h1 className="mt-2 text-3xl font-bold">
//               Your books
//             </h1>
//             <p className="mt-2 text-sm text-[#77766F]">
//               Add, organize, and manage your ebook collection.
//             </p>
//           </div>

//           <button
//             onClick={openAddForm}
//             className="rounded-full bg-[#244B3A] px-5 py-3 text-white"
//           >
//             <Plus className="mr-2 inline" size={18} />
//             Add book
//           </button>
//         </div>

//         <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
//           {[
//             { label: "Total books", value: books.length, icon: BookOpen },
//             { label: "Published", value: published, icon: BookOpen },
//             { label: "Drafts", value: drafts, icon: FileUp },
//           ].map((item) => (
//             <div
//               key={item.label}
//               className="rounded-2xl border border-[#E5E1D8] bg-white p-5"
//             >
//               <item.icon className="text-[#779477]" size={22} />
//               <p className="mt-4 text-sm text-[#77766F]">
//                 {item.label}
//               </p>
//               <p className="mt-1 text-3xl font-bold">
//                 {item.value}
//               </p>
//             </div>
//           ))}
//         </div>

//         <section className="mt-8 rounded-2xl border border-[#E5E1D8] bg-white p-5">
//           <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 py-3 sm:max-w-md">
//             <Search size={19} />
//             <input
//               value={search}
//               onChange={(event) => setSearch(event.target.value)}
//               placeholder="Search title, author, category..."
//               className="w-full outline-none"
//             />
//           </div>

//           {error && (
//             <p role="alert" className="mt-4 text-sm text-red-600">
//               {error}
//             </p>
//           )}

//           {loading ? (
//             <p className="py-12 text-center">Loading books...</p>
//           ) : (
//             <div className="mt-6 overflow-x-auto">
//               <table className="w-full min-w-\[700px] text-left text-sm">
//                 <thead className="border-b border-[#E5E1D8] text-[#77766F]">
//                   <tr>
//                     <th className="px-3 py-4">Book</th>
//                     <th className="px-3 py-4">Category</th>
//                     <th className="px-3 py-4">Format</th>
//                     <th className="px-3 py-4">Status</th>
//                     <th className="px-3 py-4 text-right">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filteredBooks.map((book) => (
//                     <tr
//                       key={book.id}
//                       className="border-b border-[#F0EEE8] last:border-0"
//                     >
//                       <td className="px-3 py-4">
//                         <div className="flex items-center gap-3">
//                           <img
//                             src={book.cover || "/book-placeholder.png"}
//                             alt=""
//                             className="h-14 w-10 rounded object-cover"
//                           />
//                           <div>
//                             <p className="font-semibold">{book.title}</p>
//                             <p className="mt-1 text-[#77766F]">
//                               {book.author}
//                             </p>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="px-3 py-4">{book.category}</td>
//                       <td className="px-3 py-4 uppercase">
//                         {book.format || "text"}
//                       </td>
//                       <td className="px-3 py-4">
//                         <span className="rounded-full bg-[#EEF3EC] px-3 py-1 text-xs">
//                           {book.status || "published"}
//                         </span>
//                       </td>
//                       <td className="px-3 py-4">
//                         <div className="flex justify-end gap-3">
//                           <button
//                             onClick={() => openEditForm(book)}
//                             aria-label={`Edit ${book.title}`}
//                             className="rounded-lg border p-2"
//                           >
//                             <Pencil size={16} />
//                           </button>
//                           <button
//                             onClick={() => deleteBook(book.id)}
//                             aria-label={`Delete ${book.title}`}
//                             className="rounded-lg border p-2 text-red-600"
//                           >
//                             <Trash2 size={16} />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>

//               {!filteredBooks.length && (
//                 <p className="py-12 text-center text-[#77766F]">
//                   No books found. Try another search or add a book.
//                 </p>
//               )}
//             </div>
//           )}
//         </section>
//       </div>

//       {showForm && (
//         <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 p-4">
//           <div className="mx-auto my-6 max-w-2xl rounded-2xl bg-white p-6 shadow-xl sm:p-8">
//             <div className="flex items-center justify-between">
//               <h2 className="text-2xl font-bold">
//                 {editingId ? "Edit book" : "Add a new book"}
//               </h2>
//               <button
//                 onClick={() => setShowForm(false)}
//                 aria-label="Close form"
//                 className="rounded-full border p-2"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             <form onSubmit={saveBook} className="mt-6 space-y-5">
//               <div className="grid gap-5 sm:grid-cols-2">
//                 <label className="text-sm font-medium">
//                   Book title *
//                   <input
//                     required
//                     value={form.title}
//                     onChange={(e) =>
//                       setForm({ ...form, title: e.target.value })
//                     }
//                     className="mt-2 w-full rounded-xl border p-3 font-normal"
//                     placeholder="Enter book title"
//                   />
//                 </label>

//                 <label className="text-sm font-medium">
//                   Author *
//                   <input
//                     required
//                     value={form.author}
//                     onChange={(e) =>
//                       setForm({ ...form, author: e.target.value })
//                     }
//                     className="mt-2 w-full rounded-xl border p-3 font-normal"
//                     placeholder="Author name"
//                   />
//                 </label>

//                 <label className="text-sm font-medium">
//                   Category *
//                   <select
//                     value={form.category}
//                     onChange={(e) =>
//                       setForm({ ...form, category: e.target.value })
//                     }
//                     className="mt-2 w-full rounded-xl border bg-white p-3 font-normal"
//                   >
//                     {[
//                       "Fiction",
//                       "Fantasy",
//                       "Mystery",
//                       "Romance",
//                       "Science",
//                       "Technology",
//                       "Business",
//                       "Education",
//                       "Other",
//                     ].map((category) => (
//                       <option key={category}>{category}</option>
//                     ))}
//                   </select>
//                 </label>

//                 <label className="text-sm font-medium">
//                   Ebook format *
//                   <select
//                     value={form.format}
//                     onChange={(e) =>
//                       setForm({
//                         ...form,
//                         format: e.target.value as typeof form.format,
//                       })
//                     }
//                     className="mt-2 w-full rounded-xl border bg-white p-3 font-normal"
//                   >
//                     <option value="pdf">PDF</option>
//                     <option value="epub">EPUB</option>
//                     <option value="text">Plain text</option>
//                   </select>
//                 </label>
//               </div>

//               <label className="block text-sm font-medium">
//                 Description *
//                 <textarea
//                   required
//                   rows={3}
//                   value={form.description}
//                   onChange={(e) =>
//                     setForm({ ...form, description: e.target.value })
//                   }
//                   className="mt-2 w-full rounded-xl border p-3 font-normal"
//                   placeholder="Describe this book..."
//                 />
//               </label>

//               <div className="grid gap-5 sm:grid-cols-2">
//                 <label className="cursor-pointer rounded-xl border border-dashed p-4">
//                   <ImagePlus className="mb-2 text-[#779477]" size={24} />
//                   <span className="block text-sm font-medium">
//                     Cover image
//                   </span>
//                   <span className="mt-1 block text-xs text-[#77766F]">
//                     {cover?.name || "Choose JPG, PNG, or WebP"}
//                   </span>
//                   <input
//                     type="file"
//                     accept="image/jpeg,image/png,image/webp"
//                     className="mt-3 block w-full text-xs"
//                     onChange={(e) =>
//                       setCover(e.target.files?.[0] || null)
//                     }
//                   />
//                 </label>

//                 <label className="cursor-pointer rounded-xl border border-dashed p-4">
//                   <FileUp className="mb-2 text-[#779477]" size={24} />
//                   <span className="block text-sm font-medium">
//                     Ebook file
//                   </span>
//                   <span className="mt-1 block text-xs text-[#77766F]">
//                     {ebook?.name || "Choose PDF or EPUB"}
//                   </span>
//                   <input
//                     type="file"
//                     accept={
//                       form.format === "pdf"
//                         ? ".pdf,application/pdf"
//                         : form.format === "epub"
//                           ? ".epub,application/epub+zip"
//                           : ".txt,text/plain"
//                     }
//                     required={!editingId && form.format !== "text"}
//                     className="mt-3 block w-full text-xs"
//                     onChange={(e) =>
//                       setEbook(e.target.files?.[0] || null)
//                     }
//                   />
//                 </label>
//               </div>

//               {form.format === "text" && (
//                 <p className="text-xs text-[#77766F]">
//                   For text books, upload a TXT file or add a text-content
//                   field to this form and save its content in your database.
//                 </p>
//               )}

//               <label className="block text-sm font-medium">
//                 Publishing status
//                 <select
//                   value={form.status}
//                   onChange={(e) =>
//                     setForm({
//                       ...form,
//                       status: e.target.value as typeof form.status,
//                     })
//                   }
//                   className="mt-2 w-full rounded-xl border bg-white p-3 font-normal"
//                 >
//                   <option value="draft">Save as draft</option>
//                   <option value="published">Publish to library</option>
//                 </select>
//               </label>

//               {error && (
//                 <p role="alert" className="text-sm text-red-600">
//                   {error}
//                 </p>
//               )}

//               <div className="flex flex-wrap justify-end gap-3 pt-2">
//                 <button
//                   type="button"
//                   onClick={() => setShowForm(false)}
//                   className="rounded-full border px-5 py-3"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   disabled={saving}
//                   type="submit"
//                   className="rounded-full bg-[#244B3A] px-6 py-3 text-white disabled:opacity-60"
//                 >
//                   {saving
//                     ? "Saving..."
//                     : editingId
//                       ? "Update book"
//                       : "Save book"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }






"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";
import { categories } from "@/lib/books";
import {
  ArrowLeft,
  BookOpen,
  FileUp,
  ImagePlus,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

type Book = {
  bookId: string;
  title: string;
  author: string;
  category: string;
  description: string;
  format: "PDF" | "EPUB";
  coverUrl?: string;
  isPublished: boolean;
  createdAt?: string;
};

const emptyForm = {
  title: "",
  author: "",
  category: " ",
  description: "",
  format: "pdf" as "pdf" | "text" | "epub",
  status: "draft" as "draft" | "published",
};

export default function AdminBooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [cover, setCover] = useState<File | null>(null);
  const [ebook, setEbook] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [adminToken, setAdminToken] = useState("");

  const router = useRouter();

const [authChecking, setAuthChecking] = useState(true);
const [adminEmail, setAdminEmail] = useState("");
const [loggingOut, setLoggingOut] = useState(false);

async function checkAdminSession() {
  try {
    const response = await fetch("/api/auth/me", {
      method: "GET",
      credentials: "same-origin",
      cache: "no-store",
    });

    if (!response.ok) {
      router.replace("/admin/login");
      return;
    }

    const data = await response.json();

    if (!data.success || data.admin?.role !== "admin") {
      router.replace("/admin/login");
      return;
    }

    setAdminEmail(data.admin.email);
    setAuthChecking(false);
  } catch (error) {
    console.error("Admin session check failed:", error);
    router.replace("/admin/login");
  }
}

useEffect(() => {
  checkAdminSession();
}, []);

async function handleLogout() {
  try {
    setLoggingOut(true);

    const response = await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "same-origin",
    });

    if (!response.ok) {
      throw new Error("Unable to logout.");
    }

    router.replace("/admin/login");
    router.refresh();
  } catch (error) {
    console.error("Logout error:", error);
    setError("Logout failed. Please try again.");
    setLoggingOut(false);
  }
}

async function loadBooks() {
  try {
    setLoading(true);
    setError("");

    const response = await fetch("/api/admin/books", {
      method: "GET",
      credentials: "same-origin",
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Could not load books.");
    }

    setBooks(Array.isArray(data.books) ? data.books : []);
  } catch (error) {
    setError(
      error instanceof Error ? error.message : "Unable to load books."
    );
  } finally {
    setLoading(false);
  }
}

useEffect(() => {
  loadBooks();
}, []);
  const filteredBooks = books.filter((book) =>
    `${book.title} ${book.author} ${book.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );



  function openAddForm() {
    setEditingId(null);
    setForm(emptyForm);
    setCover(null);
    setEbook(null);
    setError("");
    setShowForm(true);
  }

  function openEditForm(book: Book) {
  setEditingId(book.bookId);

  setForm({
    title: book.title,
    author: book.author,
    category: book.category || "Fiction",
    description: book.description || "",
    format: book.format.toLowerCase() as "pdf" | "epub",
    status: book.isPublished ? "published" : "draft",
  });

  setCover(null);
  setEbook(null);
  setError("");
  setShowForm(true);
}
async function saveBook(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  if (saving) return;

  setSaving(true);
  setError("");

  try {
    const isEditing = Boolean(editingId);

    if (!isEditing && !ebook) {
      throw new Error("Please select an ebook file.");
    }

    const payload = new FormData();

    payload.append("title", form.title.trim());
    payload.append("author", form.author.trim());
    payload.append("description", form.description.trim());
    payload.append("category", form.category);
    payload.append("format", form.format.toUpperCase());

    payload.append(
      "isPublished",
      String(form.status === "published")
    );

    if (cover) {
      payload.append("cover", cover);
    }

    if (ebook) {
      payload.append("file", ebook);
    }

    const url = isEditing
      ? `/api/admin/books/${encodeURIComponent(editingId!)}`
      : "/api/admin/books";

    const response = await fetch(url, {
      method: isEditing ? "PATCH" : "POST",
      credentials: "same-origin",
      body: payload,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || data.error ||
        (isEditing ? "Unable to update book." : "Unable to create book.")
      );
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setCover(null);
    setEbook(null);

    await loadBooks();

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Something went wrong."
    );
  } finally {
    setSaving(false);
  }
}

async function deleteBook(id: string) {
  if (!window.confirm("Delete this book permanently?")) return;

  try {
    const response = await fetch(`/api/admin/books/${id}`, {
      method: "DELETE",
      credentials: "same-origin",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || "Delete failed.");
    }

    setBooks((previous) =>
      previous.filter((book) => book.bookId !== id)
    );

    setError("");
  } catch (err) {
    setError(
      err instanceof Error ? err.message : "Unable to delete book."
    );
  }
}


 const published = books.filter((book) => book.isPublished).length;

const drafts = books.filter((book) => !book.isPublished).length;


if (authChecking) {
  return (
    // <main className="flex min-h-screen items-center justify-center bg-[#F7F5F0]">
    //   <div className="text-center">
    //     <ShieldCheck
    //       size={36}
    //       className="mx-auto mb-3 text-[#244B3A]"
    //     />
    //     <p className="font-semibold text-[#243D30]">
    //       Verifying administrator...
    //     </p>
    //   </div>
    // </main>
    // <main className="theme-bg theme-text flex min-h-screen items-center justify-center">
    //   <div className="text-center">
    //     <ShieldCheck size={36} className="mx-auto mb-3 text-[var(--primary)]" />
    //     <p className="font-semibold text-[var(--heading)]">
    //       Verifying administrator...
    //     </p>
    //   </div>
    // </main>

    <main className="theme-bg theme-text min-h-screen">
  <div className="mx-auto max-w-7xl animate-pulse space-y-6 p-6">
    <div className="h-8 w-48 rounded-lg bg-[var(--surface-secondary)]" />
    <div className="h-32 rounded-xl bg-[var(--surface-secondary)]" />
    <div className="h-64 rounded-xl bg-[var(--surface-secondary)]" />
  </div>
</main>
  );
}
  return (
    // <main className="min-h-screen bg-[#F7F5F0] text-[#243D30]">
      <main className="min-h-screen theme-bg theme-text">
     {/* <header className="border-b border-[#E5E1D8] bg-white px-5 py-4">
  <div className="mx-auto flex max-w-7xl items-center justify-between">
    <Link href="/" className="text-xl font-bold">
      📖 BookNest
      <span className="ml-2 text-sm font-normal text-[#779477]">
        Admin
      </span>
    </Link> */}

       {/* <header className="sticky top-0 z-30 border-b theme-border bg-[var(--background)]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6"> */}
        {/* <Link href="/" className="min-w-0">
          <span className="text-lg font-bold text-[var(--heading)] sm:text-xl">
            📖 BookNest
          </span>
          <span className="ml-2 text-xs font-medium text-[var(--accent)] sm:text-sm">
            Admin
          </span>
        </Link> */}

    {/* <div className="flex items-center gap-3 sm:gap-4">
      <Link
        href="/"
        className="hidden text-sm underline sm:inline-flex"
      >
        <ArrowLeft className="mr-1 inline" size={16} />
        View library
      </Link> */}

            {/* <div className="flex shrink-0 items-center gap-2 sm:gap-4"> */}
          {/* <Link
            href="/"
            className="hidden items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--heading)] sm:flex"
          >
            <ArrowLeft size={16} />
            View Library
          </Link> */}

      {/* <div className="hidden text-right sm:block">
        <p className="text-xs text-[#77766F]">Logged in as</p>
        <p className="text-sm font-semibold">{adminEmail}</p>
      </div> */}

      {/* <div className="hidden text-right md:block">
            <p className="text-xs text-[var(--muted)]">Logged in as</p>
            <p className="max-w-[180px] truncate text-sm font-semibold">
              {adminEmail}
            </p>
          </div> */}

      {/* <button
        onClick={handleLogout}
        disabled={loggingOut}
        className="flex items-center gap-2 rounded-full border border-[#E5E1D8] px-4 py-2.5 text-sm font-medium hover:bg-[#F7F5F0] disabled:opacity-50"
      >
        <LogOut size={16} />
        {loggingOut ? "Logging out..." : "Logout"}
      </button> */}

        {/* <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center gap-2 rounded-full border theme-border px-3 py-2 text-xs font-semibold transition hover:bg-[var(--surface-hover)] disabled:opacity-50 sm:px-4 sm:text-sm"
          >
            <LogOut size={16} />
            <span className="hidden xs:inline">
              {loggingOut ? "Logging out..." : "Logout"}
            </span>
          </button> */}
    {/* </div>
  </div>
</header> */}
      {/* <div className="mx-auto max-w-7xl px-5 py-10"> */}
         <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
        {/* <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-widest text-[#779477]">
              Library management
            </p>
            <h1 className="mt-2 text-3xl font-bold">
              Your books
            </h1>
            <p className="mt-2 text-sm text-[#77766F]">
              Add, organize, and manage your ebook collection.
            </p>
          </div> */}
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
            Library Management
          </p>
          <h1 className="mt-2 text-2xl font-bold text-[var(--heading)] sm:text-3xl">
            Your Books
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Add, organize, and manage your ebook collection.
          </p>
        </div>
        <Link href="/admin/write/review">
  Book Review
</Link>


          <button
            onClick={openAddForm}
            // className="rounded-full bg-[#244B3A] px-5 py-3 text-white"
             className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#244B3A] px-5 py-3 font-semibold text-white transition hover:bg-[#315D48] sm:w-auto"
          >
            {/* <Plus className="mr-2 inline" size={18} /> */}
              <Plus size={19} />
            Add book
          </button>
        </div>

        {/* <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"> */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {[
            { label: "Total books", value: books.length, icon: BookOpen },
            { label: "Published", value: published, icon: BookOpen },
            { label: "Drafts", value: drafts, icon: FileUp },
          ].map((item) => (
            <div
              key={item.label}
              // className="rounded-2xl border border-[#E5E1D8] bg-white p-5"
              className="rounded-2xl border theme-border theme-card p-4 sm:p-5"
            >
               <div className="flex items-center justify-between">
              <p className="text-sm text-[var(--muted)]">{item.label}</p>
              <item.icon size={21} className="text-[var(--primary)]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[var(--heading)]">
              {item.value}
            </p>
          </div>
        ))}
              {/* <item.icon className="text-[#779477]" size={22} />
              <p className="mt-4 text-sm text-[#77766F]">
                {item.label}
              </p>
              <p className="mt-1 text-3xl font-bold">
                {item.value}
              </p>
            </div>
          ))} */}
        </div>

        {/* <section className="mt-8 rounded-2xl border border-[#E5E1D8] bg-white p-5">
          <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 py-3 sm:max-w-md"> */}
             <section className="mt-7 rounded-2xl border theme-border theme-card p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

           <div>
            <h2 className="text-lg font-bold text-[var(--heading)]">
              All Books
            </h2>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Manage your uploaded ebooks
            </p>
          </div>




            {/* <Search size={19} /> */}
             <div className="flex w-full items-center gap-2 rounded-xl border theme-border theme-input px-3 py-3 sm:max-w-sm">
            <Search size={18} className="shrink-0 text-[var(--muted)]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search title, author, category..."
               className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
              // className="w-full outline-none"
            />
          </div>
          </div>

          {error && (
            <p role="alert"  className="mt-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {loading ? (
            // <p className="py-12 text-center">Loading books...</p>
              <div className="py-16 text-center text-sm text-[var(--muted)]">
            Loading books...
          </div>
          ) : (
<>
              {/* MOBILE BOOK CARDS */}
            <div className="mt-5 grid grid-cols-1 gap-3 md:hidden">
              {filteredBooks.map((book) => (
                <article
                  key={book.bookId}
                  className="flex gap-3 rounded-xl border theme-border theme-surface p-3"
                >
                  <div className="h-24 w-16 shrink-0 overflow-hidden rounded-lg bg-[var(--surface-secondary)]">
                    <img
                      src={`/api/books/${encodeURIComponent(book.bookId)}/cover`}
                      alt={book.title}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 text-sm font-bold text-[var(--heading)]">
                      {book.title}
                    </h3>
                    <p className="mt-1 truncate text-xs text-[var(--muted)]">
                      {book.author}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[var(--surface-secondary)] px-2 py-1 text-[10px] text-[var(--foreground)]">
                        {book.category}
                      </span>
                      <span className="rounded-full bg-[var(--surface-secondary)] px-2 py-1 text-[10px] uppercase text-[var(--foreground)]">
                        {book.format || "TEXT"}
                      </span>
                      <span
                        className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                          book.isPublished
                            ? "bg-green-500/10 text-green-600"
                            : "bg-amber-500/10 text-amber-600"
                        }`}
                      >
                        {book.isPublished ? "Published" : "Draft"}
                      </span>
                    </div>

                      {/* DATE & TIME */}
        <div className="mt-3 flex items-center gap-2 text-[11px] text-[var(--muted)]">
          <span className="font-medium text-[var(--foreground)]">
            Added:
          </span>
           {book.createdAt ? (
            <>
              <span>
                {new Date(book.createdAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>

              <span>•</span>

              <span>
                {new Date(book.createdAt).toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })}
              </span>
            </>
          ) : (
            <span>Not available</span>
          )}
        </div>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEditForm(book)}
                        aria-label={`Edit ${book.title}`}
                        className="flex items-center gap-1 rounded-lg border theme-border px-3 py-2 text-xs font-medium hover:bg-[var(--surface-hover)]"
                      >
                        <Pencil size={14} /> Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteBook(book.bookId)}
                        aria-label={`Delete ${book.title}`}
                        className="flex items-center gap-1 rounded-lg border border-red-500/20 px-3 py-2 text-xs text-red-600 hover:bg-red-500/10"
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>


            {/* <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-\[700px] text-left text-sm">
                <thead className="border-b border-[#E5E1D8] text-[#77766F]">
                  <tr>
                    <th className="px-3 py-4">Book</th>
                    <th className="px-3 py-4">Category</th>
                    <th className="px-3 py-4">Format</th>
                    <th className="px-3 py-4">Status</th>
                    <th className="px-3 py-4 text-right">Actions</th>
                  </tr>
                </thead> */}

                  {/* DESKTOP TABLE */}
            <div className="mt-5 hidden overflow-x-auto md:block">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead className="border-b theme-border text-[var(--muted)]">
                  <tr>
                    <th className="px-3 py-4 font-semibold">Book</th>
                    <th className="px-3 py-4 font-semibold">Category</th>
                    <th className="px-3 py-4 font-semibold">Format</th>
                    <th className="px-3 py-4 font-semibold">Status</th>
                     <th className="px-3 py-4 font-semibold">Date & Time</th>
                    <th className="px-3 py-4 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBooks.map((book) => (
                    <tr
                      key={book.bookId}
                      // className="border-b border-[#F0EEE8] last:border-0"
                       className="border-b theme-border last:border-0 hover:bg-[var(--surface-hover)]"
                    >
                      {/* <td className="px-3 py-4">
                        <div className="flex items-center gap-3"> */}
                     <td className="px-3 py-4">
                        <div className="flex items-center gap-3">
                          {/* <div className="h-14 w-10 shrink-0 overflow-hidden rounded bg-[var(--surface-secondary)]"></div> */}
                          



                          <img
  src={`/api/books/${book.bookId}/cover`}
  alt={book.title}
  className="h-14 w-10 rounded object-cover"
    // className="h-full w-full object-cover"
  onError={(e) => {
    e.currentTarget.style.visibility = "hidden";
  }}
/>
                          <div className="min-w-0">
                            {/* <p className="font-semibold"> */}
                            <p className="font-semibold text-[var(--heading)]">
                              {book.title}</p>
                            {/* <p className="mt-1 text-[#77766F]"> */}
                              <p className="mt-1 text-xs text-[var(--muted)]">
                              {book.author}
                            </p>
                          </div>
                        </div>
                      </td>
                      {/* <td className="px-3 py-4">{book.category}</td>
                      <td className="px-3 py-4 uppercase">
                        {book.format || "text"}
                      </td>
                      <td className="px-3 py-4"> */}

                        <td className="px-3 py-4">{book.category}</td>
                      <td className="px-3 py-4 uppercase">{book.format || "TEXT"}</td>
                      

                      <td className="px-3 py-4">

                        {/* <span className="rounded-full bg-[#EEF3EC] px-3 py-1 text-xs">
                         {book.isPublished ? "published" : "draft"}
                        </span> */}

                          <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            book.isPublished
                              ? "bg-green-500/10 text-green-600"
                              : "bg-amber-500/10 text-amber-600"
                          }`}
                        >
                          {book.isPublished ? "Published" : "Draft"}
                        </span>
                      </td>

                      <td className="px-3 py-4">
  {book.createdAt ? (
    <div className="min-w-[130px]">
      <p className="font-medium text-[var(--foreground)]">
        {new Date(book.createdAt).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}
      </p>
      <p className="mt-1 text-xs text-[var(--muted)]">
        {new Date(book.createdAt).toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })}
      </p>
    </div>
  ) : (
    <span className="text-xs text-[var(--muted)]">Not available</span>
  )}
</td>

                      {/* <td className="px-3 py-4">
                        <div className="flex justify-end gap-3">
                          <button
                            onClick={() => openEditForm(book)}
                            aria-label={`Edit ${book.title}`}
                            className="rounded-lg border p-2"
                          >
                            <Pencil size={16} />
                          </button> */}
                          
                           <td className="px-3 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openEditForm(book)}
                            aria-label={`Edit ${book.title}`}
                            className="rounded-lg border theme-border p-2 hover:bg-[var(--surface-hover)]"
                          >
                            <Pencil size={16} />
                          </button>


                          <button
                            onClick={() => deleteBook(book.bookId)}
                            aria-label={`Delete ${book.title}`}
                            // className="rounded-lg border p-2 text-red-600"
                               className="rounded-lg border border-red-500/20 p-2 text-red-600 hover:bg-red-500/10"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {!filteredBooks.length && (
                // <p className="py-12 text-center text-[#77766F]">
                //   No books found. Try another search or add a book.
                // </p>
                 <div className="py-14 text-center">
                <BookOpen size={35} className="mx-auto text-[var(--muted)]" />
                <p className="mt-3 font-semibold text-[var(--heading)]">
                  No books found
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Try another search or add a new book.
                </p>
              </div>
              )}
            </div>
            </>
          )}
          
        </section>
        
      </div>

      
{/* ADD / EDIT BOOK EDITOR */}
{showForm && (
  <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm">
  {/* <div className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-black/60 backdrop-blur-sm"> */}
    <div className="min-h-full p-0 sm:p-5 lg:p-8">
      <div className="mx-auto flex min-h-[100dvh] w-full max-w-5xl flex-col overflow-hidden border theme-border theme-bg shadow-2xl sm:min-h-0 sm:rounded-3xl">
{/* <div className="mx-auto flex h-full min-h-0 w-full max-w-5xl flex-col overflow-hidden border theme-border theme-bg shadow-2xl sm:h-auto sm:max-h-[95dvh] sm:rounded-3xl"> */}

        {/* HEADER */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b theme-border theme-card px-5 py-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--primary)]">
              <BookOpen size={21} />
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-base font-bold text-[var(--heading)] sm:text-lg">
                {editingId ? "Edit Book" : "Add New Book"}
              </h2>
              <p className="text-xs text-[var(--muted)]">
                BookNest Publishing Studio
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowForm(false)}
            aria-label="Close editor"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border theme-border hover:bg-[var(--surface-hover)]"
          >
            <X size={19} />
          </button>
        </header>

        {/* FORM */}
        <form
          onSubmit={saveBook}
          className="flex flex-1 flex-col"
        >
        {/* <form onSubmit={saveBook} className="flex min-h-0 flex-1 flex-col overflow-hidden"> */}
          <div className="grid flex-1 gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_320px] lg:gap-10">

            {/* LEFT: BOOK INFORMATION */}
            <div className="space-y-7">

              <section>
                <div className="mb-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                    Step 01
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[var(--heading)]">
                    Book Information
                  </h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Add the basic details of your book.
                  </p>
                </div>

                <div className="space-y-5">
                  <label className="block text-sm font-semibold">
                    Book Title <span className="text-red-500">*</span>
                    <input
                      required
                      value={form.title}
                      onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                      }
                      placeholder="e.g. The Art of Reading"
                      className="theme-input mt-2 w-full rounded-xl border px-4 py-3.5 text-sm outline-none focus:border-[var(--primary)]"
                    />
                  </label>

                  <label className="block text-sm font-semibold">
                    Author <span className="text-red-500">*</span>
                    <input
                      required
                      value={form.author}
                      onChange={(e) =>
                        setForm({ ...form, author: e.target.value })
                      }
                      placeholder="Enter author name"
                      className="theme-input mt-2 w-full rounded-xl border px-4 py-3.5 text-sm outline-none focus:border-[var(--primary)]"
                    />
                  </label>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block text-sm font-semibold">
                      Category <span className="text-red-500">*</span>
                      <select
                        required
                        value={form.category}
                        onChange={(e) =>
                          setForm({ ...form, category: e.target.value })
                        }
                        className="theme-input mt-2 w-full rounded-xl border px-3 py-3.5 text-sm outline-none"
                      >
                        <option value="">Select category</option>
                        {categories
                          .filter((category) => category !== "All")
                          .map((category) => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                      </select>
                    </label>

                    <label className="block text-sm font-semibold">
                      Book Format
                      <select
                        value={form.format}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            format: e.target.value as typeof form.format,
                          })
                        }
                        className="theme-input mt-2 w-full rounded-xl border px-3 py-3.5 text-sm outline-none"
                      >
                        <option value="pdf">PDF</option>
                        <option value="epub">EPUB</option>
                        <option value="text">Plain Text</option>
                      </select>
                    </label>
                  </div>

                  <label className="block text-sm font-semibold">
                    Description <span className="text-red-500">*</span>
                    <textarea
                      required
                      rows={6}
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                      placeholder="Write a short introduction about this book..."
                      className="theme-input mt-2 w-full resize-y rounded-xl border px-4 py-3.5 text-sm leading-6 outline-none focus:border-[var(--primary)]"
                    />
                    <span className="mt-1 block text-right text-xs text-[var(--muted)]">
                      {form.description.length} characters
                    </span>
                  </label>
                </div>
              </section>

              {/* PUBLISHING STATUS */}
              <section className="border-t theme-border pt-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                  Step 02
                </p>
                <h3 className="mt-1 text-lg font-bold text-[var(--heading)]">
                  Publishing Settings
                </h3>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() =>
                      setForm({ ...form, status: "draft" })
                    }
                    className={`rounded-xl border p-4 text-left transition ${
                      form.status === "draft"
                        ? "border-[var(--primary)] bg-[var(--surface-secondary)]"
                        : "theme-border theme-card"
                    }`}
                  >
                    <p className="text-sm font-bold">Save as Draft</p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      Keep this book unpublished.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setForm({ ...form, status: "published" })
                    }
                    className={`rounded-xl border p-4 text-left transition ${
                      form.status === "published"
                        ? "border-[var(--primary)] bg-[var(--surface-secondary)]"
                        : "theme-border theme-card"
                    }`}
                  >
                    <p className="text-sm font-bold">Publish Book</p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      Make it available in the library.
                    </p>
                  </button>
                </div>
              </section>
            </div>

            {/* RIGHT: COVER AND FILE UPLOAD */}
            <aside className="space-y-6 lg:border-l lg:border-[var(--border)] lg:pl-8">

              <section>
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                  Step 03
                </p>
                <h3 className="mt-1 text-lg font-bold text-[var(--heading)]">
                  Book Cover
                </h3>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Upload the front cover of your book.
                </p>

                <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed theme-border theme-surface p-5">
                  <div className="flex aspect-[3/4] w-36 items-center justify-center overflow-hidden rounded-lg bg-[var(--surface-secondary)] shadow-lg sm:w-44">
                    {cover ? (
                      <img
                        src={URL.createObjectURL(cover)}
                        alt="Selected book cover preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="px-4 text-center text-[var(--muted)]">
                        <ImagePlus size={36} className="mx-auto mb-3" />
                        <p className="text-xs">Cover Preview</p>
                      </div>
                    )}
                  </div>

                  <label className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border theme-border theme-card px-4 py-3 text-sm font-semibold hover:bg-[var(--surface-hover)]">
                    <ImagePlus size={17} />
                    Choose Cover Image
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) =>
                        setCover(e.target.files?.[0] || null)
                      }
                    />
                  </label>

                  <p className="mt-3 w-full break-all text-center text-xs text-[var(--muted)]">
                    {cover?.name || "JPG, PNG or WebP"}
                  </p>
                </div>
              </section>

              {/* EBOOK FILE */}
              <section>
                <h3 className="text-base font-bold text-[var(--heading)]">
                  Ebook File
                </h3>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Upload the actual reading file.
                </p>

                <label className="mt-4 flex cursor-pointer flex-col items-center rounded-2xl border border-dashed theme-border theme-surface p-5 text-center transition hover:bg-[var(--surface-hover)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--primary)]">
                    <FileUp size={24} />
                  </div>

                  <span className="mt-3 text-sm font-semibold">
                    {ebook ? "File selected" : "Choose ebook file"}
                  </span>

                  <span className="mt-1 max-w-full break-all text-xs text-[var(--muted)]">
                    {ebook?.name || (
                      form.format === "pdf"
                        ? "PDF document"
                        : form.format === "epub"
                          ? "EPUB document"
                          : "TXT document"
                    )}
                  </span>

                  <input
                    type="file"
                    accept={
                      form.format === "pdf"
                        ? ".pdf,application/pdf"
                        : form.format === "epub"
                          ? ".epub,application/epub+zip"
                          : ".txt,text/plain"
                    }
                    required={!editingId && form.format !== "text"}
                    className="hidden"
                    onChange={(e) =>
                      setEbook(e.target.files?.[0] || null)
                    }
                  />
                </label>

                {form.format === "text" && (
                  <p className="mt-2 text-xs text-[var(--muted)]">
                    For text books, upload a TXT file or add text content through your existing backend.
                  </p>
                )}
              </section>
            </aside>
          </div>

          {/* STICKY FOOTER */}
          <footer className="sticky bottom-0 z-20 flex flex-col-reverse gap-3 border-t theme-border theme-card px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="hidden text-xs text-[var(--muted)] sm:block">
              Your book details will be saved securely.
            </p>

            <div className="flex flex-col-reverse gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-xl border theme-border px-6 py-3 text-sm font-semibold hover:bg-[var(--surface-hover)]"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#244B3A] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#315D48] disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Book"
                    : "Save Book"}
                {!saving && <Plus size={17} />}
              </button>
            </div>
          </footer>


        
        </form>
      </div>
    </div>
  </div>
)}

    </main>
  );
}













// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { LogOut, ShieldCheck } from "lucide-react";
// import { categories } from "@/lib/books";
// import { useTheme } from "@/app/context/ThemeContext";
// import { Sun, Moon, Eye } from "lucide-react";
// import {
//   ArrowLeft,
//   BookOpen,
//   FileUp,
//   ImagePlus,
//   Plus,
//   Search,
//   Pencil,
//   Trash2,
//   X,
// } from "lucide-react";

// type Book = {
//   bookId: string;
//   title: string;
//   author: string;
//   category: string;
//   description: string;
//   format: "PDF" | "EPUB";
//   coverUrl?: string;
//   isPublished: boolean;
//   createdAt?: string;
// };

// const emptyForm = {
//   title: "",
//   author: "",
//   category: " ",
//   description: "",
//   format: "pdf" as "pdf" | "text" | "epub",
//   status: "draft" as "draft" | "published",
// };

// export default function AdminBooksPage() {
//   const [books, setBooks] = useState<Book[]>([]);
//   const [search, setSearch] = useState("");
//   const [showForm, setShowForm] = useState(false);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [form, setForm] = useState(emptyForm);
//   const [cover, setCover] = useState<File | null>(null);
//   const [ebook, setEbook] = useState<File | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");
//   const [adminToken, setAdminToken] = useState("");
//   const { isDark, toggleTheme } = useTheme();

//   const router = useRouter();

// const [authChecking, setAuthChecking] = useState(true);
// const [adminEmail, setAdminEmail] = useState("");
// const [loggingOut, setLoggingOut] = useState(false);

// async function checkAdminSession() {
//   try {
//     const response = await fetch("/api/auth/me", {
//       method: "GET",
//       credentials: "same-origin",
//       cache: "no-store",
//     });

//     if (!response.ok) {
//       router.replace("/admin/login");
//       return;
//     }

//     const data = await response.json();

//     if (!data.success || data.admin?.role !== "admin") {
//       router.replace("/admin/login");
//       return;
//     }

//     setAdminEmail(data.admin.email);
//     setAuthChecking(false);
//   } catch (error) {
//     console.error("Admin session check failed:", error);
//     router.replace("/admin/login");
//   }
// }

// useEffect(() => {
//   checkAdminSession();
// }, []);

// async function handleLogout() {
//   try {
//     setLoggingOut(true);

//     const response = await fetch("/api/auth/logout", {
//       method: "POST",
//       credentials: "same-origin",
//     });

//     if (!response.ok) {
//       throw new Error("Unable to logout.");
//     }

//     router.replace("/admin/login");
//     router.refresh();
//   } catch (error) {
//     console.error("Logout error:", error);
//     setError("Logout failed. Please try again.");
//     setLoggingOut(false);
//   }
// }

// async function loadBooks() {
//   try {
//     setLoading(true);
//     setError("");

//     const response = await fetch("/api/admin/books", {
//       method: "GET",
//       credentials: "same-origin",
//       cache: "no-store",
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message || "Could not load books.");
//     }

//     setBooks(Array.isArray(data.books) ? data.books : []);
//   } catch (error) {
//     setError(
//       error instanceof Error ? error.message : "Unable to load books."
//     );
//   } finally {
//     setLoading(false);
//   }
// }

// useEffect(() => {
//   loadBooks();
// }, []);
//   const filteredBooks = books.filter((book) =>
//     `${book.title} ${book.author} ${book.category}`
//       .toLowerCase()
//       .includes(search.toLowerCase())
//   );



//   function openAddForm() {
//     setEditingId(null);
//     setForm(emptyForm);
//     setCover(null);
//     setEbook(null);
//     setError("");
//     setShowForm(true);
//   }

//   function openEditForm(book: Book) {
//   setEditingId(book.bookId);

//   setForm({
//     title: book.title,
//     author: book.author,
//     category: book.category || "Fiction",
//     description: book.description || "",
//     format: book.format.toLowerCase() as "pdf" | "epub",
//     status: book.isPublished ? "published" : "draft",
//   });

//   setCover(null);
//   setEbook(null);
//   setError("");
//   setShowForm(true);
// }
// async function saveBook(event: React.FormEvent<HTMLFormElement>) {
//   event.preventDefault();

//   if (saving) return;

//   setSaving(true);
//   setError("");

//   try {
//     const isEditing = Boolean(editingId);

//     if (!isEditing && !ebook) {
//       throw new Error("Please select an ebook file.");
//     }

//     const payload = new FormData();

//     payload.append("title", form.title.trim());
//     payload.append("author", form.author.trim());
//     payload.append("description", form.description.trim());
//     payload.append("category", form.category);
//     payload.append("format", form.format.toUpperCase());

//     payload.append(
//       "isPublished",
//       String(form.status === "published")
//     );

//     if (cover) {
//       payload.append("cover", cover);
//     }

//     if (ebook) {
//       payload.append("file", ebook);
//     }

//     const url = isEditing
//       ? `/api/admin/books/${encodeURIComponent(editingId!)}`
//       : "/api/admin/books";

//     const response = await fetch(url, {
//       method: isEditing ? "PATCH" : "POST",
//       credentials: "same-origin",
//       body: payload,
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(
//         data.message || data.error ||
//         (isEditing ? "Unable to update book." : "Unable to create book.")
//       );
//     }

//     setShowForm(false);
//     setEditingId(null);
//     setForm(emptyForm);
//     setCover(null);
//     setEbook(null);

//     await loadBooks();

//   } catch (err) {
//     setError(
//       err instanceof Error
//         ? err.message
//         : "Something went wrong."
//     );
//   } finally {
//     setSaving(false);
//   }
// }

// async function deleteBook(id: string) {
//   if (!window.confirm("Delete this book permanently?")) return;

//   try {
//     const response = await fetch(`/api/admin/books/${id}`, {
//       method: "DELETE",
//       credentials: "same-origin",
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message || data.error || "Delete failed.");
//     }

//     setBooks((previous) =>
//       previous.filter((book) => book.bookId !== id)
//     );

//     setError("");
//   } catch (err) {
//     setError(
//       err instanceof Error ? err.message : "Unable to delete book."
//     );
//   }
// }


//  const published = books.filter((book) => book.isPublished).length;

// const drafts = books.filter((book) => !book.isPublished).length;



// if (authChecking) {
//   return (
//     <main className="theme-bg theme-text flex min-h-screen items-center justify-center">
//       <div className="text-center">
//         <ShieldCheck size={36} className="mx-auto mb-3 text-[var(--primary)]" />
//         <p className="font-semibold text-[var(--heading)]">
//           Verifying administrator...
//         </p>
//       </div>
//     </main>
//   );
// }

// return (
//   <main className="min-h-screen theme-bg theme-text">
//     {/* HEADER */}
//     <header className="sticky top-0 z-30 border-b theme-border bg-[var(--background)]/95 backdrop-blur-xl">
//       <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
//         <Link href="/" className="min-w-0">
//           <span className="text-lg font-bold text-[var(--heading)] sm:text-xl">
//             📖 BookNest
//           </span>
//           <span className="ml-2 text-xs font-medium text-[var(--accent)] sm:text-sm">
//             Admin
//           </span>
//         </Link>

//         <div className="flex shrink-0 items-center gap-2 sm:gap-4">
//           <Link
//             href="/"
//             className="hidden items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--heading)] sm:flex"
//           >
//             <ArrowLeft size={16} />
//             View Library
//           </Link>

//           <div className="hidden text-right md:block">
//             <p className="text-xs text-[var(--muted)]">Logged in as</p>
//             <p className="max-w-[180px] truncate text-sm font-semibold">
//               {adminEmail}
//             </p>
//           </div>

//           {/* THEME TOGGLE */}
//           <button
//             type="button"
//             onClick={toggleTheme}
//             aria-label="Toggle theme"
//             className="flex h-10 w-10 items-center justify-center rounded-full border theme-border theme-surface transition hover:bg-[var(--surface-hover)]"
//           >
//             {isDark ? <Sun size={19} /> : <Moon size={19} />}
//           </button>

//           <button
//             type="button"
//             onClick={handleLogout}
//             disabled={loggingOut}
//             className="flex items-center gap-2 rounded-full border theme-border px-3 py-2 text-xs font-semibold transition hover:bg-[var(--surface-hover)] disabled:opacity-50 sm:px-4 sm:text-sm"
//           >
//             <LogOut size={16} />
//             <span className="hidden xs:inline">
//               {loggingOut ? "Logging out..." : "Logout"}
//             </span>
//           </button>
//         </div>
//       </div>

//       <div className="border-t theme-border px-4 py-2 sm:hidden">
//         <Link href="/" className="flex items-center gap-1 text-xs text-[var(--muted)]">
//           <ArrowLeft size={14} />
//           Back to Library
//         </Link>
//       </div>
//     </header>

//     <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">

//       {/* PAGE TITLE */}
//       <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
//         <div>
//           <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
//             Library Management
//           </p>
//           <h1 className="mt-2 text-2xl font-bold text-[var(--heading)] sm:text-3xl">
//             Your Books
//           </h1>
//           <p className="mt-2 text-sm text-[var(--muted)]">
//             Add, organize, and manage your ebook collection.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={openAddForm}
//           className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#244B3A] px-5 py-3 font-semibold text-white transition hover:bg-[#315D48] sm:w-auto"
//         >
//           <Plus size={19} />
//           Add New Book
//         </button>
//       </div>

//       {/* STATISTICS */}
//       <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
//         {[
//           { label: "Total Books", value: books.length, icon: BookOpen },
//           { label: "Published", value: published, icon: Eye },
//           { label: "Drafts", value: drafts, icon: FileUp },
//         ].map((item) => (
//           <div
//             key={item.label}
//             className="rounded-2xl border theme-border theme-card p-4 sm:p-5"
//           >
//             <div className="flex items-center justify-between">
//               <p className="text-sm text-[var(--muted)]">{item.label}</p>
//               <item.icon size={21} className="text-[var(--primary)]" />
//             </div>
//             <p className="mt-3 text-3xl font-bold text-[var(--heading)]">
//               {item.value}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* BOOK MANAGEMENT */}
//       <section className="mt-7 rounded-2xl border theme-border theme-card p-4 sm:p-6">
//         <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <h2 className="text-lg font-bold text-[var(--heading)]">
//               All Books
//             </h2>
//             <p className="mt-1 text-xs text-[var(--muted)]">
//               Manage your uploaded ebooks
//             </p>
//           </div>

//           <div className="flex w-full items-center gap-2 rounded-xl border theme-border theme-input px-3 py-3 sm:max-w-sm">
//             <Search size={18} className="shrink-0 text-[var(--muted)]" />
//             <input
//               value={search}
//               onChange={(event) => setSearch(event.target.value)}
//               placeholder="Search title, author, category..."
//               className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
//             />
//           </div>
//         </div>

//         {error && (
//           <p role="alert" className="mt-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-600">
//             {error}
//           </p>
//         )}

//         {loading ? (
//           <div className="py-16 text-center text-sm text-[var(--muted)]">
//             Loading books...
//           </div>
//         ) : (
//           <>
//             {/* MOBILE BOOK CARDS */}
//             <div className="mt-5 grid grid-cols-1 gap-3 md:hidden">
//               {filteredBooks.map((book) => (
//                 <article
//                   key={book.bookId}
//                   className="flex gap-3 rounded-xl border theme-border theme-surface p-3"
//                 >
//                   <div className="h-24 w-16 shrink-0 overflow-hidden rounded-lg bg-[var(--surface-secondary)]">
//                     <img
//                       src={`/api/books/${encodeURIComponent(book.bookId)}/cover`}
//                       alt={book.title}
//                       className="h-full w-full object-cover"
//                       onError={(e) => {
//                         e.currentTarget.style.display = "none";
//                       }}
//                     />
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <h3 className="line-clamp-2 text-sm font-bold text-[var(--heading)]">
//                       {book.title}
//                     </h3>
//                     <p className="mt-1 truncate text-xs text-[var(--muted)]">
//                       {book.author}
//                     </p>

//                     <div className="mt-2 flex flex-wrap items-center gap-2">
//                       <span className="rounded-full bg-[var(--surface-secondary)] px-2 py-1 text-[10px] text-[var(--foreground)]">
//                         {book.category}
//                       </span>
//                       <span className="rounded-full bg-[var(--surface-secondary)] px-2 py-1 text-[10px] uppercase text-[var(--foreground)]">
//                         {book.format || "TEXT"}
//                       </span>
//                       <span
//                         className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
//                           book.isPublished
//                             ? "bg-green-500/10 text-green-600"
//                             : "bg-amber-500/10 text-amber-600"
//                         }`}
//                       >
//                         {book.isPublished ? "Published" : "Draft"}
//                       </span>
//                     </div>

//                     <div className="mt-3 flex gap-2">
//                       <button
//                         type="button"
//                         onClick={() => openEditForm(book)}
//                         aria-label={`Edit ${book.title}`}
//                         className="flex items-center gap-1 rounded-lg border theme-border px-3 py-2 text-xs font-medium hover:bg-[var(--surface-hover)]"
//                       >
//                         <Pencil size={14} /> Edit
//                       </button>

//                       <button
//                         type="button"
//                         onClick={() => deleteBook(book.bookId)}
//                         aria-label={`Delete ${book.title}`}
//                         className="flex items-center gap-1 rounded-lg border border-red-500/20 px-3 py-2 text-xs text-red-600 hover:bg-red-500/10"
//                       >
//                         <Trash2 size={14} /> Delete
//                       </button>
//                     </div>
//                   </div>
//                 </article>
//               ))}
//             </div>

//             {/* DESKTOP TABLE */}
//             <div className="mt-5 hidden overflow-x-auto md:block">
//               <table className="w-full min-w-[700px] text-left text-sm">
//                 <thead className="border-b theme-border text-[var(--muted)]">
//                   <tr>
//                     <th className="px-3 py-4 font-semibold">Book</th>
//                     <th className="px-3 py-4 font-semibold">Category</th>
//                     <th className="px-3 py-4 font-semibold">Format</th>
//                     <th className="px-3 py-4 font-semibold">Status</th>
//                     <th className="px-3 py-4 text-right font-semibold">Actions</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {filteredBooks.map((book) => (
//                     <tr
//                       key={book.bookId}
//                       className="border-b theme-border last:border-0 hover:bg-[var(--surface-hover)]"
//                     >
//                       <td className="px-3 py-4">
//                         <div className="flex items-center gap-3">
//                           <div className="h-14 w-10 shrink-0 overflow-hidden rounded bg-[var(--surface-secondary)]">
//                             <img
//                               src={`/api/books/${encodeURIComponent(book.bookId)}/cover`}
//                               alt={book.title}
//                               className="h-full w-full object-cover"
//                               onError={(e) => {
//                                 e.currentTarget.style.display = "none";
//                               }}
//                             />
//                           </div>
//                           <div className="min-w-0">
//                             <p className="font-semibold text-[var(--heading)]">
//                               {book.title}
//                             </p>
//                             <p className="mt-1 text-xs text-[var(--muted)]">
//                               {book.author}
//                             </p>
//                           </div>
//                         </div>
//                       </td>

//                       <td className="px-3 py-4">{book.category}</td>
//                       <td className="px-3 py-4 uppercase">{book.format || "TEXT"}</td>

//                       <td className="px-3 py-4">
//                         <span
//                           className={`rounded-full px-3 py-1 text-xs font-semibold ${
//                             book.isPublished
//                               ? "bg-green-500/10 text-green-600"
//                               : "bg-amber-500/10 text-amber-600"
//                           }`}
//                         >
//                           {book.isPublished ? "Published" : "Draft"}
//                         </span>
//                       </td>

//                       <td className="px-3 py-4">
//                         <div className="flex justify-end gap-2">
//                           <button
//                             type="button"
//                             onClick={() => openEditForm(book)}
//                             aria-label={`Edit ${book.title}`}
//                             className="rounded-lg border theme-border p-2 hover:bg-[var(--surface-hover)]"
//                           >
//                             <Pencil size={16} />
//                           </button>

//                           <button
//                             type="button"
//                             onClick={() => deleteBook(book.bookId)}
//                             aria-label={`Delete ${book.title}`}
//                             className="rounded-lg border border-red-500/20 p-2 text-red-600 hover:bg-red-500/10"
//                           >
//                             <Trash2 size={16} />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             {!filteredBooks.length && (
//               <div className="py-14 text-center">
//                 <BookOpen size={35} className="mx-auto text-[var(--muted)]" />
//                 <p className="mt-3 font-semibold text-[var(--heading)]">
//                   No books found
//                 </p>
//                 <p className="mt-1 text-sm text-[var(--muted)]">
//                   Try another search or add a new book.
//                 </p>
//               </div>
//             )}
//           </>
//         )}
//       </section>
//     </div>

//     {/* ADD / EDIT MODAL */}
//     {showForm && (
//       <div className="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4">
//         <div className="my-auto max-h-[95dvh] w-full overflow-y-auto rounded-t-3xl border theme-border theme-card p-5 shadow-2xl sm:max-w-2xl sm:rounded-2xl sm:p-8">
//           <div className="flex items-center justify-between gap-3">
//             <div>
//               <h2 className="text-xl font-bold text-[var(--heading)] sm:text-2xl">
//                 {editingId ? "Edit Book" : "Add a New Book"}
//               </h2>
//               <p className="mt-1 text-xs text-[var(--muted)]">
//                 Enter your book details below.
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={() => setShowForm(false)}
//               aria-label="Close form"
//               className="rounded-full border theme-border p-2 hover:bg-[var(--surface-hover)]"
//             >
//               <X size={19} />
//             </button>
//           </div>

//           <form onSubmit={saveBook} className="mt-6 space-y-5">
//             <div className="grid gap-4 sm:grid-cols-2">
//               <label className="text-sm font-medium">
//                 Book Title *
//                 <input
//                   required
//                   value={form.title}
//                   onChange={(e) => setForm({ ...form, title: e.target.value })}
//                   className="theme-input mt-2 w-full rounded-xl border p-3 text-sm"
//                   placeholder="Enter book title"
//                 />
//               </label>

//               <label className="text-sm font-medium">
//                 Author *
//                 <input
//                   required
//                   value={form.author}
//                   onChange={(e) => setForm({ ...form, author: e.target.value })}
//                   className="theme-input mt-2 w-full rounded-xl border p-3 text-sm"
//                   placeholder="Author name"
//                 />
//               </label>

//               <label className="text-sm font-medium">
//                 Category *
//                 <select
//                   value={form.category}
//                   onChange={(e) => setForm({ ...form, category: e.target.value })}
//                   required
//                   className="theme-input mt-2 w-full rounded-xl border p-3 text-sm"
//                 >
//                   <option value="">Select Category</option>
//                   {categories
//                     .filter((category) => category !== "All")
//                     .map((category) => (
//                       <option key={category} value={category}>
//                         {category}
//                       </option>
//                     ))}
//                 </select>
//               </label>

//               <label className="text-sm font-medium">
//                 Ebook Format *
//                 <select
//                   value={form.format}
//                   onChange={(e) =>
//                     setForm({ ...form, format: e.target.value as typeof form.format })
//                   }
//                   className="theme-input mt-2 w-full rounded-xl border p-3 text-sm"
//                 >
//                   <option value="pdf">PDF</option>
//                   <option value="epub">EPUB</option>
//                   <option value="text">Plain Text</option>
//                 </select>
//               </label>
//             </div>

//             <label className="block text-sm font-medium">
//               Description *
//               <textarea
//                 required
//                 rows={4}
//                 value={form.description}
//                 onChange={(e) => setForm({ ...form, description: e.target.value })}
//                 className="theme-input mt-2 w-full rounded-xl border p-3 text-sm"
//                 placeholder="Describe this book..."
//               />
//             </label>

//             <div className="grid gap-4 sm:grid-cols-2">
//               <label className="cursor-pointer rounded-xl border border-dashed theme-border theme-surface p-4">
//                 <ImagePlus className="mb-2 text-[var(--primary)]" size={24} />
//                 <span className="block text-sm font-semibold">Cover Image</span>
//                 <span className="mt-1 block break-all text-xs text-[var(--muted)]">
//                   {cover?.name || "Choose JPG, PNG, or WebP"}
//                 </span>
//                 <input
//                   type="file"
//                   accept="image/jpeg,image/png,image/webp"
//                   className="mt-3 block w-full text-xs"
//                   onChange={(e) => setCover(e.target.files?.[0] || null)}
//                 />
//               </label>

//               <label className="cursor-pointer rounded-xl border border-dashed theme-border theme-surface p-4">
//                 <FileUp className="mb-2 text-[var(--primary)]" size={24} />
//                 <span className="block text-sm font-semibold">Ebook File</span>
//                 <span className="mt-1 block break-all text-xs text-[var(--muted)]">
//                   {ebook?.name || "Choose your ebook file"}
//                 </span>
//                 <input
//                   type="file"
//                   accept={
//                     form.format === "pdf"
//                       ? ".pdf,application/pdf"
//                       : form.format === "epub"
//                         ? ".epub,application/epub+zip"
//                         : ".txt,text/plain"
//                   }
//                   required={!editingId && form.format !== "text"}
//                   className="mt-3 block w-full text-xs"
//                   onChange={(e) => setEbook(e.target.files?.[0] || null)}
//                 />
//               </label>
//             </div>

//             {form.format === "text" && (
//               <p className="text-xs text-[var(--muted)]">
//                 For text books, upload a TXT file or add a text-content field to this form and save its content in your database.
//               </p>
//             )}

//             <label className="block text-sm font-medium">
//               Publishing Status
//               <select
//                 value={form.status}
//                 onChange={(e) =>
//                   setForm({ ...form, status: e.target.value as typeof form.status })
//                 }
//                 className="theme-input mt-2 w-full rounded-xl border p-3 text-sm"
//               >
//                 <option value="draft">Save as Draft</option>
//                 <option value="published">Publish to Library</option>
//               </select>
//             </label>

//             {error && (
//               <p role="alert" className="rounded-xl bg-red-500/10 p-3 text-sm text-red-600">
//                 {error}
//               </p>
//             )}

//             <div className="flex flex-col-reverse gap-3 border-t theme-border pt-5 sm:flex-row sm:justify-end">
//               <button
//                 type="button"
//                 onClick={() => setShowForm(false)}
//                 className="rounded-xl border theme-border px-5 py-3 text-sm font-semibold hover:bg-[var(--surface-hover)]"
//               >
//                 Cancel
//               </button>

//               <button
//                 disabled={saving}
//                 type="submit"
//                 className="rounded-xl bg-[#244B3A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#315D48] disabled:opacity-60"
//               >
//                 {saving
//                   ? "Saving..."
//                   : editingId
//                     ? "Update Book"
//                     : "Save Book"}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     )}
//   </main>
// );


// }
