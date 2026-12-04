// // import path from "node:path";
// // import fs from "node:fs/promises";

// // const STORAGE_ROOT = path.resolve(
// //   process.env.BOOK_STORAGE_PATH || "./booknest-storage"
// // );

// // export function getStorageRoot() {
// //   return STORAGE_ROOT;
// // }

// // export function resolveStorageKey(storageKey) {
// //   if (
// //     typeof storageKey !== "string" ||
// //     !storageKey ||
// //     path.isAbsolute(storageKey)
// //   ) {
// //     throw new Error("Invalid storage key");
// //   }

// //   const resolvedPath = path.resolve(STORAGE_ROOT, storageKey);
// //   const relativePath = path.relative(STORAGE_ROOT, resolvedPath);

// //   if (
// //     relativePath === "" ||
// //     relativePath === ".." ||
// //     relativePath.startsWith(`..${path.sep}`) ||
// //     path.isAbsolute(relativePath)
// //   ) {
// //     throw new Error("Storage path is outside the allowed directory");
// //   }

// //   return resolvedPath;
// // }

// // export async function ensureStorageDirectories() {
// //   await Promise.all([
// //     fs.mkdir(path.join(STORAGE_ROOT, "books"), {
// //       recursive: true,
// //     }),
// //     fs.mkdir(path.join(STORAGE_ROOT, "covers"), {
// //       recursive: true,
// //     }),
// //     fs.mkdir(path.join(STORAGE_ROOT, "temp"), {
// //       recursive: true,
// //     }),
// //   ]);
// // }

// // export async function ensureBookDirectory(bookId) {
// //   if (!/^[a-zA-Z0-9_-]+$/.test(bookId)) {
// //     throw new Error("Invalid book ID");
// //   }

// //   const directory = resolveStorageKey(
// //     path.join("books", bookId)
// //   );

// //   await fs.mkdir(directory, { recursive: true });

// //   return directory;
// // }

// // export async function getStoredFile(storageKey) {
// //   const filePath = resolveStorageKey(storageKey);
// //   return fs.stat(filePath);
// // }

// // export async function deleteStoredFile(storageKey) {
// //   const filePath = resolveStorageKey(storageKey);
// //   await fs.rm(filePath, { force: true });
// // }

// import path from "node:path";
// import fs from "node:fs/promises";
// import { randomUUID } from "node:crypto";

// const STORAGE_ROOT = path.resolve(
//   process.env.BOOK_STORAGE_PATH || "./booknest-storage"
// );

// export function resolveStorageKey(storageKey) {
//   if (
//     typeof storageKey !== "string" ||
//     !storageKey ||
//     path.isAbsolute(storageKey)
//   ) {
//     throw new Error("Invalid storage key");
//   }

//   const resolvedPath = path.resolve(STORAGE_ROOT, storageKey);
//   const relativePath = path.relative(STORAGE_ROOT, resolvedPath);

//   if (
//     !relativePath ||
//     relativePath === ".." ||
//     relativePath.startsWith(`..${path.sep}`) ||
//     path.isAbsolute(relativePath)
//   ) {
//     throw new Error("Invalid storage path");
//   }

//   return resolvedPath;
// }

// export async function ensureStorageDirectories() {
//   await Promise.all(
//     ["books", "covers", "temp"].map((directory) =>
//       fs.mkdir(path.join(STORAGE_ROOT, directory), {
//         recursive: true,
//       })
//     )
//   );
// }

// export async function saveBookFile(fileBuffer, format) {
//   if (!Buffer.isBuffer(fileBuffer)) {
//     throw new Error("Invalid file buffer");
//   }

//   const bookId = randomUUID();
//   const extension = format.toLowerCase();
//   const storageKey = `books/${bookId}/original.${extension}`;

//   const destination = resolveStorageKey(storageKey);
//   const temporaryPath = `${destination}.uploading`;

//   await fs.mkdir(path.dirname(destination), { recursive: true });

//   try {
//     await fs.writeFile(temporaryPath, fileBuffer, { flag: "wx" });
//     await fs.rename(temporaryPath, destination);
//   } catch (error) {
//     await fs.rm(temporaryPath, { force: true }).catch(() => {});
//     await fs.rm(path.dirname(destination), {
//       recursive: true,
//       force: true,
//     }).catch(() => {});

//     throw error;
//   }

//   return {
//     bookId,
//     storageKey,
//     fileSize: BigInt(fileBuffer.length),
//   };
// }

// export async function deleteStoredFile(storageKey) {
//   const filePath = resolveStorageKey(storageKey);

//   await fs.rm(filePath, { force: true });
//   await fs.rm(path.dirname(filePath), {
//     recursive: true,
//     force: true,
//   });
// }





// import path from "node:path";
// import fs from "node:fs/promises";
// import { randomUUID } from "node:crypto";

// const STORAGE_ROOT = path.resolve(
//   process.env.BOOK_STORAGE_PATH || "./booknest-storage"
// );

// export function resolveStorageKey(storageKey) {
//   if (
//     !storageKey ||
//     path.isAbsolute(storageKey) ||
//     storageKey.includes("\\")
//   ) {
//     throw new Error("Invalid storage key");
//   }

  

//   const resolved = path.resolve(STORAGE_ROOT, storageKey);
//   const relative = path.relative(STORAGE_ROOT, resolved);

//   if (
//     !relative ||
//     relative === ".." ||
//     relative.startsWith(`..${path.sep}`) ||
//     path.isAbsolute(relative)
//   ) {
//     throw new Error("Invalid storage path");
//   }

//   return resolved;
// }
// export async function ensureStorageDirectories() {
//   await Promise.all(
//     ["books", "covers", "temp"].map((directory) =>
//       fs.mkdir(path.join(STORAGE_ROOT, directory), {
//         recursive: true,
//       })
//     )
//   );
// }

// export async function saveBookFile(buffer, format) {
//   const bookId = randomUUID();

//   const storageKey =
//     `books/${bookId}/original.${format.toLowerCase()}`;

//   const destination = resolveStorageKey(storageKey);
//   const temporaryPath = `${destination}.uploading`;

//   await fs.mkdir(path.dirname(destination), { recursive: true });

//   try {
//     await fs.writeFile(temporaryPath, buffer, { flag: "wx" });
//     await fs.rename(temporaryPath, destination);
//   } catch (error) {
//     await fs.rm(temporaryPath, { force: true });
//     throw error;
//   }

//   return {
//     bookId,
//     storageKey,
//     fileSize: buffer.length,
//   };
// }




// export async function saveBookCover(buffer, bookId, extension) {
//   const allowedExtensions = ["jpg", "png", "webp"];

//   if (!allowedExtensions.includes(extension)) {
//     throw new Error("Invalid cover image extension");
//   }

//   const storageKey = `covers/${bookId}/cover.${extension}`;
//   const destination = resolveStorageKey(storageKey);
//   const temporaryPath = `${destination}.uploading`;

//   await fs.mkdir(path.dirname(destination), { recursive: true });

//   try {
//     await fs.writeFile(temporaryPath, buffer, { flag: "wx" });
//     await fs.rename(temporaryPath, destination);
//   } catch (error) {
//     await fs.rm(temporaryPath, { force: true });
//     throw error;
//   }

//   return {
//     storageKey,
//     fileSize: buffer.length,
//   };
// }


// export async function deleteStoredFile(storageKey) {
//   const filePath = resolveStorageKey(storageKey);

//   await fs.rm(filePath, { force: true });
//   await fs.rm(path.dirname(filePath), {
//     recursive: true,
//     force: true,
//   });
// }



import path from "node:path";
import fs from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { Buffer } from "node:buffer";

const STORAGE_ROOT = path.resolve(
  process.env.BOOK_STORAGE_PATH || "./booknest-storage"
);

export function resolveStorageKey(storageKey) {
  if (
    !storageKey ||
    typeof storageKey !== "string" ||
    path.isAbsolute(storageKey) ||
    storageKey.includes("\\")
  ) {
    throw new Error("Invalid storage key");
  }

  const resolved = path.resolve(STORAGE_ROOT, storageKey);
  const relative = path.relative(STORAGE_ROOT, resolved);

  if (
    !relative ||
    relative === ".." ||
    relative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relative)
  ) {
    throw new Error("Invalid storage path");
  }

  return resolved;
}

export async function ensureStorageDirectories() {
  await Promise.all(
    // ["books", "covers", "temp"].map((directory) =>
    ["books", "covers", "profiles", "temp"].map((directory) =>
      fs.mkdir(path.join(STORAGE_ROOT, directory), {
        recursive: true,
      })
    )
  );
}

async function writePrivateFile(storageKey, buffer) {
  const destination = resolveStorageKey(storageKey);
  const temporaryPath = `${destination}.${randomUUID()}.uploading`;

  await fs.mkdir(path.dirname(destination), { recursive: true });

  try {
    await fs.writeFile(temporaryPath, buffer, { flag: "wx" });
    await fs.rename(temporaryPath, destination);
  } catch (error) {
    await fs.rm(temporaryPath, { force: true });
    throw error;
  }

  return storageKey;
}

export async function saveBookFile(buffer, format) {
  const bookId = randomUUID();
  const extension = String(format).toLowerCase();

  if (!["pdf", "epub"].includes(extension)) {
    throw new Error("Invalid ebook format");
  }

  const storageKey = `books/${bookId}/original.${extension}`;

  await writePrivateFile(storageKey, buffer);

  return {
    bookId,
    storageKey,
    fileSize: buffer.length,
  };
}

export async function saveBookCover(buffer, bookId, extension) {
  const allowedExtensions = ["jpg", "png", "webp"];

  if (!allowedExtensions.includes(extension)) {
    throw new Error("Invalid cover image extension");
  }

  const storageKey = `covers/${bookId}/cover.${extension}`;

  await writePrivateFile(storageKey, buffer);

  return {
    storageKey,
    fileSize: buffer.length,
  };
}

// Delete only the requested file. Do not remove its parent folder.
export async function deleteStoredFileOnly(storageKey) {
  const filePath = resolveStorageKey(storageKey);
  await fs.rm(filePath, { force: true });
}

// Retain the existing behaviour for deleting a whole book/cover folder.
export async function deleteStoredFile(storageKey) {
  const filePath = resolveStorageKey(storageKey);

  await fs.rm(filePath, { force: true });
  await fs.rm(path.dirname(filePath), {
    recursive: true,
    force: true,
  });
}




export async function saveProfileAvatar(buffer, userId, extension) {
  const allowedExtensions = ["jpg", "png", "webp"];

  if (!allowedExtensions.includes(extension)) {
    throw new Error("Invalid profile image extension");
  }

  const storageKey = `profiles/${userId}/avatar.${extension}`;

  await writePrivateFile(storageKey, buffer);

  return {
    storageKey,
    fileSize: buffer.length,
  };
}
