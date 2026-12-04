
"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "booknest-saved-books";

export function useSavedBooks() {
  const [savedBookIds, setSavedBookIds] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const loadSavedBooks = useCallback(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const parsed = stored ? JSON.parse(stored) : [];

      setSavedBookIds(
        Array.isArray(parsed)
          ? parsed.filter((id): id is string => typeof id === "string")
          : []
      );
    } catch {
      setSavedBookIds([]);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    loadSavedBooks();

    const handleStorageChange = () => loadSavedBooks();

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("booknest-saved-updated", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener(
        "booknest-saved-updated",
        handleStorageChange
      );
    };
  }, [loadSavedBooks]);

  const isSaved = (bookId: string) =>
    savedBookIds.includes(bookId);

  const toggleSaved = (bookId: string) => {
    const updated = isSaved(bookId)
      ? savedBookIds.filter((id) => id !== bookId)
      : [...savedBookIds, bookId];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setSavedBookIds(updated);

    window.dispatchEvent(new Event("booknest-saved-updated"));
  };

  return {
    savedBookIds,
    savedCount: savedBookIds.length,
    isSaved,
    toggleSaved,
    isLoaded,
    refreshSavedBooks: loadSavedBooks,
  };
}
