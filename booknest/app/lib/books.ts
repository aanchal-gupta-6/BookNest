export type BookStatus =
  | "draft"
  | "writing"
  | "submitted"
  | "approved"
  | "rejected"
  | "published";

export const BOOK_STATUS_LABELS: Record<BookStatus, string> = {
  draft: "Draft",
  writing: "Writing",
  submitted: "Pending Approval",
  approved: "Approved",
  rejected: "Changes Requested",
  published: "Published",
};



// ================================
// BOOK FILE INFORMATION
// ================================

// export type BookFiles = {
//   pdfUrl: string | null;
//   epubUrl: string | null;

//   pdfGeneratedAt: Date | null;
//   epubGeneratedAt: Date | null;

//   fileVersion: number;
// };

// // ================================
// // BOOK REVIEW INFORMATION
// // ================================

// export type BookReview = {
//   writerPreviewed: boolean;

//   submittedAt: Date | null;

//   reviewedAt: Date | null;

//   reviewedBy: string | null;

//   rejectionReason: string | null;

//   publishedAt: Date | null;
// };

// // ================================
// // BOOK WORKFLOW
// // ================================

// export type BookWorkflow = {
//   status: BookStatus;

//   files: BookFiles;

//   review: BookReview;
// };

// // ================================
// // CHECK BOOK FILES
// // ================================

// export function hasBothBookFiles(
//   files: BookFiles
// ): boolean {
//   return Boolean(files.pdfUrl && files.epubUrl);
// }

// // ================================
// // CHECK SUBMISSION ELIGIBILITY
// // ================================

// export function canSubmitBook(
//   book: BookWorkflow
// ): boolean {
//   return (
//     hasBothBookFiles(book.files) &&
//     book.review.writerPreviewed &&
//     ["preview_ready", "rejected"].includes(book.status)
//   );
// }