
// export type ReadingStatus = "want" | "reading" | "finished";

// export type ReadingRecord = {
//   bookId: string;
//   status: ReadingStatus;
//   progress: number;
//   currentPage: number;
//   startedAt?: string;
//   finishedAt?: string;
//   updatedAt: string;
// };

// const STORAGE_KEY = "booknest-reading-progress";

// export function getReadingRecords(): ReadingRecord[] {
//   if (typeof window === "undefined") return [];

//   try {
//     const stored = localStorage.getItem(STORAGE_KEY);
//     const parsed = stored ? JSON.parse(stored) : [];

//     return Array.isArray(parsed) ? parsed : [];
//   } catch {
//     return [];
//   }
// }

// export function saveReadingRecord(record: ReadingRecord) {
//   const records = getReadingRecords();

//   const updatedRecords = [
//     ...records.filter((item) => item.bookId !== record.bookId),
//     record,
//   ];

//   localStorage.setItem(
//     STORAGE_KEY,
//     JSON.stringify(updatedRecords)
//   );

//   window.dispatchEvent(new Event("booknest-reading-updated"));

//   return updatedRecords;
// }

// export function updateReadingStatus(
//   bookId: string,
//   status: ReadingStatus,
//   totalPages: number,
//   currentPage = 0
// ) {
//   const existing = getReadingRecords().find(
//     (record) => record.bookId === bookId
//   );

//   const now = new Date().toISOString();

//   const page = status === "finished"
//     ? totalPages
//     : Math.min(Math.max(currentPage, 0), totalPages);

//   const record: ReadingRecord = {
//     bookId,
//     status,
//     currentPage: page,
//     progress:
//       totalPages > 0
//         ? Math.round((page / totalPages) * 100)
//         : 0,
//     startedAt:
//       existing?.startedAt ||
//       (status === "reading" || status === "finished" ? now : undefined),
//     finishedAt:
//       status === "finished" ? now : undefined,
//     updatedAt: now,
//   };

//   return saveReadingRecord(record);
// }



export type ReadingStatus = "want" | "reading" | "finished";

export type ReadingRecord = {
  bookId: string;
  status: ReadingStatus;
  progress: number;
  currentPage: number;
  startedAt?: string;
  finishedAt?: string;
  updatedAt: string;
};

const STORAGE_KEY = "booknest-reading-progress";

export function getReadingRecords(): ReadingRecord[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (record): record is ReadingRecord =>
        record &&
        typeof record.bookId === "string" &&
        ["want", "reading", "finished"].includes(record.status)
    );
  } catch {
    return [];
  }
}

export function saveReadingRecord(
  record: ReadingRecord
): ReadingRecord[] {
  if (typeof window === "undefined") return [];

  try {
    const records = getReadingRecords();

    const updatedRecords = [
      ...records.filter((item) => item.bookId !== record.bookId),
      record,
    ];

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedRecords)
    );

    window.dispatchEvent(
      new Event("booknest-reading-updated")
    );

    return updatedRecords;
  } catch (error) {
    console.error("Unable to save reading progress:", error);
    return getReadingRecords();
  }
}

export function updateReadingStatus(
  bookId: string,
  status: ReadingStatus,
  totalPages: number,
  currentPage = 0
): ReadingRecord[] {
  const existing = getReadingRecords().find(
    (record) => record.bookId === bookId
  );

  const now = new Date().toISOString();

  const safeTotalPages = Math.max(0, totalPages);

  // Restart a finished book from page zero when reading again.
  const shouldRestart =
    status === "reading" && existing?.status === "finished";

  const page =
    status === "finished"
      ? safeTotalPages
      : shouldRestart
        ? 0
        : Math.min(
            Math.max(currentPage, 0),
            safeTotalPages
          );

  const record: ReadingRecord = {
    bookId,
    status,
    currentPage: page,
    progress:
      safeTotalPages > 0
        ? Math.round((page / safeTotalPages) * 100)
        : 0,

    startedAt:
      status === "reading" || status === "finished"
        ? existing?.startedAt || now
        : undefined,

    finishedAt:
      status === "finished" ? now : undefined,

    updatedAt: now,
  };

  return saveReadingRecord(record);
}
