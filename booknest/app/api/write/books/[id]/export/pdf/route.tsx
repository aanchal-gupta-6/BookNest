// import { NextRequest, NextResponse } from "next/server";
// import { pdf, Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
// import React from "react";

// // Import your database connection and Book model here

// const styles = StyleSheet.create({
//   page: {
//     padding: 55,
//     fontSize: 11,
//     fontFamily: "Helvetica",
//     lineHeight: 1.6,
//   },
//   title: {
//     fontSize: 25,
//     textAlign: "center",
//     marginBottom: 15,
//   },
//   author: {
//     textAlign: "center",
//     marginBottom: 35,
//   },
//   heading: {
//     fontSize: 18,
//     marginBottom: 15,
//     marginTop: 20,
//   },
//   content: {
//     fontSize: 11,
//     lineHeight: 1.7,
//   },
// });

// export async function GET(
//   request: NextRequest,
//   { params }: { params: Promise<{ id: string }> }
// ) {
//   try {
//     const { id } = await params;

//     // TODO: Fetch the book and chapters from your database.
//     // Replace this example with your actual database query.

//     const book = {
//       title: "Book Title",
//       authorName: "Author Name",
//       chapters: [],
//     };

//     const MyDocument = (
//       <Document>
//         <Page size="A4" style={styles.page}>
//           <Text style={styles.title}>{book.title}</Text>

//           <Text style={styles.author}>
//             By {book.authorName}
//           </Text>

//           {book.chapters.map((chapter: any, index: number) => (
//             <View key={index} wrap>
//               <Text style={styles.heading}>
//                 Chapter {index + 1}: {chapter.title}
//               </Text>

//               <Text style={styles.content}>
//                 {chapter.content}
//               </Text>
//             </View>
//           ))}
//         </Page>
//       </Document>
//     );

//     const pdfBuffer = await pdf(MyDocument).toBuffer();
    

//     return new NextResponse(pdfBuffer as unknown as BodyInit, {
//       headers: {
//         "Content-Type": "application/pdf",
//         "Content-Disposition": `inline; filename="${id}.pdf"`,
//       },
//     });

    

//   } catch (error) {
//     console.error("PDF generation error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to generate PDF" },
//       { status: 500 }
//     );
//   }
// }




// import { NextRequest, NextResponse } from "next/server";
// import React from "react";
// import {
//   pdf,
//   Document,
//   Page,
//   Text,
//   View,
//   Image,
//   StyleSheet,
// } from "@react-pdf/renderer";

// // import prisma from "@/lib/prisma";
// import { getCollection } from "@/lib/db";
// import { ObjectId } from "mongodb";

// // export const runtime = "nodejs";

// const styles = StyleSheet.create({
//   page: {
//     paddingTop: 55,
//     paddingBottom: 65,
//     paddingHorizontal: 55,
//     fontSize: 10,
//     fontFamily: "Helvetica",
//     lineHeight: 1.6,
//   },
//   coverPage: {
//     padding: 50,
//     justifyContent: "center",
//     alignItems: "center",
//     textAlign: "center",
//   },
//   cover: {
//     width: 190,
//     height: 270,
//     objectFit: "contain",
//     marginBottom: 30,
//   },
//   title: {
//     fontSize: 30,
//     textAlign: "center",
//     marginBottom: 15,
//     fontWeight: "bold",
//   },
//   subtitle: {
//     fontSize: 15,
//     textAlign: "center",
//     marginBottom: 25,
//   },
//   author: {
//     fontSize: 13,
//     textAlign: "center",
//     marginBottom: 10,
//   },
//   heading: {
//     fontSize: 19,
//     marginBottom: 15,
//     fontWeight: "bold",
//   },
//   subheading: {
//     fontSize: 13,
//     marginTop: 15,
//     marginBottom: 7,
//     fontWeight: "bold",
//   },
//   paragraph: {
//     fontSize: 10,
//     marginBottom: 8,
//     lineHeight: 1.7,
//   },
//   label: {
//     fontSize: 9,
//     color: "#64748b",
//     marginBottom: 3,
//   },
//   divider: {
//     borderBottomWidth: 1,
//     borderBottomColor: "#dddddd",
//     marginVertical: 15,
//   },
//   chapterTitle: {
//     fontSize: 23,
//     textAlign: "center",
//     marginBottom: 30,
//     fontWeight: "bold",
//   },
//   tocItem: {
//     fontSize: 11,
//     marginBottom: 10,
//   },
//   footer: {
//     position: "absolute",
//     bottom: 25,
//     left: 55,
//     right: 55,
//     textAlign: "center",
//     fontSize: 9,
//     color: "#777777",
//   },
// });

// function display(value: unknown): string {
//   if (value === null || value === undefined || value === "") {
//     return "Not provided";
//   }

//   if (Array.isArray(value)) {
//     return value.length ? value.join(", ") : "Not provided";
//   }

//   return String(value);
// }

// function Detail({
//   label,
//   value,
// }: {
//   label: string;
//   value: unknown;
// }) {
//   return (
//     <View style={{ marginBottom: 12 }}>
//       <Text style={styles.label}>{label}</Text>
//       <Text style={styles.paragraph}>{display(value)}</Text>
//     </View>
//   );
// }

// function Paragraphs({ content }: { content: string }) {
//   // Plain-text chapters are supported here.
//   // HTML chapter content needs HTML-to-PDF conversion.
//   return (
//     <View>
//       {content
//         .replace(/<[^>]*>/g, " ")
//         .split(/\n+/)
//         .filter((part) => part.trim())
//         .map((part, index) => (
//           <Text key={index} style={styles.paragraph}>
//             {part.trim()}
//           </Text>
//         ))}
//     </View>
//   );
// }
// type PdfChapter = {
//   id: string;
//   title: string;
//   content: string;
//   order: number;
// };
// export async function GET(
//   request: NextRequest,
//   { params }: { params: Promise<{ id: string }> }
// ) {
//   try {
//     const { id } = await params;

//     // Fetch actual book and chapters.
//   const booksCollection = await getCollection("writerbooks");
// const chaptersCollection = await getCollection("chapters");

// if (!ObjectId.isValid(id)) {
//   return NextResponse.json(
//     { success: false, message: "Invalid book ID." },
//     { status: 400 }
//   );
// }

// const book = await booksCollection.findOne({
//   _id: new ObjectId(id),
// });

// if (!book) {
//   return NextResponse.json(
//     { success: false, message: "Book not found." },
//     { status: 404 }
//   );
// }

// const chapters = await chaptersCollection
//   .find({
//     bookId: id,
//   })
//   .sort({ order: 1 })
//   .toArray();

//     if (!book) {
//       return NextResponse.json(
//         { success: false, message: "Book not found." },
//         { status: 404 }
//       );
//     }

//     // const chapters = book.chapters || [];

//     const MyDocument = (
//       <Document
//         title={book.title}
//         author={book.authorName || "Unknown Author"}
//         subject={book.description || ""}
//       >
//         {/* COVER PAGE */}
//         <Page size="A4" style={styles.coverPage}>
//           {book.coverUrl && (
//             <Image
//               src={book.coverUrl}
//               style={styles.cover}
//             />
//           )}

//           <Text style={styles.title}>
//             {book.title}
//           </Text>

//           {book.subtitle && (
//             <Text style={styles.subtitle}>
//               {book.subtitle}
//             </Text>
//           )}

//           <Text style={styles.author}>
//             By {book.authorName || "Unknown Author"}
//           </Text>

//           {book.coAuthor && (
//             <Text style={styles.author}>
//               Co-author: {book.coAuthor}
//             </Text>
//           )}

//           {book.publisher && (
//             <Text style={{ marginTop: 25 }}>
//               {book.publisher}
//             </Text>
//           )}
//         </Page>

//         {/* COPYRIGHT PAGE */}
//         <Page size="A4" style={styles.page}>
//           <Text style={styles.heading}>Copyright</Text>

//           <Detail label="Copyright" value={book.copyright} />
//           <Detail label="ISBN" value={book.isbn} />
//           <Detail label="Publisher" value={book.publisher} />
//           <Detail
//             label="Publication Date"
//             value={book.publicationDate}
//           />
//           <Detail label="Visibility" value={book.visibility} />
//         </Page>

//         {/* BOOK INFORMATION */}
//         <Page size="A4" style={styles.page}>
//           <Text style={styles.heading}>About This Book</Text>

//           <Detail label="Title" value={book.title} />
//           <Detail label="Subtitle" value={book.subtitle} />
//           <Detail label="Description" value={book.description} />
//           <Detail label="Synopsis" value={book.synopsis} />
//           <Detail label="Category" value={book.category} />
//           <Detail label="Subcategory" value={book.subcategory} />
//           <Detail label="Genres" value={book.genre} />
//           <Detail label="Tags" value={book.tags} />
//           <Detail label="Language" value={book.language} />
//         </Page>

//         {/* AUTHOR INFORMATION */}
//         <Page size="A4" style={styles.page}>
//           <Text style={styles.heading}>Author Information</Text>

//           <Detail label="Author" value={book.authorName} />
//           <Detail label="Co-author" value={book.coAuthor} />
//           <Detail
//             label="Target Audience"
//             value={book.targetAudience}
//           />
//           <Detail label="Age Group" value={book.ageGroup} />

//           <View style={styles.divider} />

//           <Text style={styles.heading}>Writing Information</Text>

//           <Detail label="Writing Style" value={book.writingStyle} />
//           <Detail label="Point of View" value={book.pointOfView} />
//           <Detail
//             label="Estimated Word Count"
//             value={book.estimatedWordCount}
//           />
//           <Detail
//             label="Main Characters"
//             value={book.mainCharacters}
//           />
//           <Detail label="Book Outline" value={book.bookOutline} />
//         </Page>

//         {/* SERIES INFORMATION */}
//         <Page size="A4" style={styles.page}>
//           <Text style={styles.heading}>Series Information</Text>

//           <Detail label="Series Name" value={book.seriesName} />
//           <Detail label="Series Number" value={book.seriesNumber} />
//         </Page>

//         {/* TABLE OF CONTENTS */}
//         {/* <Page size="A4" style={styles.page}>
//           <Text style={styles.heading}>Table of Contents</Text>

//           {chapters.length === 0 ? (
//             <Text>No chapters available.</Text>
//           ) : (
//            chapters.map((chapter: {
//   id: string;
//   title: string;
//   content: string;
//   order: number;
// }, index: number) => (
//               <Text key={chapter.id} style={styles.tocItem}>
//                 Chapter {index + 1}: {chapter.title}
//               </Text>
//             ))
//           )}
//         </Page> */}

//         {/* ACTUAL CHAPTERS */}
//         {/* {chapters.map((chapter: {
//   id: string;
//   title: string;
//   content: string;
//   order: number;
// }, index: number) => (
//           <Page
//             key={chapter.id}
//             size="A4"
//             style={styles.page}
//             wrap
//           >
//             <Text style={styles.chapterTitle}>
//               Chapter {index + 1}
//               {"\n"}
//               {chapter.title}
//             </Text>

//             <Paragraphs content={chapter.content || ""} />

//             <Text
//               style={styles.footer}
//               fixed
//               render={({ pageNumber, totalPages }) =>
//                 `${book.title} | Page ${pageNumber} of ${totalPages}`
//               }
//             />
//           </Page>
//         ))} */}
//       </Document>
//     );

//     const pdfBuffer = await pdf(MyDocument).toBuffer();

//     const arrayBuffer = await new Response(
//       pdfBuffer as unknown as BodyInit
//     ).arrayBuffer();

//     return new Response(arrayBuffer, {
//       status: 200,
//       headers: {
//         "Content-Type": "application/pdf",
//         "Content-Disposition": `inline; filename="${id}.pdf"`,
//         "Cache-Control": "no-store",
//       },
//     });
//   } catch (error) {
//     console.error("PDF generation error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Unable to generate PDF.",
//       },
//       { status: 500 }
//     );
//   }
// }




import { NextRequest, NextResponse } from "next/server";
import React from "react";
import {
  pdf,
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
} from "@react-pdf/renderer";
import { ObjectId, type Document as MongoDoc } from "mongodb";
import { getCollection } from "@/lib/db";



const styles = StyleSheet.create({
  page: {
    paddingTop: 48,
    paddingBottom: 56,
    paddingHorizontal: 48,
    fontSize: 10,
    fontFamily: "Helvetica",
    lineHeight: 1.55,
    color: "#1e293b",
  },
  fullCoverPage: {
    padding: 0,
    margin: 0,
    width: "100%",
    height: "100%",
    position: "relative",
    backgroundColor: "#0f172a",
  },
  fullCoverImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  fallbackCover: {
    flex: 1,
    padding: 56,
    justifyContent: "space-between",
    alignItems: "center",
    textAlign: "center",
    backgroundColor: "#0f172a",
    color: "#ffffff",
  },
  fallbackBadge: {
    fontSize: 10,
    letterSpacing: 2,
    textTransform: "uppercase",
    color: "#94a3b8",
  },
  fallbackTitle: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 12,
    textAlign: "center",
  },
  fallbackSubtitle: {
    fontSize: 14,
    color: "#cbd5e1",
    marginBottom: 20,
    textAlign: "center",
  },
  fallbackAuthor: {
    fontSize: 13,
    color: "#e2e8f0",
    marginBottom: 6,
    textAlign: "center",
  },
  fallbackPublisher: {
    fontSize: 10,
    color: "#94a3b8",
    textAlign: "center",
  },
  heading: {
    fontSize: 16,
    marginBottom: 12,
    marginTop: 6,
    fontWeight: "bold",
    color: "#0f172a",
    borderBottomWidth: 1,
    borderBottomColor: "#cbd5e1",
    paddingBottom: 6,
  },
  table: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    marginBottom: 18,
  },
  tableHeaderRow: {
    flexDirection: "row",
    backgroundColor: "#f1f5f9",
    borderBottomWidth: 1,
    borderBottomColor: "#cbd5e1",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  tableRowLast: {
    flexDirection: "row",
  },
  keyCellHeader: {
    width: "32%",
    padding: 8,
    fontWeight: "bold",
    fontSize: 9.5,
    color: "#0f172a",
    borderRightWidth: 1,
    borderRightColor: "#cbd5e1",
  },
  valCellHeader: {
    width: "68%",
    padding: 8,
    fontWeight: "bold",
    fontSize: 9.5,
    color: "#0f172a",
  },
  keyCell: {
    width: "32%",
    padding: 8,
    fontWeight: "bold",
    fontSize: 9.5,
    color: "#334155",
    backgroundColor: "#f8fafc",
    borderRightWidth: 1,
    borderRightColor: "#e2e8f0",
  },
  valCell: {
    width: "68%",
    padding: 8,
    fontSize: 9.5,
    color: "#1e293b",
  },
  tocNumHeader: {
    width: "14%",
    padding: 8,
    fontWeight: "bold",
    fontSize: 9.5,
    color: "#0f172a",
    borderRightWidth: 1,
    borderRightColor: "#cbd5e1",
  },
  tocTitleHeader: {
    width: "64%",
    padding: 8,
    fontWeight: "bold",
    fontSize: 9.5,
    color: "#0f172a",
    borderRightWidth: 1,
    borderRightColor: "#cbd5e1",
  },
  tocOrderHeader: {
    width: "22%",
    padding: 8,
    fontWeight: "bold",
    fontSize: 9.5,
    color: "#0f172a",
    textAlign: "right",
  },
  tocNumCell: {
    width: "14%",
    padding: 8,
    fontSize: 9.5,
    color: "#334155",
    borderRightWidth: 1,
    borderRightColor: "#e2e8f0",
  },
  tocTitleCell: {
    width: "64%",
    padding: 8,
    fontSize: 9.5,
    color: "#1e293b",
    borderRightWidth: 1,
    borderRightColor: "#e2e8f0",
  },
  tocOrderCell: {
    width: "22%",
    padding: 8,
    fontSize: 9.5,
    color: "#475569",
    textAlign: "right",
  },
  chapterHeaderBlock: {
    marginBottom: 24,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#cbd5e1",
  },
  chapterLabel: {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 1.5,
    color: "#64748b",
    marginBottom: 6,
    textAlign: "center",
  },
  chapterTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0f172a",
    textAlign: "center",
  },
  paragraph: {
    fontSize: 10.5,
    marginBottom: 10,
    lineHeight: 1.75,
    color: "#1e293b",
  },
  footer: {
    position: "absolute",
    bottom: 22,
    left: 48,
    right: 48,
    textAlign: "center",
    fontSize: 8.5,
    color: "#64748b",
  },
});

function display(value: unknown): string {
  if (value === null || value === undefined || value === "") {
    return "Not provided";
  }

  if (Array.isArray(value)) {
    return value.length ? value.join(", ") : "Not provided";
  }

  if (value instanceof Date) {
    return value.toISOString().split("T")[0];
  }

  if (typeof value === "object") {
    try {
      return JSON.stringify(value);
    } catch {
      return "Not provided";
    }
  }

  return String(value);
}

function stripHtmlToText(value: unknown): string {
  const raw = display(value);
  return (
    raw
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/\s+/g, " ")
      .trim() || "Not provided"
  );
}

// function htmlToParagraphs(content: string): string[] {
//   const normalized = content
//     .replace(/<\/(p|div|h1|h2|h3|h4|h5|h6|li|blockquote)>/gi, "\n\n")
//     .replace(/<br\s*\/?>/gi, "\n")
//     .replace(/<[^>]*>/g, "")
//     .replace(/&nbsp;/gi, " ")
//     .replace(/&amp;/gi, "&")
//     .replace(/&lt;/gi, "<")
//     .replace(/&gt;/gi, ">")
//     .replace(/&quot;/gi, '"')
//     .replace(/&#39;/gi, "'");

//   return normalized
//     .split(/\n+/)
//     .map((part) => part.replace(/\s+/g, " ").trim())
//     .filter(Boolean);
// }

// function ChapterParagraphs({ content }: { content: string }) {
//   const paragraphs = htmlToParagraphs(content);

//   if (paragraphs.length === 0) {
//     return <Text style={styles.paragraph}>No content available.</Text>;
//   }

//   return (
//     <View>
//       {paragraphs.map((part, index) => (
//         <Text key={index} style={styles.paragraph}>
//           {part}
//         </Text>
//       ))}
//     </View>
//   );
// }



// type ChapterBlock =
//   | { type: "text"; value: string }
//   | { type: "image"; value: string };

// type ChapterBlock =
//   | { type: "text"; value: string }
//   | {
//       type: "image";
//       value: string;
//       width?: string;
//       height?: string;
//       borderWidth?: number;
//       borderColor?: string;
//       borderStyle?: string;
//       rotation?: number;
//       imageAlign?: string;
//     };

type ChapterBlock =
  | { type: "text"; value: string }
  | {
      type: "image";
      value: string;
      width: string;
      height: string;
      borderWidth: number;
      borderColor: string;
      borderStyle: string;
      rotation?: number;
      imageAlign: string;
    };

// function htmlToBlocks(content: string): ChapterBlock[] {
//   const blocks: ChapterBlock[] = [];

//   // Split the HTML while preserving image tags
//   const parts = content.split(/(<img\b[^>]*>)/gi);

//   for (const part of parts) {
//     if (!part.trim()) continue;

//     // Handle image tags
//     if (/^<img\b/i.test(part)) {
//       const srcMatch = part.match(
//         /\bsrc\s*=\s*["']([^"']+)["']/i
//       );

//       if (srcMatch?.[1]) {
//         blocks.push({
//           type: "image",
//           value: srcMatch[1]
//             .replace(/&amp;/gi, "&")
//             .trim(),
//         });
//       }

//       continue;
//     }

//     // Handle text and paragraphs
//     const normalized = part
//       .replace(
//         /<\/(p|div|h1|h2|h3|h4|h5|h6|li|blockquote)>/gi,
//         "\n"
//       )
//       .replace(/<br\s*\/?>/gi, "\n")
//       .replace(/<[^>]*>/g, "")
//       .replace(/&nbsp;/gi, " ")
//       .replace(/&amp;/gi, "&")
//       .replace(/&lt;/gi, "<")
//       .replace(/&gt;/gi, ">")
//       .replace(/&quot;/gi, '"')
//       .replace(/&#39;/gi, "'");

//     normalized
//       .split(/\n+/)
//       .map((text) => text.replace(/\s+/g, " ").trim())
//       .filter(Boolean)
//       .forEach((text) => {
//         blocks.push({
//           type: "text",
//           value: text,
//         });
//       });
//   }

//   return blocks;
// }






function htmlToBlocks(content: string): ChapterBlock[] {
  const blocks: ChapterBlock[] = [];

  const parts = content.split(/(<img\b[^>]*>)/gi);

  for (const part of parts) {
    if (!part.trim()) continue;

    if (/^<img\b/i.test(part)) {
      const getAttr = (name: string) => {
        const match = part.match(
          new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, "i")
        );

        return match?.[1] || "";
      };

      const src = getAttr("src");

      if (src) {
        blocks.push({
          type: "image",
          value: src.replace(/&amp;/gi, "&").trim(),

          width: getAttr("width") || "320px",
          height: getAttr("height") || "auto",

          borderWidth: Number(
            getAttr("data-border-width") || 0
          ),

          borderColor:
            getAttr("data-border-color") || "#111827",

          borderStyle:
            getAttr("data-border-style") || "solid",

          imageAlign:
            getAttr("data-image-align") || "center",
        });
      }

      continue;
    }

    const normalized = part
      .replace(
        /<\/(p|div|h1|h2|h3|h4|h5|h6|li|blockquote)>/gi,
        "\n"
      )
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]*>/g, "")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'");

    normalized
      .split(/\n+/)
      .map(text => text.replace(/\s+/g, " ").trim())
      .filter(Boolean)
      .forEach(value => {
        blocks.push({
          type: "text",
          value,
        });
      });
  }

  return blocks;
}





// function ChapterParagraphs({
//   content,
//   origin,
// }: {
//   content: string;
//   origin: string;
// }) {
//   const blocks = htmlToBlocks(content);

//   if (blocks.length === 0) {
//     return (
//       <Text style={styles.paragraph}>
//         No content available.
//       </Text>
//     );
//   }

//   return (
//     <View>
//       {blocks.map((block, index) => {
//         if (block.type === "image") {
//           let src = block.value;

//           // Resolve relative image URLs
//           if (src.startsWith("/")) {
//             src = `${origin}${src}`;
//           }

//           return (
//             <Image
//               key={`image-${index}`}
//               src={src}
//               style={{
//                 width: "100%",
//                 height: 240,
//                 objectFit: "contain",
//                 marginBottom: 12,
//               }}
//             />
//           );
//         }

//         return (
//           <Text
//             key={`text-${index}`}
//             style={styles.paragraph}
//           >
//             {block.value}
//           </Text>
//         );
//       })}
//     </View>
//   );
// }






function ChapterParagraphs({
  content,
  origin,
}: {
  content: string;
  origin: string;
}) {
  const blocks = htmlToBlocks(content);

  if (!blocks.length) {
    return (
      <Text style={styles.paragraph}>
        No content available.
      </Text>
    );
  }

  return (
    <View>
      {blocks.map((block, index) => {
        if (block.type === "image") {
          let src = block.value;

          if (src.startsWith("/")) {
            src = `${origin}${src}`;
          }

          const widthValue =
            Number.parseFloat(block.width) || 320;

          const heightValue =
            block.height === "auto"
              ? undefined
              : Number.parseFloat(block.height);

          return (
            <View
              key={`image-${index}`}
              wrap={false}
              style={{
                width: Math.min(widthValue, 498),
                alignSelf:
                  block.imageAlign === "left"
                    ? "flex-start"
                    : block.imageAlign === "right"
                    ? "flex-end"
                    : "center",

                marginTop: 8,
                marginBottom: 14,

                borderWidth: block.borderWidth,
                borderColor: block.borderColor,
                borderStyle: "solid",
                padding: 0,
              }}
            >
              <Image
                src={src}
                style={{
                  width: "100%",
                  height: heightValue || 240,
                  objectFit: "contain",
                }}
              />
            </View>
          );
        }

        return (
          <Text
            key={`text-${index}`}
            style={styles.paragraph}
          >
            {block.value}
          </Text>
        );
      })}
    </View>
  );
}




function DetailsTable({
  sectionTitle,
  rows,
}: {
  sectionTitle: string;
  rows: Array<{ label: string; value: unknown }>;
}) {
  return (
    <View>
      <Text style={styles.heading}>{sectionTitle}</Text>
      <View style={styles.table}>
        <View style={styles.tableHeaderRow}>
          <Text style={styles.keyCellHeader}>Field</Text>
          <Text style={styles.valCellHeader}>Details</Text>
        </View>
        {rows.map((row, idx) => {
          const isLast = idx === rows.length - 1;
          return (
            <View
              key={row.label}
              style={isLast ? styles.tableRowLast : styles.tableRow}
              wrap={false}
            >
              <Text style={styles.keyCell}>{row.label}</Text>
              <Text style={styles.valCell}>{stripHtmlToText(row.value)}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

async function streamToBuffer(
  streamOrBuffer: NodeJS.ReadableStream | Buffer | Uint8Array
): Promise<Buffer> {
  if (Buffer.isBuffer(streamOrBuffer)) {
    return streamOrBuffer;
  }
  if (streamOrBuffer instanceof Uint8Array) {
    return Buffer.from(streamOrBuffer);
  }

  const chunks: Buffer[] = [];
  for await (const chunk of streamOrBuffer) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

async function loadCoverSource(coverUrl: unknown): Promise<string | Buffer | null> {
  if (typeof coverUrl !== "string" || !coverUrl.trim()) {
    return null;
  }

  const trimmed = coverUrl.trim();
  if (trimmed.startsWith("data:image/")) {
    return trimmed;
  }

  try {
    const res = await fetch(trimmed, { cache: "no-store" });
    if (!res.ok) {
      console.warn("Cover image fetch failed with status:", res.status);
      return null;
    }
    const arrayBuffer = await res.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (err) {
    console.warn("Cover image fetch error:", err);
    return null;
  }
}

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_") || "book";
}

async function findBookById(
  id: string
): Promise<{ book: MongoDoc; matchedCollection: string; dbName: string } | null> {
  const primaryCollectionName = "writerbooks";
  const booksCollection = await getCollection(primaryCollectionName);
  const db = booksCollection.db;
  const objectId = new ObjectId(id);

  const primaryMatch = await booksCollection.findOne({ _id: objectId });
  if (primaryMatch) {
    return {
      book: primaryMatch,
      matchedCollection: primaryCollectionName,
      dbName: db.databaseName,
    };
  }

  const collections = await db.listCollections().toArray();
  for (const col of collections) {
    if (col.name === primaryCollectionName || col.name === "chapters") continue;
    const doc = await db.collection(col.name).findOne({ _id: objectId });
    if (doc) {
      return {
        book: doc,
        matchedCollection: col.name,
        dbName: db.databaseName,
      };
    }
  }

  return null;
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid book ID." },
        { status: 400 }
      );
    }

    const found = await findBookById(id);
    if (!found) {
      return NextResponse.json(
        { success: false, message: "Book not found." },
        { status: 404 }
      );
    }

    const { book, matchedCollection, dbName } = found;
    const chaptersCollection = await getCollection("chapters");
    // const bookObjectId = new ObjectId(id);

    // const chapters = await chaptersCollection
    //   .find({
    //     $or: [{ bookId: id }, { bookId: bookObjectId }],
    //   })
    //   .sort({ order: 1 })
    //   .toArray();

    const chapters = Array.isArray(book.chapters)
  ? [...book.chapters].sort(
      (a, b) => Number(a.order || 0) - Number(b.order || 0)
    )
  : [];

// console.log("PDF Book ID:", id);
// console.log("Chapters found:", chapters.length);
// console.log("First chapter:", chapters[0] || "No chapters found");

    const bookTitle =
      display(book.title) !== "Not provided" ? String(book.title) : "Untitled Book";
    const authorName =
      display(book.authorName) !== "Not provided" ? String(book.authorName) : "Unknown Author";
    const coverSource = await loadCoverSource(book.coverUrl);

//     console.log("PDF Book ID:", id);
// console.log("Chapters found:", chapters.length);

// console.log(
//   "First chapter:",
//   chapters[0]
//     ? {
//         _id: chapters[0]._id,
//         bookId: chapters[0].bookId,
//         title: chapters[0].title,
//         content: chapters[0].content,
//       }
//     : "No chapters found"
// );

    const MyDocument = (
      <Document
        title={bookTitle}
        author={authorName}
        subject={display(book.description) !== "Not provided" ? String(book.description) : ""}
      >
        {/* PAGE 1: FULL-BLEED COVER PAGE */}
        <Page size="A4" style={styles.fullCoverPage}>
          {coverSource ? (
            <Image src={coverSource} style={styles.fullCoverImage} />
          ) : (
            <View style={styles.fallbackCover}>
              <Text style={styles.fallbackBadge}>Book Edition</Text>
              <View>
                <Text style={styles.fallbackTitle}>{bookTitle}</Text>
                {typeof book.subtitle === "string" && book.subtitle.trim() !== "" && (
                  <Text style={styles.fallbackSubtitle}>{book.subtitle}</Text>
                )}
                <Text style={styles.fallbackAuthor}>By {authorName}</Text>
                {typeof book.coAuthor === "string" && book.coAuthor.trim() !== "" && (
                  <Text style={styles.fallbackAuthor}>Co-author: {book.coAuthor}</Text>
                )}
              </View>
              {typeof book.publisher === "string" && book.publisher.trim() !== "" ? (
                <Text style={styles.fallbackPublisher}>{book.publisher}</Text>
              ) : (
                <Text style={styles.fallbackPublisher}>Generated Manuscript</Text>
              )}
            </View>
          )}
        </Page>

        {/* BOOK DETAILS TABLES */}
        <Page size="A4" style={styles.page} wrap>
          <DetailsTable
            sectionTitle="About This Book"
            rows={[
              { label: "Title", value: book.title },
              { label: "Subtitle", value: book.subtitle },
              { label: "Description", value: book.description },
              { label: "Synopsis", value: book.synopsis },
              { label: "Category", value: book.category },
              { label: "Subcategory", value: book.subcategory },
              { label: "Genres", value: book.genre },
              { label: "Tags", value: book.tags },
              { label: "Language", value: book.language },
            ]}
          />

          <DetailsTable
            sectionTitle="Copyright & Publishing"
            rows={[
              { label: "Copyright", value: book.copyright },
              { label: "ISBN", value: book.isbn },
              { label: "Publisher", value: book.publisher },
              { label: "Publication Date", value: book.publicationDate },
              { label: "Visibility", value: book.visibility },
            ]}
          />

          <DetailsTable
            sectionTitle="Author & Writing Information"
            rows={[
              { label: "Author", value: book.authorName },
              { label: "Co-author", value: book.coAuthor },
              { label: "Target Audience", value: book.targetAudience },
              { label: "Age Group", value: book.ageGroup },
              { label: "Writing Style", value: book.writingStyle },
              { label: "Point of View", value: book.pointOfView },
              { label: "Estimated Word Count", value: book.estimatedWordCount },
              { label: "Main Characters", value: book.mainCharacters },
              { label: "Book Outline", value: book.bookOutline },
            ]}
          />

          <DetailsTable
            sectionTitle="Series Information"
            rows={[
              { label: "Series Name", value: book.seriesName },
              { label: "Series Number", value: book.seriesNumber },
            ]}
          />

          <Text
            style={styles.footer}
            fixed
            render={({ pageNumber, totalPages }) =>
              `${bookTitle} | Page ${pageNumber} of ${totalPages}`
            }
          />
        </Page>

        {/* TABLE OF CONTENTS */}
        <Page size="A4" style={styles.page} wrap>
          <Text style={styles.heading}>Table of Contents</Text>

          <View style={styles.table}>
            <View style={styles.tableHeaderRow}>
              <Text style={styles.tocNumHeader}>Sr.No.</Text>
              <Text style={styles.tocTitleHeader}>Chapter Title</Text>
              <Text style={styles.tocOrderHeader}>Order</Text>
            </View>

            {chapters.length === 0 ? (
              <View style={styles.tableRowLast}>
                <Text style={styles.tocNumCell}>-</Text>
                <Text style={styles.tocTitleCell}>No chapters available</Text>
                <Text style={styles.tocOrderCell}>-</Text>
              </View>
            ) : (
              chapters.map((chapter, index) => {
                const isLast = index === chapters.length - 1;
                const chapterTitle =
                  typeof chapter.title === "string" && chapter.title.trim() !== ""
                    ? chapter.title
                    : "Untitled";
                const orderValue =
                  chapter.order !== undefined && chapter.order !== null
                    ? String(chapter.order)
                    : String(index + 1);

                return (
                  <View
                    key={chapter._id ? String(chapter._id) : `toc-${index}`}
                    style={isLast ? styles.tableRowLast : styles.tableRow}
                    wrap={false}
                  >
                    <Text style={styles.tocNumCell}>{index + 1}</Text>
                    <Text style={styles.tocTitleCell}>{chapterTitle}</Text>
                    <Text style={styles.tocOrderCell}>{orderValue}</Text>
                  </View>
                );
              })
            )}
          </View>

          <Text
            style={styles.footer}
            fixed
            render={({ pageNumber, totalPages }) =>
              `${bookTitle} | Page ${pageNumber} of ${totalPages}`
            }
          />
        </Page>

        {/* CHAPTERS */}
        {chapters.map((chapter, index) => {
          const chapterKey = chapter._id ? String(chapter._id) : `chapter-${index}`;
          const chapterTitle =
            typeof chapter.title === "string" && chapter.title.trim() !== ""
              ? chapter.title
              : "Untitled";

          return (
            <Page key={chapterKey} size="A4" style={styles.page} wrap>
              <View style={styles.chapterHeaderBlock}>
                <Text style={styles.chapterLabel}>Chapter {index + 1}</Text>
                <Text style={styles.chapterTitle}>{chapterTitle}</Text>
              </View>

              {/* <ChapterParagraphs
                content={typeof chapter.content === "string" ? chapter.content : ""}
              /> */}

              <ChapterParagraphs
  content={
    typeof chapter.content === "string"
      ? chapter.content
      : ""
  }
  origin={_request.nextUrl.origin}
/>

              <Text
                style={styles.footer}
                fixed
                render={({ pageNumber, totalPages }) =>
                  `${bookTitle} | Page ${pageNumber} of ${totalPages}`
                }
              />
            </Page>
          );
        })}
      </Document>
    );

    const rawPdf = await pdf(MyDocument).toBuffer();
    const pdfBuffer = await streamToBuffer(
      rawPdf as unknown as NodeJS.ReadableStream | Buffer | Uint8Array
    );
    const safeFilename = sanitizeFilename(id);

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${safeFilename}.pdf"`,
        "Content-Length": String(pdfBuffer.length),
        "Cache-Control": "no-store",
        "X-Book-Collection": matchedCollection,
        "X-Book-Database": dbName,
      },
    });
  } catch (error) {
    console.error("PDF generation error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to generate PDF.",
      },
      { status: 500 }
    );
  }
}



// import { NextRequest, NextResponse } from "next/server";
// import React from "react";

// import {
//   pdf,
//   Document,
//   Page,
//   Text,
//   View,
//   Image,
//   StyleSheet,
// } from "@react-pdf/renderer";

// import { getCollection } from "@/lib/db";
// import { ObjectId } from "mongodb";

// // export const runtime = "nodejs";

// type PdfChapter = {
//   _id?: ObjectId;
//   id?: string;
//   title?: string;
//   content?: string;
//   order?: number;
// };

// type PdfBook = {
//   _id: ObjectId;

//   title: string;
//   subtitle?: string;
//   description?: string;
//   synopsis?: string;

//   category?: string;
//   subcategory?: string;
//   genre?: string[];
//   tags?: string[];
//   language?: string;
//   coverUrl?: string;

//   authorName?: string;
//   coAuthor?: string;
//   targetAudience?: string;
//   ageGroup?: string;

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

// const styles = StyleSheet.create({
//   page: {
//     paddingTop: 55,
//     paddingBottom: 65,
//     paddingHorizontal: 55,
//     fontSize: 10,
//     fontFamily: "Helvetica",
//     lineHeight: 1.6,
//   },

//   coverPage: {
//     padding: 50,
//     justifyContent: "center",
//     alignItems: "center",
//     textAlign: "center",
//   },

//   cover: {
//     width: 190,
//     height: 270,
//     objectFit: "contain",
//     marginBottom: 30,
//   },

//   title: {
//     fontSize: 30,
//     textAlign: "center",
//     marginBottom: 15,
//     fontWeight: "bold",
//   },

//   subtitle: {
//     fontSize: 15,
//     textAlign: "center",
//     marginBottom: 25,
//   },

//   author: {
//     fontSize: 13,
//     textAlign: "center",
//     marginBottom: 10,
//   },

//   heading: {
//     fontSize: 19,
//     marginBottom: 15,
//     fontWeight: "bold",
//   },

//   chapterTitle: {
//     fontSize: 23,
//     textAlign: "center",
//     marginBottom: 30,
//     fontWeight: "bold",
//   },

//   paragraph: {
//     fontSize: 10,
//     marginBottom: 8,
//     lineHeight: 1.7,
//   },

//   label: {
//     fontSize: 9,
//     color: "#64748b",
//     marginBottom: 3,
//   },

//   tocItem: {
//     fontSize: 11,
//     marginBottom: 10,
//   },

//   divider: {
//     borderBottomWidth: 1,
//     borderBottomColor: "#dddddd",
//     marginVertical: 15,
//   },

//   footer: {
//     position: "absolute",
//     bottom: 25,
//     left: 55,
//     right: 55,
//     textAlign: "center",
//     fontSize: 9,
//     color: "#777777",
//   },
// });

// function display(value: unknown): string {
//   if (
//     value === null ||
//     value === undefined ||
//     value === ""
//   ) {
//     return "Not provided";
//   }

//   if (Array.isArray(value)) {
//     return value.length
//       ? value.join(", ")
//       : "Not provided";
//   }

//   return String(value);
// }

// function Detail({
//   label,
//   value,
// }: {
//   label: string;
//   value: unknown;
// }) {
//   return (
//     <View style={{ marginBottom: 12 }}>
//       <Text style={styles.label}>{label}</Text>

//       <Text style={styles.paragraph}>
//         {display(value)}
//       </Text>
//     </View>
//   );
// }

// function Paragraphs({
//   content,
// }: {
//   content: string;
// }) {
//   return (
//     <View>
//       {content
//         .replace(/<[^>]*>/g, " ")
//         .split(/\n+/)
//         .filter((part) => part.trim())
//         .map((part, index) => (
//           <Text
//             key={index}
//             style={styles.paragraph}
//           >
//             {part.trim()}
//           </Text>
//         ))}
//     </View>
//   );
// }

// export async function GET(
//   request: NextRequest,
//   { params }: { params: Promise<{ id: string }> }
// ) {
//   try {
//     const { id } = await params;

//     // Validate MongoDB ID
//     if (!ObjectId.isValid(id)) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Invalid book ID",
//         },
//         { status: 400 }
//       );
//     }

//     // Connect to MongoDB collections
//     const booksCollection = await getCollection("writerbooks");
//     const chaptersCollection = await getCollection("chapters");

//     // Fetch actual book
//     const book = await booksCollection.findOne({
//       _id: new ObjectId(id),
//     });

//     if (!book) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Book not found",
//         },
//         { status: 404 }
//       );
//     }

//     // Fetch actual chapters
//     const chapters = await chaptersCollection
//       .find({
//         bookId: id,
//       })
//       .sort({ order: 1 })
//       .toArray();

//     // Continue with Part 7 here

//   } catch (error) {
//     console.error("PDF generation error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Unable to generate PDF",
//       },
//       { status: 500 }
//     );
//   }
// }

// const MyDocument = (
//   <Document
//     title={String(book.title || "Untitled Book")}
//     author={String(book.authorName || "Unknown Author")}
//     subject={String(book.description || "")}
//   >

//     {/* COVER PAGE */}

//     <Page size="A4" style={styles.coverPage}>

//       {book.coverUrl && (
//         <Image
//           src={String(book.coverUrl)}
//           style={styles.cover}
//         />
//       )}

//       <Text style={styles.title}>
//         {String(book.title || "Untitled Book")}
//       </Text>

//       {book.subtitle && (
//         <Text style={styles.subtitle}>
//           {String(book.subtitle)}
//         </Text>
//       )}

//       <Text style={styles.author}>
//         By {String(book.authorName || "Unknown Author")}
//       </Text>

//       {book.coAuthor && (
//         <Text style={styles.author}>
//           Co-author: {String(book.coAuthor)}
//         </Text>
//       )}

//       {book.publisher && (
//         <Text>
//           {String(book.publisher)}
//         </Text>
//       )}

//     </Page>

//     {/* COPYRIGHT PAGE */}

//     <Page size="A4" style={styles.page}>

//       <Text style={styles.heading}>
//         Copyright Information
//       </Text>

//       <Detail label="Copyright" value={book.copyright} />
//       <Detail label="ISBN" value={book.isbn} />
//       <Detail label="Publisher" value={book.publisher} />
//       <Detail label="Publication Date" value={book.publicationDate} />

//     </Page>

//     {/* BOOK DETAILS */}

//     <Page size="A4" style={styles.page}>

//       <Text style={styles.heading}>
//         About This Book
//       </Text>

//       <Detail label="Title" value={book.title} />
//       <Detail label="Subtitle" value={book.subtitle} />
//       <Detail label="Description" value={book.description} />
//       <Detail label="Synopsis" value={book.synopsis} />
//       <Detail label="Category" value={book.category} />
//       <Detail label="Subcategory" value={book.subcategory} />
//       <Detail label="Genres" value={book.genre} />
//       <Detail label="Tags" value={book.tags} />
//       <Detail label="Language" value={book.language} />

//     </Page>

//     {/* AUTHOR DETAILS */}

//     <Page size="A4" style={styles.page}>

//       <Text style={styles.heading}>
//         Author Information
//       </Text>

//       <Detail label="Author" value={book.authorName} />
//       <Detail label="Co-author" value={book.coAuthor} />
//       <Detail label="Target Audience" value={book.targetAudience} />
//       <Detail label="Age Group" value={book.ageGroup} />

//       <View style={styles.divider} />

//       <Text style={styles.heading}>
//         Writing Information
//       </Text>

//       <Detail label="Writing Style" value={book.writingStyle} />
//       <Detail label="Point of View" value={book.pointOfView} />
//       <Detail label="Estimated Word Count" value={book.estimatedWordCount} />
//       <Detail label="Main Characters" value={book.mainCharacters} />
//       <Detail label="Book Outline" value={book.bookOutline} />

//     </Page>

//     {/* SERIES DETAILS */}

//     <Page size="A4" style={styles.page}>

//       <Text style={styles.heading}>
//         Series Information
//       </Text>

//       <Detail label="Series Name" value={book.seriesName} />
//       <Detail label="Series Number" value={book.seriesNumber} />

//     </Page>
