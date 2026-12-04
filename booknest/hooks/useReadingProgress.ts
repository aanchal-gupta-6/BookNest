
// "use client";

// import { useCallback, useEffect, useState } from "react";
// import {
//   getReadingRecords,
//   updateReadingStatus,
//   type ReadingRecord,
//   type ReadingStatus,
// } from "@/lib/reading";

// export function useReadingProgress() {
//   const [records, setRecords] = useState<ReadingRecord[]>([]);
//   const [isLoaded, setIsLoaded] = useState(false);

//   const refresh = useCallback(() => {
//     setRecords(getReadingRecords());
//     setIsLoaded(true);
//   }, []);

//   useEffect(() => {
//     refresh();

//     window.addEventListener("booknest-reading-updated", refresh);

//     return () => {
//       window.removeEventListener("booknest-reading-updated", refresh);
//     };
//   }, [refresh]);

//   const updateStatus = (
//     bookId: string,
//     status: ReadingStatus,
//     totalPages: number,
//     currentPage = 0
//   ) => {
//     updateReadingStatus(bookId, status, totalPages, currentPage);
//     refresh();
//   };

//   const getBookRecord = (bookId: string) =>
//     records.find((record) => record.bookId === bookId);

//   return {
//     records,
//     isLoaded,
//     updateStatus,
//     getBookRecord,
//     refresh,
//   };
// }



"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  getReadingRecords,
  updateReadingStatus,
  type ReadingRecord,
  type ReadingStatus,
} from "@/lib/reading";

export function useReadingProgress() {
  const [records, setRecords] = useState<ReadingRecord[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const refresh = useCallback(() => {
    setRecords(getReadingRecords());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    refresh();

    window.addEventListener(
      "booknest-reading-updated",
      refresh
    );

    // Also synchronize changes from another browser tab.
    const handleStorage = (event: StorageEvent) => {
      if (
        event.key === "booknest-reading-progress" ||
        event.key === null
      ) {
        refresh();
      }
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener(
        "booknest-reading-updated",
        refresh
      );

      window.removeEventListener(
        "storage",
        handleStorage
      );
    };
  }, [refresh]);

  const updateStatus = useCallback(
    (
      bookId: string,
      status: ReadingStatus,
      totalPages: number,
      currentPage = 0
    ) => {
      updateReadingStatus(
        bookId,
        status,
        totalPages,
        currentPage
      );
    },
    []
  );

  const getBookRecord = useCallback(
    (bookId: string) => {
      return records.find(
        (record) => record.bookId === bookId
      );
    },
    [records]
  );

  return {
    records,
    isLoaded,
    updateStatus,
    getBookRecord,
    refresh,
  };
}

