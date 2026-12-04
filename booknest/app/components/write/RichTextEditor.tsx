
// "use client";

// import { useEffect, type ReactNode } from "react";
// import { useEditor, EditorContent, type Editor } from "@tiptap/react";
// import StarterKit from "@tiptap/starter-kit";
// import { TextStyleKit } from "@tiptap/extension-text-style";
// import Highlight from "@tiptap/extension-highlight";
// import TextAlign from "@tiptap/extension-text-align";

// import {
//   Bold,
//   Italic,
//   Underline as UnderlineIcon,
//   Strikethrough,
//   AlignLeft,
//   AlignCenter,
//   AlignRight,
//   AlignJustify,
//   List,
//   ListOrdered,
//   Heading1,
//   Heading2,
//   Quote,
//   Undo2,
//   Redo2,
//   Link as LinkIcon,
//   Highlighter,
//   Type,
//   Minus,
// } from "lucide-react";

// type Props = {
//   content: string;
//   onChange: (html: string) => void;
// };

// const fontFamilies = [
//   { label: "Default", value: "" },
//   { label: "Georgia", value: "Georgia, serif" },
//   { label: "Arial", value: "Arial, sans-serif" },
//   { label: "Times New Roman", value: "'Times New Roman', serif" },
//   { label: "Verdana", value: "Verdana, sans-serif" },
//   { label: "Courier New", value: "'Courier New', monospace" },
// ];

// const textColors = [
//   "#111827",
//   "#2f644f",
//   "#2563eb",
//   "#7c3aed",
//   "#dc2626",
//   "#ea580c",
//   "#ca8a04",
//   "#64748b",
// ];

// const highlightColors = [
//   "#fef08a",
//   "#bbf7d0",
//   "#bfdbfe",
//   "#fbcfe8",
//   "#fed7aa",
// ];

// function ToolButton({
//   editor,
//   active,
//   label,
//   onClick,
//   children,
// }: {
//   editor: Editor;
//   active?: boolean;
//   label: string;
//   onClick: () => void;
//   children: ReactNode;
// }) {
//   return (
//     <button
//       type="button"
//       title={label}
//       aria-label={label}
//       onClick={onClick}
//       disabled={!editor.isEditable}
//       className={`flex h-9 min-w-9 items-center justify-center rounded-lg transition
//         ${
//           active
//             ? "bg-[#2f644f]/15 text-[#2f644f] dark:text-[#8bbca7]"
//             : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
//         }`}
//     >
//       {children}
//     </button>
//   );
// }

// export default function RichTextEditor({ content, onChange }: Props) {
//   const editor = useEditor({
//     extensions: [
//       StarterKit,
//       TextStyleKit,
//       Highlight.configure({
//         multicolor: true,
//       }),
//       TextAlign.configure({
//         types: ["heading", "paragraph"],
//       }),
//     ],
//     content: content || "<p></p>",
//     immediatelyRender: false,
//     editorProps: {
//       attributes: {
//         class:
//           "tiptap-book-editor min-h-[420px] px-5 py-6 text-base leading-8 outline-none sm:px-10 sm:py-8",
//       },
//     },
//     onUpdate({ editor }) {
//       onChange(editor.getHTML());
//     },
//   });

//   // Update editor content when the loaded chapter changes.
//   useEffect(() => {
//     if (!editor) return;

//     const currentContent = editor.getHTML();
//     const nextContent = content || "<p></p>";

//     if (currentContent !== nextContent) {
//       editor.commands.setContent(nextContent, {
//         emitUpdate: false,
//       });
//     }
//   }, [editor, content]);

//   if (!editor) {
//     return (
//       <div className="min-h-[420px] animate-pulse rounded-xl bg-[var(--muted)]" />
//     );
//   }

//   function addLink() {
//   if (!editor) return;

//   const previousUrl = editor.getAttributes("link").href;
//   const url = window.prompt("Enter link URL", previousUrl || "https://");

//   if (url === null) return;

//   if (!url.trim()) {
//     editor.chain().focus().unsetLink().run();
//     return;
//   }

//   editor
//     .chain()
//     .focus()
//     .extendMarkRange("link")
//     .setLink({ href: url.trim() })
//     .run();
// }

// function setFontFamily(value: string) {
//   if (!editor) return;

//   if (!value) {
//     editor.chain().focus().unsetFontFamily().run();
//     return;
//   }

//   editor.chain().focus().setFontFamily(value).run();
// }

// function setFontSize(value: string) {
//   if (!editor) return;

//   if (!value) {
//     editor.chain().focus().unsetFontSize().run();
//     return;
//   }

//   editor.chain().focus().setFontSize(`${value}px`).run();
// }
//   return (
//     <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
//       {/* Main toolbar */}
//       <div className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--card)]">
//         <div className="flex flex-wrap items-center gap-1 p-2">
//           {/* Font family and size */}
//           <div className="flex items-center gap-1">
//             <select
//               aria-label="Font family"
//               defaultValue=""
//               onChange={(e) => setFontFamily(e.target.value)}
//               className="h-9 max-w-[115px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 text-xs text-[var(--foreground)] sm:max-w-[150px]"
//             >
//               {fontFamilies.map((font) => (
//                 <option key={font.label} value={font.value}>
//                   {font.label}
//                 </option>
//               ))}
//             </select>

//             <select
//               aria-label="Font size"
//               defaultValue="16"
//               onChange={(e) => setFontSize(e.target.value)}
//               className="h-9 w-[65px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 text-xs text-[var(--foreground)]"
//             >
//               {[
//                 "12",
//                 "14",
//                 "16",
//                 "18",
//                 "20",
//                 "24",
//                 "28",
//                 "32",
//                 "36",
//                 "48",
//               ].map((size) => (
//                 <option key={size} value={size}>
//                   {size}px
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="mx-1 hidden h-6 w-px bg-[var(--border)] sm:block" />

//           <ToolButton
//             editor={editor}
//             label="Bold"
//             active={editor.isActive("bold")}
//             onClick={() => editor.chain().focus().toggleBold().run()}
//           >
//             <Bold size={17} />
//           </ToolButton>

//           <ToolButton
//             editor={editor}
//             label="Italic"
//             active={editor.isActive("italic")}
//             onClick={() => editor.chain().focus().toggleItalic().run()}
//           >
//             <Italic size={17} />
//           </ToolButton>

//           <ToolButton
//             editor={editor}
//             label="Underline"
//             active={editor.isActive("underline")}
//             onClick={() => editor.chain().focus().toggleUnderline().run()}
//           >
//             <UnderlineIcon size={17} />
//           </ToolButton>

//           <ToolButton
//             editor={editor}
//             label="Strikethrough"
//             active={editor.isActive("strike")}
//             onClick={() => editor.chain().focus().toggleStrike().run()}
//           >
//             <Strikethrough size={17} />
//           </ToolButton>

//           <div className="mx-1 hidden h-6 w-px bg-[var(--border)] sm:block" />

//           {/* Text color picker */}
//           <div className="relative flex h-9 min-w-9 items-center justify-center rounded-lg hover:bg-[var(--muted)]">
//             <input
//               type="color"
//               title="Text color"
//               aria-label="Text color"
//               defaultValue="#2f644f"
//               onChange={(e) =>
//                 editor.chain().focus().setColor(e.target.value).run()
//               }
//               className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
//             />
//             <Type size={17} className="text-[var(--foreground)]" />
//             <span className="absolute bottom-1 h-1 w-4 rounded-full bg-[#2f644f]" />
//           </div>

//           {/* Highlight picker */}
//           <div className="relative flex h-9 min-w-9 items-center justify-center rounded-lg hover:bg-[var(--muted)]">
//             <input
//               type="color"
//               title="Highlight color"
//               aria-label="Highlight color"
//               defaultValue="#fef08a"
//               onChange={(e) =>
//                 editor
//                   .chain()
//                   .focus()
//                   .toggleHighlight({ color: e.target.value })
//                   .run()
//               }
//               className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
//             />
//             <Highlighter size={17} className="text-[var(--foreground)]" />
//           </div>

//           <div className="mx-1 hidden h-6 w-px bg-[var(--border)] sm:block" />

//           <ToolButton
//             editor={editor}
//             label="Heading 1"
//             active={editor.isActive("heading", { level: 1 })}
//             onClick={() =>
//               editor.chain().focus().toggleHeading({ level: 1 }).run()
//             }
//           >
//             <Heading1 size={18} />
//           </ToolButton>

//           <ToolButton
//             editor={editor}
//             label="Heading 2"
//             active={editor.isActive("heading", { level: 2 })}
//             onClick={() =>
//               editor.chain().focus().toggleHeading({ level: 2 }).run()
//             }
//           >
//             <Heading2 size={18} />
//           </ToolButton>

//           <ToolButton
//             editor={editor}
//             label="Bullet list"
//             active={editor.isActive("bulletList")}
//             onClick={() => editor.chain().focus().toggleBulletList().run()}
//           >
//             <List size={18} />
//           </ToolButton>

//           <ToolButton
//             editor={editor}
//             label="Numbered list"
//             active={editor.isActive("orderedList")}
//             onClick={() => editor.chain().focus().toggleOrderedList().run()}
//           >
//             <ListOrdered size={18} />
//           </ToolButton>

//           <ToolButton
//             editor={editor}
//             label="Blockquote"
//             active={editor.isActive("blockquote")}
//             onClick={() => editor.chain().focus().toggleBlockquote().run()}
//           >
//             <Quote size={17} />
//           </ToolButton>

//           <ToolButton
//             editor={editor}
//             label="Insert link"
//             active={editor.isActive("link")}
//             onClick={addLink}
//           >
//             <LinkIcon size={17} />
//           </ToolButton>

//           <ToolButton
//             editor={editor}
//             label="Horizontal line"
//             onClick={() => editor.chain().focus().setHorizontalRule().run()}
//           >
//             <Minus size={17} />
//           </ToolButton>
//         </div>

//         {/* Alignment and history toolbar */}
//         <div className="flex items-center justify-between border-t border-[var(--border)] px-2 py-1">
//           <div className="flex items-center gap-1">
//             {[
//               { label: "Align left", value: "left", Icon: AlignLeft },
//               { label: "Align center", value: "center", Icon: AlignCenter },
//               { label: "Align right", value: "right", Icon: AlignRight },
//               { label: "Justify", value: "justify", Icon: AlignJustify },
//             ].map(({ label, value, Icon }) => (
//               <ToolButton
//                 key={value}
//                 editor={editor}
//                 label={label}
//                 active={editor.isActive("paragraph", {
//                   textAlign: value,
//                 })}
//                 onClick={() =>
//                   editor.chain().focus().setTextAlign(value).run()
//                 }
//               >
//                 <Icon size={17} />
//               </ToolButton>
//             ))}
//           </div>

//           <div className="flex items-center gap-1">
//             <ToolButton
//               editor={editor}
//               label="Undo"
//               onClick={() => editor.chain().focus().undo().run()}
//             >
//               <Undo2 size={17} />
//             </ToolButton>

//             <ToolButton
//               editor={editor}
//               label="Redo"
//               onClick={() => editor.chain().focus().redo().run()}
//             >
//               <Redo2 size={17} />
//             </ToolButton>
//           </div>
//         </div>

//         {/* Quick color palette */}
//         <div className="flex items-center gap-2 overflow-x-auto border-t border-[var(--border)] px-3 py-2">
//           <span className="shrink-0 text-[11px] text-[var(--muted-foreground)]">
//             Text
//           </span>

//           {textColors.map((color) => (
//             <button
//               key={color}
//               type="button"
//               title={`Text color ${color}`}
//               onClick={() => editor.chain().focus().setColor(color).run()}
//               className="h-5 w-5 shrink-0 rounded-full border border-black/10"
//               style={{ backgroundColor: color }}
//             />
//           ))}

//           <button
//             type="button"
//             onClick={() => editor.chain().focus().unsetColor().run()}
//             className="ml-1 shrink-0 text-[11px] text-[var(--muted-foreground)] underline"
//           >
//             Reset
//           </button>

//           <span className="mx-1 h-5 w-px shrink-0 bg-[var(--border)]" />

//           <span className="shrink-0 text-[11px] text-[var(--muted-foreground)]">
//             Highlight
//           </span>

//           {highlightColors.map((color) => (
//             <button
//               key={color}
//               type="button"
//               title={`Highlight ${color}`}
//               onClick={() =>
//                 editor.chain().focus().toggleHighlight({ color }).run()
//               }
//               className="h-5 w-5 shrink-0 rounded-full border border-black/10"
//               style={{ backgroundColor: color }}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Editor content */}
//       <EditorContent editor={editor} />

//       <style jsx global>{`
//         .tiptap-book-editor {
//           color: var(--foreground);
//           overflow-wrap: anywhere;
//         }

//         .tiptap-book-editor p {
//           margin: 0 0 1em;
//         }

//         .tiptap-book-editor h1 {
//           font-size: 2rem;
//           font-weight: 700;
//           line-height: 1.25;
//           margin: 1.2em 0 0.6em;
//         }

//         .tiptap-book-editor h2 {
//           font-size: 1.6rem;
//           font-weight: 650;
//           line-height: 1.3;
//           margin: 1.1em 0 0.5em;
//         }

//         .tiptap-book-editor h3 {
//           font-size: 1.25rem;
//           font-weight: 600;
//           margin: 1em 0 0.5em;
//         }

//         .tiptap-book-editor ul,
//         .tiptap-book-editor ol {
//           padding-left: 1.6em;
//           margin: 1em 0;
//         }

//         .tiptap-book-editor ul {
//           list-style: disc;
//         }

//         .tiptap-book-editor ol {
//           list-style: decimal;
//         }

//         .tiptap-book-editor blockquote {
//           border-left: 3px solid #2f644f;
//           padding-left: 1em;
//           margin: 1.2em 0;
//           color: var(--muted-foreground);
//         }

//         .tiptap-book-editor a {
//           color: #2f644f;
//           text-decoration: underline;
//         }

//         .tiptap-book-editor hr {
//           border: 0;
//           border-top: 1px solid var(--border);
//           margin: 2em 0;
//         }

//         .tiptap-book-editor p.is-editor-empty:first-child::before {
//           color: var(--muted-foreground);
//           content: attr(data-placeholder);
//           float: left;
//           height: 0;
//           pointer-events: none;
//         }
//       `}</style>
//     </div>
//   );
// }






// "use client";

// import { useEffect, useRef, useState, type ReactNode, type PointerEvent as ReactPointerEvent } from "react";
// import { useEditor, EditorContent, NodeViewWrapper, ReactNodeViewRenderer, type Editor, type NodeViewProps } from "@tiptap/react";
// import { Node } from "@tiptap/core";
// import Paragraph from "@tiptap/extension-paragraph";
// import StarterKit from "@tiptap/starter-kit";
// import { TextStyleKit } from "@tiptap/extension-text-style";
// import Highlight from "@tiptap/extension-highlight";
// import TextAlign from "@tiptap/extension-text-align";
// import Image from "@tiptap/extension-image";

// import {
//   Bold,
//   Italic,
//   Underline as UnderlineIcon,
//   Strikethrough,
//   AlignLeft,
//   AlignCenter,
//   AlignRight,
//   AlignJustify,
//   List,
//   ListOrdered,
//   Heading1,
//   Heading2,
//   Quote,
//   Undo2,
//   Redo2,
//   Link as LinkIcon,
//   Highlighter,
//   Type,
//   Minus,
//   Image as ImageIcon,
//   Upload,
//   FilePlus2,
//   Maximize2,
//   Minimize2,
//   RotateCcw,
//   RotateCw,
  
// } from "lucide-react";

// // type Props = {
// //   content: string;
// //   onChange: (html: string) => void;
// // };
// type Props = {
//   content: string;
//   onChange: (content: string) => void;
//   onFocus?: () => void;
// };

// const fontFamilies = [
//   { label: "Default", value: "" },
//   { label: "Georgia", value: "Georgia, serif" },
//   { label: "Arial", value: "Arial, sans-serif" },
//   { label: "Times New Roman", value: "'Times New Roman', serif" },
//   { label: "Verdana", value: "Verdana, sans-serif" },
//   { label: "Courier New", value: "'Courier New', monospace" },
// ];

// const textColors = [
//   "#111827",
//   "#2f644f",
//   "#2563eb",
//   "#7c3aed",
//   "#dc2626",
//   "#ea580c",
//   "#ca8a04",
//   "#64748b",
// ];

// const highlightColors = [
//   "#fef08a",
//   "#bbf7d0",
//   "#bfdbfe",
//   "#fbcfe8",
//   "#fed7aa",
// ];

// function ToolButton({
//   editor,
//   active,
//   label,
//   onClick,
//   children,
// }: {
//   editor: Editor;
//   active?: boolean;
//   label: string;
//   onClick: () => void;
//   children: ReactNode;
// }) {
//   return (
//     <button
//       type="button"
//       title={label}
//       aria-label={label}
//       onClick={onClick}
//       disabled={!editor.isEditable}
//       className={`flex h-9 min-w-9 items-center justify-center rounded-lg transition
//         ${
//           active
//             ? "bg-[#2f644f]/15 text-[#2f644f] dark:text-[#8bbca7]"
//             : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
//         }`}
//     >
//       {children}
//     </button>
//   );
// }



// // Word-style image node: drag it around the writing page, set exact dimensions,
// // and optionally add a border. Images have no border by default.
// function ChapterImageView({ node, updateAttributes, selected, editor, getPos }: NodeViewProps) {
//   const attrs = node.attrs as Record<string, any>;
//   const [dragging, setDragging] = useState(false);
//   const [hovered, setHovered] = useState(false);
//   const dragStart = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
//   const resizeStart = useRef<{ x: number; y: number; width: number; height: number } | null>(null);
//   const imageRef = useRef<HTMLImageElement>(null);

//   const width = String(attrs.width || "320px");
//   const height = String(attrs.height || "auto");
//   const rotation = Number(attrs.rotation || 0);
//   const left = Number(attrs.offsetX || 0);
//   const top = Number(attrs.offsetY || 0);
//   const borderWidth = Number(attrs.borderWidth || 0);
//   const borderColor = String(attrs.borderColor || "#111827");
//   const borderStyle = String(attrs.borderStyle || "solid");
//   const imageAlign = String(attrs.imageAlign || "center");
//   const showPanel = hovered || selected || dragging;
//   const pxWidth = width.endsWith("%") ? width : `${parseInt(width, 10) || 320}px`;
//   const pxHeight = height === "auto" ? "auto" : `${parseInt(height, 10) || 240}px`;

// //   function startDrag(event: ReactPointerEvent<HTMLImageElement>) {
// //     if (event.button !== 0) return;
// //     event.preventDefault();
// //     event.currentTarget.setPointerCapture(event.pointerId);
// //     dragStart.current = {
// //       x: event.clientX,
// //       y: event.clientY,
// //       left,
// //       top,
// //     };
// //     setDragging(true);
// //   }
// function startDrag(event: ReactPointerEvent<HTMLImageElement>) {
//   if (event.button !== 0) return;

//   const pos = typeof getPos === "function" ? getPos() : undefined;

//   // Select image when clicking directly on it
//   if (typeof pos === "number") {
//     editor.chain().focus().setNodeSelection(pos).run();
//   }

//   event.preventDefault();

//   event.currentTarget.setPointerCapture(event.pointerId);

//   dragStart.current = {
//     x: event.clientX,
//     y: event.clientY,
//     left,
//     top,
//   };

//   setDragging(true);
// }

//   function moveDrag(event: ReactPointerEvent<HTMLImageElement>) {
//     if (!dragStart.current || !dragging) return;
//     const dx = event.clientX - dragStart.current.x;
//     const dy = event.clientY - dragStart.current.y;
//     updateAttributes({
//       offsetX: Math.round(dragStart.current.left + dx),
//       offsetY: Math.round(dragStart.current.top + dy),
//     });
//   }

//   function endDrag() {
//     dragStart.current = null;
//     setDragging(false);
//   }

//   function startResize(event: ReactPointerEvent<HTMLButtonElement>) {
//     event.preventDefault();
//     event.stopPropagation();
//     const rect = imageRef.current?.getBoundingClientRect();
//     if (!rect) return;
//     resizeStart.current = { x: event.clientX, y: event.clientY, width: rect.width, height: rect.height };
//     event.currentTarget.setPointerCapture(event.pointerId);
//   }

//   function moveResize(event: ReactPointerEvent<HTMLButtonElement>) {
//     if (!resizeStart.current) return;
//     const widthNext = Math.max(40, Math.round(resizeStart.current.width + event.clientX - resizeStart.current.x));
//     const heightNext = Math.max(40, Math.round(resizeStart.current.height + event.clientY - resizeStart.current.y));
//     updateAttributes({ width: `${widthNext}px`, height: `${heightNext}px` });
//   }

//   function endResize() {
//     resizeStart.current = null;
//   }

  

//   return (
//     <NodeViewWrapper
//       className={`chapter-image-node ${selected ? "is-selected" : ""} ${dragging ? "is-dragging" : ""}`}
//       contentEditable={false}
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       style={{
//         position: "relative",
//         display: "block",
//         width: pxWidth,
//         maxWidth: "100%",
//         left: `${left}px`,
//         top: `${top}px`,
//         margin: imageAlign === "left" ? "1.25rem auto 1.25rem 0" : imageAlign === "right" ? "1.25rem 0 1.25rem auto" : "1.25rem auto",
//         zIndex: selected || hovered ? 5 : 1,
//       }}
//     >
//       {showPanel && (
//         <div className="chapter-image-node__panel">
        
//           <span className="chapter-image-node__size">
//             {parseInt(width, 10) || "auto"} × {height === "auto" ? "auto" : parseInt(height, 10)} px
//           </span>
//           <label title="Image width">
//             Width
//             <input
//               type="number"
//               min="20"
//               value={parseInt(width, 10) || 320}
//               onChange={(e) => updateAttributes({ width: `${Math.max(20, Number(e.target.value) || 20)}px` })}
//             />
//           </label>
//           <label title="Image height">
//             Height
//             <input
//               type="number"
//               min="20"
//               value={height === "auto" ? "" : parseInt(height, 10)}
//               placeholder="Auto"
//               onChange={(e) => updateAttributes({ height: e.target.value ? `${Math.max(20, Number(e.target.value) || 20)}px` : "auto" })}
//             />
//           </label>
//           <label title="Border width">
//             Border
//             <input
//               type="number"
//               min="0"
//               max="20"
//               value={borderWidth}
//               onChange={(e) => updateAttributes({ borderWidth: Math.min(20, Math.max(0, Number(e.target.value) || 0)) })}
//             />
//           </label>
//           <input
//             type="color"
//             aria-label="Image border color"
//             title="Image border color"
//             value={borderColor}
//             onChange={(e) => updateAttributes({ borderColor: e.target.value })}
//           />
//           <select
//             aria-label="Image border style"
//             title="Image border style"
//             value={borderStyle}
//             onChange={(e) => updateAttributes({ borderStyle: e.target.value })}
//           >
//             <option value="solid">Solid</option>
//             <option value="dashed">Dashed</option>
//             <option value="dotted">Dotted</option>
//             <option value="double">Double</option>
//           </select>
        
//           <select
//             aria-label="Image arrangement"
//             title="Arrange image on the page"
//             value={imageAlign}
//             onChange={(e) => updateAttributes({ imageAlign: e.target.value })}
//           >
//             <option value="left">Align left</option>
//             <option value="center">Center</option>
//             <option value="right">Align right</option>
//           </select>
//           <button type="button" title="Rotate image left" onClick={() => updateAttributes({ rotation: (rotation - 90 + 360) % 360 })}>↶ 90°</button>
//           {/* <button type="button" title="Rotate image right" onClick={() => updateAttributes({ rotation: (rotation + 90) % 360 })}>↷ 90°</button> */}
//           <button
//             type="button"
//             title="Delete this image"
//             aria-label="Delete this image"
//             onClick={() => {
//               const pos = typeof getPos === "function" ? getPos() : undefined;
//               if (typeof pos === "number") {
//                 editor.commands.deleteRange({ from: pos, to: pos + node.nodeSize });
//               }
//             }}
//             style={{ color: "#dc2626", fontWeight: 600 }}
//           >
//             Delete image
//           </button>

//         </div>
//       )}
//       <img
//         ref={imageRef}
//         src={String(attrs.src || "")}
//         alt={String(attrs.alt || "Chapter image")}
//         draggable={false}
//         onPointerDown={startDrag}
//         onPointerMove={moveDrag}
//         onPointerUp={endDrag}
//         onPointerCancel={endDrag}
//         style={{
//           display: "block",
//           width: "100%",
//           height: pxHeight,
//           maxWidth: "100%",
//           objectFit: "contain",
//           transform: `rotate(${rotation}deg)`,
//           border: borderWidth > 0 ? `${borderWidth}px ${borderStyle} ${borderColor}` : "none",
//           borderRadius: 0,
//           cursor: dragging ? "grabbing" : "grab",
//           userSelect: "none",
//           touchAction: "none",
//         }}
//       />
//       {showPanel && (
//         <button
//           type="button"
//           className="chapter-image-node__resize-handle"
//           title="Drag to resize image"
//           aria-label="Resize image"
//           onPointerDown={startResize}
//           onPointerMove={moveResize}
//           onPointerUp={endResize}
//           onPointerCancel={endResize}
//         />
//       )}
//     </NodeViewWrapper>
//   );
// }


// export default function RichTextEditor({ content, onChange, onFocus }: Props) {
//   const imageInputRef = useRef<HTMLInputElement>(null);

//   const editor = useEditor({
//     extensions: [
//       StarterKit,
//       Paragraph.extend({
//         addAttributes() {
//           return {
//             ...this.parent?.(),
//             paragraphSpacing: {
//               default: "1em",
//               parseHTML: (element) => element.style.marginBottom || "1em",
//               renderHTML: (attributes) => ({ style: `margin-bottom: ${attributes.paragraphSpacing || "1em"}` }),
//             },
//           };
//         },
//       }),
//       Image.extend({
//         addAttributes() {
//           return {
//             ...this.parent?.(),
//             width: {
//               default: "320px",
//               parseHTML: (element) => element.style.width || element.getAttribute("width") || "320px",
//             },
//             height: {
//               default: "auto",
//               parseHTML: (element) => element.style.height || element.getAttribute("height") || "auto",
//             },
//             rotation: {
//               default: 0,
//               parseHTML: (element) => Number(element.getAttribute("data-rotation") || 0),
//               renderHTML: (attributes) => ({ "data-rotation": String(attributes.rotation || 0) }),
//             },
//             offsetX: { default: 0, parseHTML: (element) => Number(element.getAttribute("data-offset-x") || 0), renderHTML: (attributes) => ({ "data-offset-x": String(attributes.offsetX || 0) }) },
//             offsetY: { default: 0, parseHTML: (element) => Number(element.getAttribute("data-offset-y") || 0), renderHTML: (attributes) => ({ "data-offset-y": String(attributes.offsetY || 0) }) },
//             borderWidth: { default: 0, parseHTML: (element) => Number(element.getAttribute("data-border-width") || 0), renderHTML: (attributes) => ({ "data-border-width": String(attributes.borderWidth || 0) }) },
//             borderColor: { default: "#111827", parseHTML: (element) => element.getAttribute("data-border-color") || "#111827", renderHTML: (attributes) => ({ "data-border-color": attributes.borderColor || "#111827" }) },
//             borderStyle: { default: "solid", parseHTML: (element) => element.getAttribute("data-border-style") || "solid", renderHTML: (attributes) => ({ "data-border-style": attributes.borderStyle || "solid" }) },
//             imageAlign: { default: "center", parseHTML: (element) => element.getAttribute("data-image-align") || "center", renderHTML: (attributes) => ({ "data-image-align": attributes.imageAlign || "center" }) },
//           };
//         },
//         addNodeView() {
//           return ReactNodeViewRenderer(ChapterImageView);
//         },
//         renderHTML({ HTMLAttributes }) {
//           const width = String(HTMLAttributes.width || "320px");
//           const height = String(HTMLAttributes.height || "auto");
//           const rotation = Number(HTMLAttributes["data-rotation"] || 0);
//           const x = Number(HTMLAttributes["data-offset-x"] || 0);
//           const y = Number(HTMLAttributes["data-offset-y"] || 0);
//           const borderWidth = Number(HTMLAttributes["data-border-width"] || 0);
//           const borderColor = String(HTMLAttributes["data-border-color"] || "#111827");
//           const borderStyle = String(HTMLAttributes["data-border-style"] || "solid");
//           const imageAlign = String(HTMLAttributes["data-image-align"] || "center");
//           const margin = imageAlign === "left" ? "1.25rem auto 1.25rem 0" : imageAlign === "right" ? "1.25rem 0 1.25rem auto" : "1.25rem auto";
//           return ["img", {
//             ...HTMLAttributes,
//             style: `width:${width};height:${height};max-width:100%;object-fit:contain;position:relative;left:${x}px;top:${y}px;transform:rotate(${rotation}deg);margin:${margin};border:${borderWidth > 0 ? `${borderWidth}px ${borderStyle} ${borderColor}` : "none"};border-radius:0;`,
//           }];
//         },
//       }).configure({
//         inline: false,
//         allowBase64: true,
//       }),
//       TextStyleKit,
//       Highlight.configure({
//         multicolor: true,
//       }),
//       TextAlign.configure({
//         types: ["heading", "paragraph"],
//       }),
//     ],
//     content: content || "<p></p>",
//     immediatelyRender: false,
//     editorProps: {
//       attributes: {
//         class:
//           "tiptap-book-editor min-h-[420px] px-5 py-6 text-base leading-8 outline-none sm:px-10 sm:py-8",
//       },
//     },
//     onUpdate({ editor }) {
//       onChange(editor.getHTML());
//     },
//   });

//   // Update editor content when the loaded chapter changes.
//   useEffect(() => {
//     if (!editor) return;

//     const currentContent = editor.getHTML();
//     const nextContent = content || "<p></p>";

//     if (currentContent !== nextContent) {
//       editor.commands.setContent(nextContent, {
//         emitUpdate: false,
//       });
//     }
//   }, [editor, content]);

//   if (!editor) {
//     return (
//       <div className="min-h-[420px] animate-pulse rounded-xl bg-[var(--muted)]" />
//     );
//   }

//   // Stable non-null reference for callbacks and JSX below.
//   const activeEditor = editor;

//   function insertImageFromUrl() {
//     const url = window.prompt("Enter image URL", "https://");

//     if (!url || !url.trim()) return;

//     activeEditor
//       .chain()
//       .focus()
//       .setImage({ src: url.trim(), alt: "Chapter image" })
//       .run();
//   }

//   function handleImageUpload(file?: File) {
//     if (!file || !file.type.startsWith("image/")) return;

//     // Base64 keeps this self-contained, but for production use upload the file
//     // to Firebase Storage / your storage API and insert the returned image URL.
//     const reader = new FileReader();

//     reader.onload = () => {
//       const src = reader.result;

//       if (typeof src === "string") {
//         activeEditor
//           .chain()
//           .focus()
//           .setImage({ src, alt: file.name || "Chapter image" })
//           .run();
//       }
//     };

//     reader.readAsDataURL(file);
//   }

//   function setSelectedImageDimensions() {
//     if (!activeEditor.isActive("image")) {
//       window.alert("Select an image in the chapter first.");
//       return;
//     }
//     const attrs = activeEditor.getAttributes("image");
//     const currentWidth = parseInt(String(attrs.width || "600"), 10) || 600;
//     const currentHeight = attrs.height && attrs.height !== "auto"
//       ? parseInt(String(attrs.height), 10) || 0
//       : 0;
//     const width = window.prompt("Image width (px)", String(currentWidth));
//     if (width === null || !width.trim() || !Number.isFinite(Number(width)) || Number(width) < 20) return;
//     const height = window.prompt("Image height in px (0 = automatic)", String(currentHeight));
//     if (height === null || !Number.isFinite(Number(height)) || Number(height) < 0 || (Number(height) > 0 && Number(height) < 20)) return;
//     activeEditor.chain().focus().updateAttributes("image", {
//       width: `${Math.round(Number(width))}px`,
//       height: Number(height) === 0 ? "auto" : `${Math.round(Number(height))}px`,
//     }).run();
//   }

//   function rotateSelectedImage(degrees: number) {
//     if (!activeEditor.isActive("image")) {
//       window.alert("Select an image in the chapter first.");
//       return;
//     }
//     const current = Number(activeEditor.getAttributes("image").rotation || 0);
//     const next = ((current + degrees) % 360 + 360) % 360;
//     activeEditor.chain().focus().updateAttributes("image", { rotation: next }).run();
//   }

//   function addLink() {
//   if (!activeEditor) return;

//   const previousUrl = activeEditor.getAttributes("link").href;
//   const url = window.prompt("Enter link URL", previousUrl || "https://");

//   if (url === null) return;

//   if (!url.trim()) {
//     activeEditor.chain().focus().unsetLink().run();
//     return;
//   }

//   activeEditor
//     .chain()
//     .focus()
//     .extendMarkRange("link")
//     .setLink({ href: url.trim() })
//     .run();
// }

// function setFontFamily(value: string) {
//   if (!activeEditor) return;

//   if (!value) {
//     activeEditor.chain().focus().unsetFontFamily().run();
//     return;
//   }

//   activeEditor.chain().focus().setFontFamily(value).run();
// }

// function setFontSize(value: string) {
//   if (!activeEditor) return;

//   if (!value) {
//     activeEditor.chain().focus().unsetFontSize().run();
//     return;
//   }

//   activeEditor.chain().focus().setFontSize(`${value}px`).run();
// }


//   return (
//     // <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
//     <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
 
//       {/* Main toolbar */}
//       {/* <div className="sticky  top-0 z-10 border-b border-[var(--border)] bg-[var(--card)]"> */}
//       <div className="relative z-20 shrink-0 border-b border-[var(--border)] bg-[var(--card)]">
//         <div className="flex flex-wrap items-center gap-1 p-2">
//           {/* Font family and size */}
//           <div className="flex items-center gap-1">
//             <select
//               aria-label="Font family"
//               defaultValue=""
//               onChange={(e) => setFontFamily(e.target.value)}
//               className="h-9 max-w-[115px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 text-xs text-[var(--foreground)] sm:max-w-[150px]"
//             >
//               {fontFamilies.map((font) => (
//                 <option key={font.label} value={font.value}>
//                   {font.label}
//                 </option>
//               ))}
//             </select>

//             <select
//               aria-label="Font size"
//               defaultValue="16"
//               onChange={(e) => setFontSize(e.target.value)}
//               className="h-9 w-[65px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 text-xs text-[var(--foreground)]"
//             >
//               {[
//                 "12",
//                 "14",
//                 "16",
//                 "18",
//                 "20",
//                 "24",
//                 "28",
//                 "32",
//                 "36",
//                 "48",
//               ].map((size) => (
//                 <option key={size} value={size}>
//                   {size}px
//                 </option>
//               ))}
//             </select>

//             <select
//               aria-label="Paragraph spacing"
//               title="Space after paragraph"
//               defaultValue="1em"
//               onChange={(e) => activeEditor.chain().focus().updateAttributes("paragraph", { paragraphSpacing: e.target.value }).run()}
//               className="h-9 max-w-[125px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 text-xs text-[var(--foreground)]"
//             >
//               <option value="0.5em">Paragraph: tight</option>
//               <option value="1em">Paragraph: normal</option>
//               <option value="1.5em">Paragraph: spacious</option>
//               <option value="2em">Paragraph: extra</option>
//             </select>
//           </div>

//           <div className="mx-1 hidden h-6 w-px bg-[var(--border)] sm:block" />

//           <ToolButton
//             editor={activeEditor}
//             label="Bold"
//             active={activeEditor.isActive("bold")}
//             onClick={() => activeEditor.chain().focus().toggleBold().run()}
//           >
//             <Bold size={17} />
//           </ToolButton>

//           <ToolButton
//             editor={activeEditor}
//             label="Italic"
//             active={activeEditor.isActive("italic")}
//             onClick={() => activeEditor.chain().focus().toggleItalic().run()}
//           >
//             <Italic size={17} />
//           </ToolButton>

//           <ToolButton
//             editor={activeEditor}
//             label="Underline"
//             active={activeEditor.isActive("underline")}
//             onClick={() => activeEditor.chain().focus().toggleUnderline().run()}
//           >
//             <UnderlineIcon size={17} />
//           </ToolButton>

//           <ToolButton
//             editor={activeEditor}
//             label="Strikethrough"
//             active={activeEditor.isActive("strike")}
//             onClick={() => activeEditor.chain().focus().toggleStrike().run()}
//           >
//             <Strikethrough size={17} />
//           </ToolButton>

//           <div className="mx-1 hidden h-6 w-px bg-[var(--border)] sm:block" />

//           {/* Text color picker */}
//           <div className="relative flex h-9 min-w-9 items-center justify-center rounded-lg hover:bg-[var(--muted)]">
//             <input
//               type="color"
//               title="Text color"
//               aria-label="Text color"
//               defaultValue="#2f644f"
//               onChange={(e) =>
//                 activeEditor.chain().focus().setColor(e.target.value).run()
//               }
//               className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
//             />
//             <Type size={17} className="text-[var(--foreground)]" />
//             <span className="absolute bottom-1 h-1 w-4 rounded-full bg-[#2f644f]" />
//           </div>

//           {/* Highlight picker */}
//           <div className="relative flex h-9 min-w-9 items-center justify-center rounded-lg hover:bg-[var(--muted)]">
//             <input
//               type="color"
//               title="Highlight color"
//               aria-label="Highlight color"
//               defaultValue="#fef08a"
//               onChange={(e) =>
//                 activeEditor
//                   .chain()
//                   .focus()
//                   .toggleHighlight({ color: e.target.value })
//                   .run()
//               }
//               className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
//             />
//             <Highlighter size={17} className="text-[var(--foreground)]" />
//           </div>

//           <div className="mx-1 hidden h-6 w-px bg-[var(--border)] sm:block" />

//           <ToolButton
//             editor={activeEditor}
//             label="Heading 1"
//             active={activeEditor.isActive("heading", { level: 1 })}
//             onClick={() =>
//               activeEditor.chain().focus().toggleHeading({ level: 1 }).run()
//             }
//           >
//             <Heading1 size={18} />
//           </ToolButton>

//           <ToolButton
//             editor={activeEditor}
//             label="Heading 2"
//             active={activeEditor.isActive("heading", { level: 2 })}
//             onClick={() =>
//               activeEditor.chain().focus().toggleHeading({ level: 2 }).run()
//             }
//           >
//             <Heading2 size={18} />
//           </ToolButton>

//           <ToolButton
//             editor={activeEditor}
//             label="Bullet list"
//             active={activeEditor.isActive("bulletList")}
//             onClick={() => activeEditor.chain().focus().toggleBulletList().run()}
//           >
//             <List size={18} />
//           </ToolButton>

//           <ToolButton
//             editor={activeEditor}
//             label="Numbered list"
//             active={activeEditor.isActive("orderedList")}
//             onClick={() => activeEditor.chain().focus().toggleOrderedList().run()}
//           >
//             <ListOrdered size={18} />
//           </ToolButton>

//           <ToolButton
//             editor={activeEditor}
//             label="Blockquote"
//             active={activeEditor.isActive("blockquote")}
//             onClick={() => activeEditor.chain().focus().toggleBlockquote().run()}
//           >
//             <Quote size={17} />
//           </ToolButton>

//           <ToolButton
//             editor={activeEditor}
//             label="Insert link"
//             active={activeEditor.isActive("link")}
//             onClick={addLink}
//           >
//             <LinkIcon size={17} />
//           </ToolButton>

//           <ToolButton
//             editor={activeEditor}
//             label="Insert image from URL"
//             onClick={insertImageFromUrl}
//           >
//             <ImageIcon size={17} />
//           </ToolButton>

//           <ToolButton
//             editor={activeEditor}
//             label="Upload image"
//             onClick={() => imageInputRef.current?.click()}
//           >
//             <Upload size={17} />
//           </ToolButton>

//           <input
//             ref={imageInputRef}
//             type="file"
//             accept="image/*"
//             className="hidden"
//             onChange={(e) => {
//               handleImageUpload(e.target.files?.[0]);
//               e.currentTarget.value = "";
//             }}
//           />

//           {/* <div className={`flex items-center gap-1 rounded-lg border border-[var(--border)] px-2 ${activeEditor.isActive("image") ? "hidden" : ""}`}>
//             <label className="text-xs text-[var(--muted-foreground)]" htmlFor="chapter-image-width">Image width</label>
//             <input
//               id="chapter-image-width"
//               type="range"
//               min="20"
//               max="100"
//               step="5"
//               defaultValue="100"
//               disabled={!activeEditor.isActive("image")}
//               title="Select an image first, then adjust its width"
//               onChange={(event) => activeEditor.chain().focus().updateAttributes("image", { width: `${event.target.value}%`, height: null }).run()}
//               className="w-20"
//             />
//             <ToolButton
//               editor={activeEditor}
//               label="Maximize selected image"
//               onClick={() => activeEditor.chain().focus().updateAttributes("image", { width: "100%", height: null }).run()}
//             >
//               <Maximize2 size={15} />
//             </ToolButton>
//             <ToolButton
//               editor={activeEditor}
//               label="Minimize selected image"
//               onClick={() => activeEditor.chain().focus().updateAttributes("image", { width: "30%", height: null }).run()}
//             >
//               <Minimize2 size={15} />
//             </ToolButton>
//           </div> */}

//           {/* <div className={`flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border)] px-2 py-1 ${activeEditor.isActive("image") ? "hidden" : ""}`}>
//             <span className="text-xs text-[var(--muted-foreground)]">Size (px)</span>
//             <input
//               type="number"
//               min="20"
//               placeholder="W"
//               aria-label="Image width in pixels"
//               title="Set selected image width in pixels"
//               disabled={!activeEditor.isActive("image")}
//               onChange={(event) => {
//                 const value = Number(event.target.value);
//                 if (value >= 20 && Number.isFinite(value)) activeEditor.chain().focus().updateAttributes("image", { width: `${Math.round(value)}px` }).run();
//               }}
//               className="h-7 w-16 rounded-md border border-[var(--border)] bg-[var(--background)] px-2 text-xs disabled:opacity-40"
//             />
//             <span className="text-xs text-[var(--muted-foreground)]">×</span>
//             <input
//               type="number"
//               min="20"
//               placeholder="H"
//               aria-label="Image height in pixels"
//               title="Set selected image height in pixels"
//               disabled={!activeEditor.isActive("image")}
//               onChange={(event) => {
//                 const value = Number(event.target.value);
//                 if (value >= 20 && Number.isFinite(value)) activeEditor.chain().focus().updateAttributes("image", { height: `${Math.round(value)}px` }).run();
//               }}
//               className="h-7 w-16 rounded-md border border-[var(--border)] bg-[var(--background)] px-2 text-xs disabled:opacity-40"
//             />
//             <input
//               type="number"
//               placeholder="°"
//               aria-label="Image rotation angle in degrees"
//               title="Set selected image rotation angle"
//               disabled={!activeEditor.isActive("image")}
//               onChange={(event) => {
//                 const value = Number(event.target.value);
//                 if (Number.isFinite(value)) activeEditor.chain().focus().updateAttributes("image", { rotation: ((value % 360) + 360) % 360 }).run();
//               }}
//               className="h-7 w-14 rounded-md border border-[var(--border)] bg-[var(--background)] px-2 text-xs disabled:opacity-40"
//             />
//             <button
//               type="button"
//               title="Set image width and height with dialog"
//               onClick={setSelectedImageDimensions}
//               disabled={!activeEditor.isActive("image")}
//               className="h-7 rounded-md border border-[var(--border)] px-2 text-xs disabled:opacity-40"
//             >
//               W×H
//             </button>
//             <ToolButton editor={activeEditor} label="Rotate image left 90 degrees" onClick={() => rotateSelectedImage(-90)}>
//               <RotateCcw size={16} />
//             </ToolButton>
//             <ToolButton editor={activeEditor} label="Rotate image right 90 degrees" onClick={() => rotateSelectedImage(90)}>
//               <RotateCw size={16} />
//             </ToolButton>
//             <button
//               type="button"
//               title="Set custom rotation angle"
//               disabled={!activeEditor.isActive("image")}
//               onClick={() => {
//                 if (!activeEditor.isActive("image")) return;
//                 const current = Number(activeEditor.getAttributes("image").rotation || 0);
//                 const angle = window.prompt("Rotation angle in degrees", String(current));
//                 if (angle === null || !Number.isFinite(Number(angle))) return;
//                 activeEditor.chain().focus().updateAttributes("image", { rotation: ((Number(angle) % 360) + 360) % 360 }).run();
//               }}
//               className="h-7 rounded-md border border-[var(--border)] px-2 text-xs disabled:opacity-40"
//             >
//               Angle°
//             </button>
//           </div> */}

//           <div className={activeEditor.isActive("image") ? "hidden" : ""}>

//           </div>

//           <ToolButton
//             editor={activeEditor}
//             label="Insert page break"
//             onClick={() => activeEditor.chain().focus().setHorizontalRule().run()}
//           >
//             <FilePlus2 size={17} />
//           </ToolButton>

//           <ToolButton
//             editor={activeEditor}
//             label="Horizontal line"
//             onClick={() => activeEditor.chain().focus().setHorizontalRule().run()}
//           >
//             <Minus size={17} />
//           </ToolButton>
//         </div>

//         {/* Alignment and history toolbar */}
//         <div className="flex items-center justify-between border-t border-[var(--border)] px-2 py-1">
//           <div className="flex items-center gap-1">
//             {[
//               { label: "Align left", value: "left", Icon: AlignLeft },
//               { label: "Align center", value: "center", Icon: AlignCenter },
//               { label: "Align right", value: "right", Icon: AlignRight },
//               { label: "Justify", value: "justify", Icon: AlignJustify },
//             ].map(({ label, value, Icon }) => (
//               <ToolButton
//                 key={value}
//                 editor={activeEditor}
//                 label={label}
//                 active={activeEditor.isActive("paragraph", {
//                   textAlign: value,
//                 })}
//                 onClick={() =>
//                   activeEditor.chain().focus().setTextAlign(value).run()
//                 }
//               >
//                 <Icon size={17} />
//               </ToolButton>
//             ))}
//           </div>

//           <div className="flex items-center gap-1">
//             <ToolButton
//               editor={activeEditor}
//               label="Undo"
//               onClick={() => activeEditor.chain().focus().undo().run()}
//             >
//               <Undo2 size={17} />
//             </ToolButton>

//             <ToolButton
//               editor={activeEditor}
//               label="Redo"
//               onClick={() => activeEditor.chain().focus().redo().run()}
//             >
//               <Redo2 size={17} />
//             </ToolButton>
//           </div>
//         </div>

//         {/* Quick color palette */}
//         <div className="flex items-center gap-2 overflow-x-auto border-t border-[var(--border)] px-3 py-2">
//           <span className="shrink-0 text-[11px] text-[var(--muted-foreground)]">
//             Text
//           </span>

//           {textColors.map((color) => (
//             <button
//               key={color}
//               type="button"
//               title={`Text color ${color}`}
//               onClick={() => activeEditor.chain().focus().setColor(color).run()}
//               className="h-5 w-5 shrink-0 rounded-full border border-black/10"
//               style={{ backgroundColor: color }}
//             />
//           ))}

//           <button
//             type="button"
//             onClick={() => activeEditor.chain().focus().unsetColor().run()}
//             className="ml-1 shrink-0 text-[11px] text-[var(--muted-foreground)] underline"
//           >
//             Reset
//           </button>

//           <span className="mx-1 h-5 w-px shrink-0 bg-[var(--border)]" />

//           <span className="shrink-0 text-[11px] text-[var(--muted-foreground)]">
//             Highlight
//           </span>

//           {highlightColors.map((color) => (
//             <button
//               key={color}
//               type="button"
//               title={`Highlight ${color}`}
//               onClick={() =>
//                 activeEditor.chain().focus().toggleHighlight({ color }).run()
//               }
//               className="h-5 w-5 shrink-0 rounded-full border border-black/10"
//               style={{ backgroundColor: color }}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Book page writing area */}
//       {/* Book page writing area — only this area scrolls */}

//       {/* <div className="bg-[var(--muted)]/40 p-3 sm:p-6">
//         <div className="mx-auto min-h-[900px] max-w-[800px] rounded-md border border-[var(--border)] bg-[var(--card)] shadow-sm">
//           <EditorContent editor={activeEditor} />
//         </div>
//       </div> */}

//       {/* Writing area — only this area scrolls */}
// <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[var(--muted)]/40 p-3 sm:p-6">
//   <div className="mx-auto min-h-[900px] max-w-[800px] rounded-md border border-[var(--border)] bg-[var(--card)] px-8 py-10 shadow-sm sm:px-12">
//     <EditorContent
//       editor={activeEditor}
//       onFocus={() => onFocus?.()}
//       className="book-editor-content"
//     />
//   </div>
// </div>

//       <style jsx global>{`
//         .tiptap-book-editor {
//           color: var(--foreground);
//           overflow-wrap: anywhere;
//         }

//         .tiptap-book-editor p {
//           margin: 0 0 1em;
//         }

//         .tiptap-book-editor h1 {
//           font-size: 2rem;
//           font-weight: 700;
//           line-height: 1.25;
//           margin: 1.2em 0 0.6em;
//         }

//         .tiptap-book-editor h2 {
//           font-size: 1.6rem;
//           font-weight: 650;
//           line-height: 1.3;
//           margin: 1.1em 0 0.5em;
//         }

//         .tiptap-book-editor h3 {
//           font-size: 1.25rem;
//           font-weight: 600;
//           margin: 1em 0 0.5em;
//         }

//         .tiptap-book-editor ul,
//         .tiptap-book-editor ol {
//           padding-left: 1.6em;
//           margin: 1em 0;
//         }

//         .tiptap-book-editor ul {
//           list-style: disc;
//         }

//         .tiptap-book-editor ol {
//           list-style: decimal;
//         }

//         .tiptap-book-editor blockquote {
//           border-left: 3px solid #2f644f;
//           padding-left: 1em;
//           margin: 1.2em 0;
//           color: var(--muted-foreground);
//         }

//         .tiptap-book-editor a {
//           color: #2f644f;
//           text-decoration: underline;
//         }

//         .tiptap-book-editor hr {
//           border: 0;
//           border-top: 2px dashed var(--border);
//           margin: 3em 0;
//           position: relative;
//           break-after: page;
//           page-break-after: always;
//         }

//         .tiptap-book-editor hr::after {
//           content: "PAGE BREAK";
//           display: block;
//           position: relative;
//           top: -0.8em;
//           width: fit-content;
//           margin: 0 auto;
//           padding: 0 0.75em;
//           background: var(--card);
//           color: var(--muted-foreground);
//           font-size: 10px;
//           letter-spacing: 0.12em;
//         }

//         .tiptap-book-editor .chapter-image-node {
//           box-sizing: border-box;
//           transition: box-shadow .12s ease;
//         }

//         .tiptap-book-editor .chapter-image-node:hover {
//           outline: 1px solid rgba(47,100,79,.45);
//           outline-offset: 2px;
//         }

//         .tiptap-book-editor .chapter-image-node.is-dragging {
//           opacity: 0.88;
//           cursor: grabbing;
//         }

//         .tiptap-book-editor .chapter-image-node__resize-handle {
//           position: absolute;
//           right: -6px;
//           bottom: -6px;
//           z-index: 15;
//           width: 13px;
//           height: 13px;
//           border: 2px solid white;
//           border-radius: 3px;
//           background: #2f644f;
//           box-shadow: 0 0 0 1px #2f644f;
//           cursor: nwse-resize;
//           touch-action: none;
//         }

//         .tiptap-book-editor .chapter-image-node__panel {
//           position: absolute;
//           left: calc(100% + 10px);
//           top: 0;
//           transform: none;
//           z-index: 30;
//           display: flex;
//           flex-direction: column;
//           align-items: stretch;
//           justify-content: flex-start;
//           flex-wrap: nowrap;
//           gap: 8px;
//           width: 150px;
//           max-width: min(150px, calc(100vw - 24px));
//           max-height: min(72vh, 520px);
//           box-sizing: border-box;
//           padding: 9px;
//           overflow-x: hidden;
//           overflow-y: auto;
//           white-space: normal;
//           border: 1px solid var(--border);
//           border-radius: 8px;
//           background: var(--card);
//           color: var(--foreground);
//           box-shadow: 0 4px 14px rgba(0,0,0,.12);
//           font-size: 11px;
//           line-height: 1.2;
//         }

//         // @media (max-width: 640px) {
//         //   .tiptap-book-editor .chapter-image-node__panel {
//         //     left: 0;
//         //     top: calc(100% + 8px);
//         //     width: 150px;
//         //     max-width: calc(100vw - 32px);
//         //     max-height: 55vh;
//         //   }
//         // }

// //         @media (max-width: 640px) {
// //   .tiptap-book-editor .chapter-image-node__panel {
// //     left: calc(100% + 8px);
// //     right: auto;
// //     top: 0;

// //     width: 150px;
// //     max-width: calc(100vw - 32px);
// //     max-height: 55vh;
// //   }
// // }

// @media (max-width: 640px) {
//   .tiptap-book-editor .chapter-image-node__panel--right {
//     left: calc(100% + 8px);
//     right: auto;
//     top: 0;
//   }

//   .tiptap-book-editor .chapter-image-node__panel--left {
//     right: calc(100% + 8px);
//     left: auto;
//     top: 0;
//   }
// }

//         .tiptap-book-editor .chapter-image-node__panel label {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 4px;
//           width: 100%;
//         }

//         .tiptap-book-editor .chapter-image-node__panel button,
//         .tiptap-book-editor .chapter-image-node__panel select {
//           width: 100%;
//           min-height: 28px;
//           box-sizing: border-box;
//         }

//         .tiptap-book-editor .chapter-image-node__panel .chapter-image-node__size {
//           display: block;
//           width: 100%;
//           white-space: normal;
//           font-weight: 600;
//         }

//         .tiptap-book-editor .chapter-image-node__panel input[type="color"] {
//           align-self: flex-start;
//         }

//         .tiptap-book-editor .chapter-image-node__panel input[type="number"] {
//           width: 58px;
//           height: 25px;
//           border: 1px solid var(--border);
//           border-radius: 4px;
//           background: var(--background);
//           color: var(--foreground);
//           padding: 2px 4px;
//         }

//         .tiptap-book-editor .chapter-image-node__panel input[type="color"] {
//           width: 26px;
//           height: 25px;
//           padding: 1px;
//           border: 1px solid var(--border);
//           border-radius: 4px;
//           background: var(--background);
//         }

//         .tiptap-book-editor .chapter-image-node__panel select,
//         .tiptap-book-editor .chapter-image-node__panel button {
//           height: 25px;
//           border: 1px solid var(--border);
//           border-radius: 4px;
//           background: var(--background);
//           color: var(--foreground);
//           padding: 2px 5px;
//         }

//         .tiptap-book-editor .chapter-image-node__size {
//           font-weight: 600;
//           color: var(--muted-foreground);
//         }

//         .tiptap-book-editor img {
//           max-width: 100%;
//           border-radius: 0;
//         }

//         .tiptap-book-editor .chapter-image-node img.ProseMirror-selectednode {
//           outline: none;
//         }

//         .tiptap-book-editor p.is-editor-empty:first-child::before {
//           color: var(--muted-foreground);
//           content: attr(data-placeholder);
//           float: left;
//           height: 0;
//           pointer-events: none;
//         }

//       `}</style>
//     </div>
//   );
// }




// "use client";

// import {
//   useEffect,
//   useRef,
//   useState,
//   type ReactNode,
//   type PointerEvent as ReactPointerEvent,
// } from "react";

// import {
//   useEditor,
//   EditorContent,
//   NodeViewWrapper,
//   ReactNodeViewRenderer,
//   type Editor,
//   type NodeViewProps,
// } from "@tiptap/react";

// import { Node } from "@tiptap/core";
// import Paragraph from "@tiptap/extension-paragraph";
// import StarterKit from "@tiptap/starter-kit";
// import { TextStyleKit } from "@tiptap/extension-text-style";
// import Highlight from "@tiptap/extension-highlight";
// import TextAlign from "@tiptap/extension-text-align";
// import Image from "@tiptap/extension-image";

// import {
//   Bold,
//   Italic,
//   Underline as UnderlineIcon,
//   Strikethrough,
//   AlignLeft,
//   AlignCenter,
//   AlignRight,
//   AlignJustify,
//   List,
//   ListOrdered,
//   Heading1,
//   Heading2,
//   Quote,
//   Undo2,
//   Redo2,
//   Link as LinkIcon,
//   Highlighter,
//   Type,
//   Minus,
//   Image as ImageIcon,
//   Upload,
//   FilePlus2,
//   RotateCcw,
// } from "lucide-react";

// type Props = {
//   content: string;
//   onChange: (content: string) => void;
//   onFocus?: () => void;
// };

// const fontFamilies = [
//   { label: "Default", value: "" },
//   { label: "Georgia", value: "Georgia, serif" },
//   { label: "Arial", value: "Arial, sans-serif" },
//   { label: "Times New Roman", value: "'Times New Roman', serif" },
//   { label: "Verdana", value: "Verdana, sans-serif" },
//   { label: "Courier New", value: "'Courier New', monospace" },
// ];

// const textColors = [
//   "#111827",
//   "#2f644f",
//   "#2563eb",
//   "#7c3aed",
//   "#dc2626",
//   "#ea580c",
//   "#ca8a04",
//   "#64748b",
// ];

// const highlightColors = [
//   "#fef08a",
//   "#bbf7d0",
//   "#bfdbfe",
//   "#fbcfe8",
//   "#fed7aa",
// ];

// function ToolButton({
//   editor,
//   active,
//   label,
//   onClick,
//   children,
// }: {
//   editor: Editor;
//   active?: boolean;
//   label: string;
//   onClick: () => void;
//   children: ReactNode;
// }) {
//   return (
//     <button
//       type="button"
//       title={label}
//       aria-label={label}
//       onClick={onClick}
//       disabled={!editor.isEditable}
//       className={`
//         flex h-9 min-w-9 items-center justify-center
//         rounded-lg transition-all duration-200
//         disabled:cursor-not-allowed disabled:opacity-40
//         ${
//           active
//             ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
//             : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
//         }
//       `}
//     >
//       {children}
//     </button>
//   );
// }

// function ChapterImageView({
//   node,
//   updateAttributes,
//   selected,
//   editor,
//   getPos,
// }: NodeViewProps) {
//   const attrs = node.attrs as Record<string, any>;

//   const [dragging, setDragging] = useState(false);
//   const [hovered, setHovered] = useState(false);

//   const dragStart = useRef<{
//     x: number;
//     y: number;
//     left: number;
//     top: number;
//   } | null>(null);

//   const resizeStart = useRef<{
//     x: number;
//     y: number;
//     width: number;
//     height: number;
//   } | null>(null);

//   const imageRef = useRef<HTMLImageElement>(null);

//   const width = String(attrs.width || "320px");
//   const height = String(attrs.height || "auto");
//   const [zoom, setZoom] = useState(1);
// const [showZoom, setShowZoom] = useState(false);

//   const rotation = Number(attrs.rotation || 0);
//   const left = Number(attrs.offsetX || 0);
//   const top = Number(attrs.offsetY || 0);

//   const borderWidth = Number(attrs.borderWidth || 0);
//   const borderColor = String(attrs.borderColor || "#111827");
//   const borderStyle = String(attrs.borderStyle || "solid");

//   const imageAlign = String(attrs.imageAlign || "center");

//   const showPanel = hovered || selected || dragging;

//   // const pxWidth = width.endsWith("%")
//   //   ? width
//   //   : `${parseInt(width, 10) || 320}px`;

//   // const pxHeight =
//   //   height === "auto"
//   //     ? "auto"
//   //     : `${parseInt(height, 10) || 240}px`;

//   const pxWidth = width || "320px";
// const pxHeight = height || "auto";

//   function startDrag(event: ReactPointerEvent<HTMLImageElement>) {
//     if (event.button !== 0) return;

//     const pos = typeof getPos === "function" ? getPos() : undefined;

//     if (typeof pos === "number") {
//       editor.chain().focus().setNodeSelection(pos).run();
//     }

//     event.preventDefault();
//     event.currentTarget.setPointerCapture(event.pointerId);

//     dragStart.current = {
//       x: event.clientX,
//       y: event.clientY,
//       left,
//       top,
//     };

//     setDragging(true);
//   }

//   function moveDrag(event: ReactPointerEvent<HTMLImageElement>) {
//     if (!dragStart.current || !dragging) return;

//     updateAttributes({
//       offsetX: Math.round(
//         dragStart.current.left +
//         event.clientX -
//         dragStart.current.x
//       ),
//       offsetY: Math.round(
//         dragStart.current.top +
//         event.clientY -
//         dragStart.current.y
//       ),
//     });
//   }

//   function endDrag() {
//     dragStart.current = null;
//     setDragging(false);
//   }

//   // function startResize(event: ReactPointerEvent<HTMLButtonElement>) {
//   //   event.preventDefault();
//   //   event.stopPropagation();

//   //   const rect = imageRef.current?.getBoundingClientRect();

//   //   if (!rect) return;

//   //   resizeStart.current = {
//   //     x: event.clientX,
//   //     y: event.clientY,
//   //     width: rect.width,
//   //     height: rect.height,
//   //   };

//   //   event.currentTarget.setPointerCapture(event.pointerId);
//   // }

//   // function moveResize(event: ReactPointerEvent<HTMLButtonElement>) {
//   //   if (!resizeStart.current) return;

//   //   const widthNext = Math.max(
//   //     40,
//   //     Math.round(
//   //       resizeStart.current.width +
//   //       event.clientX -
//   //       resizeStart.current.x
//   //     )
//   //   );

//   //   const heightNext = Math.max(
//   //     40,
//   //     Math.round(
//   //       resizeStart.current.height +
//   //       event.clientY -
//   //       resizeStart.current.y
//   //     )
//   //   );

//   //   updateAttributes({
//   //     width: `${widthNext}px`,
//   //     height: `${heightNext}px`,
//   //   });
//   // }

//   // function endResize() {
//   //   resizeStart.current = null;
//   // }




//   function startResize(event: ReactPointerEvent<HTMLButtonElement>) {
//   event.preventDefault();
//   event.stopPropagation();

//   const rect = imageRef.current?.getBoundingClientRect();

//   if (!rect) return;

//   resizeStart.current = {
//     x: event.clientX,
//     y: event.clientY,
//     width: parseInt(width, 10) || rect.width,
//     height:
//       height === "auto"
//         ? rect.height
//         : parseInt(height, 10),
//   };

//   event.currentTarget.setPointerCapture(event.pointerId);
// }

// function moveResize(event: ReactPointerEvent<HTMLButtonElement>) {
//   if (!resizeStart.current) return;

//   const widthNext = Math.max(
//     40,
//     Math.round(
//       resizeStart.current.width +
//         event.clientX -
//         resizeStart.current.x
//     )
//   );

//   const heightNext = Math.max(
//     40,
//     Math.round(
//       resizeStart.current.height +
//         event.clientY -
//         resizeStart.current.y
//     )
//   );

//   updateAttributes({
//     width: `${widthNext}px`,
//     height: `${heightNext}px`,
//   });
// }

// function endResize() {
//   resizeStart.current = null;
// }

// //   return (
// //     <NodeViewWrapper
// //       className={`chapter-image-node ${
// //         selected ? "is-selected" : ""
// //       } ${dragging ? "is-dragging" : ""}`}
// //       contentEditable={false}
// //       onMouseEnter={() => setHovered(true)}
// //       onMouseLeave={() => setHovered(false)}
// //       style={{
// //         position: "relative",
// //         display: "block",
// //         width: pxWidth,
// //         maxWidth: "100%",
// //         left: `${left}px`,
// //         top: `${top}px`,
// //         margin:
// //           imageAlign === "left"
// //             ? "1.25rem auto 1.25rem 0"
// //             : imageAlign === "right"
// //             ? "1.25rem 0 1.25rem auto"
// //             : "1.25rem auto",
// //         zIndex: selected || hovered ? 5 : 1,
// //       }}
// //     >
// //       {showPanel && (
// //         <div className="chapter-image-node__panel">

// //           <span className="chapter-image-node__size">
// //             {parseInt(width, 10) || "auto"} ×{" "}
// //             {height === "auto"
// //               ? "auto"
// //               : parseInt(height, 10)} px
// //           </span>

// //           <label>
// //             Width
// //             <input
// //               type="number"
// //               min="20"
// //               value={parseInt(width, 10) || 320}
// //               onChange={(e) =>
// //                 updateAttributes({
// //                   width: `${Math.max(
// //                     20,
// //                     Number(e.target.value) || 20
// //                   )}px`,
// //                 })
// //               }
// //             />
// //           </label>

// //           <label>
// //             Height
// //             <input
// //               type="number"
// //               min="20"
// //               value={
// //                 height === "auto"
// //                   ? ""
// //                   : parseInt(height, 10)
// //               }
// //               placeholder="Auto"
// //               onChange={(e) =>
// //                 updateAttributes({
// //                   height: e.target.value
// //                     ? `${Math.max(
// //                         20,
// //                         Number(e.target.value) || 20
// //                       )}px`
// //                     : "auto",
// //                 })
// //               }
// //             />
// //           </label>

// //           <label>
// //             Border
// //             <input
// //               type="number"
// //               min="0"
// //               max="20"
// //               value={borderWidth}
// //               onChange={(e) =>
// //                 updateAttributes({
// //                   borderWidth: Math.min(
// //                     20,
// //                     Math.max(0, Number(e.target.value) || 0)
// //                   ),
// //                 })
// //               }
// //             />
// //           </label>

// //           <input
// //             type="color"
// //             aria-label="Image border color"
// //             value={borderColor}
// //             onChange={(e) =>
// //               updateAttributes({ borderColor: e.target.value })
// //             }
// //           />

// //           <select
// //             value={borderStyle}
// //             onChange={(e) =>
// //               updateAttributes({ borderStyle: e.target.value })
// //             }
// //           >
// //             <option value="solid">Solid</option>
// //             <option value="dashed">Dashed</option>
// //             <option value="dotted">Dotted</option>
// //             <option value="double">Double</option>
// //           </select>

// //           <select
// //             value={imageAlign}
// //             onChange={(e) =>
// //               updateAttributes({ imageAlign: e.target.value })
// //             }
// //           >
// //             <option value="left">Align left</option>
// //             <option value="center">Center</option>
// //             <option value="right">Align right</option>
// //           </select>

// //           <button
// //             type="button"
// //             onClick={() =>
// //               updateAttributes({
// //                 rotation: (rotation - 90 + 360) % 360,
// //               })
// //             }
// //           >
// //             ↶ 90°
// //           </button>

// //           <button
// //             type="button"
// //             onClick={() => {
// //               const pos =
// //                 typeof getPos === "function" ? getPos() : undefined;

// //               if (typeof pos === "number") {
// //                 editor.commands.deleteRange({
// //                   from: pos,
// //                   to: pos + node.nodeSize,
// //                 });
// //               }
// //             }}
// //             style={{ color: "#dc2626" }}
// //           >
// //             Delete image
// //           </button>

// //         </div>
// //       )}
// //       <img
// //         ref={imageRef}
// //         src={String(attrs.src || "")}
// //         alt={String(attrs.alt || "Chapter image")}
// //         draggable={false}
// //         onPointerDown={startDrag}
// //         onPointerMove={moveDrag}
// //         onPointerUp={endDrag}
// //         onPointerCancel={endDrag}
// //         style={{
// //           display: "block",
// //           width: "100%",
// //           height: pxHeight,
// //           maxWidth: "100%",
// //           objectFit: "contain",
// //           transform: `rotate(${rotation}deg)`,
// //           border:
// //             borderWidth > 0
// //               ? `${borderWidth}px ${borderStyle} ${borderColor}`
// //               : "none",
// //           cursor: dragging ? "grabbing" : "grab",
// //           userSelect: "none",
// //           touchAction: "none",
// //         }}
// //       />

// //       {showPanel && (
// //         <button
// //           type="button"
// //           className="chapter-image-node__resize-handle"
// //           title="Drag to resize image"
// //           aria-label="Resize image"
// //           onPointerDown={startResize}
// //           onPointerMove={moveResize}
// //           onPointerUp={endResize}
// //           onPointerCancel={endResize}
// //         />
// //       )}
// //     </NodeViewWrapper>
// //   );
// // }


// //  return (
// //     <NodeViewWrapper
// //       className={`chapter-image-node ${selected ? "is-selected" : ""} ${dragging ? "is-dragging" : ""}`}
// //       contentEditable={false}
// //       onMouseEnter={() => setHovered(true)}
// //       onMouseLeave={() => setHovered(false)}
// //       style={{
// //         position: "relative",
// //         display: "block",
// //         width: pxWidth,
// //         maxWidth: "100%",
// //         left: `${left}px`,
// //         top: `${top}px`,
// //         margin: imageAlign === "left" ? "1.25rem auto 1.25rem 0" : imageAlign === "right" ? "1.25rem 0 1.25rem auto" : "1.25rem auto",
// //         zIndex: selected || hovered ? 5 : 1,
// //       }}
// //     >
// //       {showPanel && (
// //         <div className="chapter-image-node__panel">
// //           <span className="chapter-image-node__size">
// //             {parseInt(width, 10) || "auto"} × {height === "auto" ? "auto" : parseInt(height, 10)} px
// //           </span>
// //           <label title="Image width">
// //             W
// //             <input
// //               type="number"
// //               min="20"
// //               value={parseInt(width, 10) || 320}
// //               onChange={(e) => updateAttributes({ width: `${Math.max(20, Number(e.target.value) || 20)}px` })}
// //             />
// //           </label>
// //           <label title="Image height">
// //             H
// //             <input
// //               type="number"
// //               min="20"
// //               value={height === "auto" ? "" : parseInt(height, 10)}
// //               placeholder="Auto"
// //               onChange={(e) => updateAttributes({ height: e.target.value ? `${Math.max(20, Number(e.target.value) || 20)}px` : "auto" })}
// //             />
// //           </label>
// //           <label title="Border width">
// //             Border
// //             <input
// //               type="number"
// //               min="0"
// //               max="20"
// //               value={borderWidth}
// //               onChange={(e) => updateAttributes({ borderWidth: Math.min(20, Math.max(0, Number(e.target.value) || 0)) })}
// //             />
// //           </label>
// //           <input
// //             type="color"
// //             aria-label="Image border color"
// //             title="Image border color"
// //             value={borderColor}
// //             onChange={(e) => updateAttributes({ borderColor: e.target.value })}
// //           />
// //           <select
// //             aria-label="Image border style"
// //             title="Image border style"
// //             value={borderStyle}
// //             onChange={(e) => updateAttributes({ borderStyle: e.target.value })}
// //           >
// //             <option value="solid">Solid</option>
// //             <option value="dashed">Dashed</option>
// //             <option value="dotted">Dotted</option>
// //             <option value="double">Double</option>
// //           </select>
// //           <button
// //             type="button"
// //             title="Remove image border"
// //             onClick={() => updateAttributes({ borderWidth: 0 })}
// //           >   No border
// //           </button>
// //           <select
// //             aria-label="Image arrangement"
// //             title="Arrange image on the page"
// //             value={imageAlign}
// //             onChange={(e) => updateAttributes({ imageAlign: e.target.value })}
// //           >
// //             <option value="left">Align left</option>
// //             <option value="center">Center</option>
// //             <option value="right">Align right</option>
// //           </select>
// //           <button type="button" title="Rotate image left" onClick={() => updateAttributes({ rotation: (rotation - 90 + 360) % 360 })}>↶ 90°</button>
// //           <button type="button" title="Rotate image right" onClick={() => updateAttributes({ rotation: (rotation + 90) % 360 })}>↷ 90°</button>
// //           <button
// //             type="button"
// //             title="Put editable text over this image"
// //             onClick={() => {
// //               const pos = typeof getPos === "function" ? getPos() : undefined;
// //               if (typeof pos !== "number") return;
// //               editor.commands.insertContentAt(
// //                 { from: pos, to: pos + node.nodeSize },
// //                 {
// //                   type: "imageTextOverlay",
// //                   attrs: { src: String(attrs.src || ""), height: height === "auto" ? "360px" : height },
// //                   content: [{ type: "paragraph", content: [{ type: "text", text: "Type text over image" }] }],
// //                 },
// //               );
// //             }}
// //           >
// //             Text over image
// //           </button>
// //         </div>
// //       )}
// //         <img
// //         ref={imageRef}
// //         src={String(attrs.src || "")}
// //         alt={String(attrs.alt || "Chapter image")}
// //         draggable={false}
// //         onPointerDown={startDrag}
// //         onPointerMove={moveDrag}
// //         onPointerUp={endDrag}
// //         onPointerCancel={endDrag}
// //         style={{
// //           display: "block",
// //           width: "100%",
// //           height: pxHeight,
// //           maxWidth: "100%",
// //           objectFit: "contain",
// //           transform: `rotate(${rotation}deg)`,
// //           border: borderWidth > 0 ? `${borderWidth}px ${borderStyle} ${borderColor}` : "none",
// //           borderRadius: 0,
// //           cursor: dragging ? "grabbing" : "grab",
// //           userSelect: "none",
// //           touchAction: "none",
// //         }}
// //       />
// //       {showPanel && (
// //         <button
// //           type="button"
// //           className="chapter-image-node__resize-handle"
// //           title="Drag to resize image"
// //           aria-label="Resize image"
// //           onPointerDown={startResize}
// //           onPointerMove={moveResize}
// //           onPointerUp={endResize}
// //           onPointerCancel={endResize}
// //         />
// //       )}
// //     </NodeViewWrapper>
// //   );
// // }



// return (
//   <NodeViewWrapper
//     className={`relative block max-w-full transition-shadow ${
//       selected ? "ring-2 ring-emerald-500 rounded-lg" : ""
//     } ${dragging ? "cursor-grabbing" : ""}`}
//     contentEditable={false}
//     onMouseEnter={() => setHovered(true)}
//     onMouseLeave={() => setHovered(false)}
//     style={{
//       width: pxWidth,
//       left: `${left}px`,
//       top: `${top}px`,
//       margin:
//         imageAlign === "left"
//           ? "1.25rem auto 1.25rem 0"
//           : imageAlign === "right"
//           ? "1.25rem 0 1.25rem auto"
//           : "1.25rem auto",
//       zIndex: selected || hovered ? 50 : 1,
//     }}
//   >
//     {/* IMAGE TOOLBAR */}
//    {/* RIGHT SIDE IMAGE TOOLBAR */}
// {showPanel && (

  
//   // <div
//   //   contentEditable={false}
//   //   onPointerDown={(e) => e.stopPropagation()}
//   //   onMouseDown={(e) => e.stopPropagation()}
//     // className="
//     //   absolute left-[calc(100%+12px)] top-0
//     //   z-[100] flex w-44 flex-col gap-2
//     //   rounded-xl border border-gray-200
//     //   bg-white p-3 text-gray-900 shadow-xl
//     //   dark:border-gray-700 dark:bg-gray-900 dark:text-white
//     //   max-h-[70vh] overflow-y-auto
//     // "

//     //==========Here changes ========
// //     className="
// //   absolute left-[calc(100%+12px)] top-0
// //   z-[100] flex w-44 flex-col gap-2
// //   rounded-xl border border-gray-200
// //   bg-white p-3 text-gray-900 shadow-xl
// //   max-h-[70vh] overflow-y-auto
// // "
// //   >
// <div
//   contentEditable={false}
//   onPointerDown={(e) => e.stopPropagation()}
//   onMouseDown={(e) => e.stopPropagation()}
//   className="
//     absolute left-[calc(100%+12px)] top-0
//     z-[100] flex w-44 flex-col gap-2
//     rounded-xl border border-gray-200
//     bg-white p-3 text-gray-900 shadow-xl
//     max-h-[70vh] overflow-y-auto
//   "
// >

//     {/* <div
//     contentEditable={false}
//     onPointerDown={(e) => e.stopPropagation()}
//     onMouseDown={(e) => e.stopPropagation()}
//     className="fixed right-5 top-1/2 -translate-y-1/2 z-[9999] flex w-44 flex-col gap-2 max-h-[80vh] 
//     overflow-y-auto rounded-xl border border-gray-200  bg-white p-3 text-gray-900 shadow-2xl"
//   > */}
//     {/* <div className="border-b border-gray-200 pb-2 text-xs font-bold dark:border-gray-700">
//       Image Settings
//     </div> */}

//     {/* <div className="text-xs text-gray-500">
//       {parseInt(width, 10)} ×{" "}
//       {height === "auto" ? "Auto" : parseInt(height, 10)} px
//     </div> */}
//       <div className="text-xs text-gray-500">
//     {parseInt(width, 10)} ×{" "}
//     {height === "auto" ? "Auto" : parseInt(height, 10)} px
//   </div>


//     {/* WIDTH */}
//     <label className="flex flex-col gap-1 text-xs">
//       Width
//       <input
//         type="number"
//         min="20"
//         value={parseInt(width, 10) || 320}
//         onChange={(e) =>
//           updateAttributes({
//             width: `${Math.max(20, Number(e.target.value) || 20)}px`,
//           })
//         }
//         className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900 outline-none focus:border-emerald-500"
//       />
//     </label>

//     {/* HEIGHT */}
//     <label className="flex flex-col gap-1 text-xs">
//       Height
//       <input
//         type="number"
//         min="20"
//         placeholder="Auto"
//         value={height === "auto" ? "" : parseInt(height, 10)}
//         onChange={(e) =>
//           updateAttributes({
//             height: e.target.value
//               ? `${Math.max(20, Number(e.target.value) || 20)}px`
//               : "auto",
//           })
//         }
//         className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900 outline-none focus:border-emerald-500"
//       />
//     </label>

//     {/* BORDER */}
//     <label className="flex flex-col gap-1 text-xs">
//       Border Width
//       <input
//         type="number"
//         min="0"
//         max="20"
//         value={borderWidth}
//         onChange={(e) =>
//           updateAttributes({
//             borderWidth: Math.min(
//               20,
//               Math.max(0, Number(e.target.value) || 0)
//             ),
//           })
//         }
//         className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900"
//       />
//     </label>

//     {/* BORDER COLOR */}
//     <label className="flex items-center justify-between text-xs">
//       Border Color
//       <input
//         type="color"
//         value={borderColor}
//         onChange={(e) =>
//           updateAttributes({ borderColor: e.target.value })
//         }
//         className="h-8 w-10 cursor-pointer"
//       />
//     </label>

//     {/* BORDER STYLE */}
//     <select
//       value={borderStyle}
//       onChange={(e) =>
//         updateAttributes({ borderStyle: e.target.value })
//       }
//       className="w-full rounded-lg border border-gray-300 bg-white p-2 text-xs text-gray-900"
//     >
//       <option value="solid">Solid</option>
//       <option value="dashed">Dashed</option>
//       <option value="dotted">Dotted</option>
//       <option value="double">Double</option>
//     </select>

//     {/* ALIGNMENT */}
//     <select
//       value={imageAlign}
//       onChange={(e) =>
//         updateAttributes({ imageAlign: e.target.value })
//       }
//       className="w-full rounded-lg border border-gray-300 bg-white p-2 text-xs text-gray-900"
//     >
//       <option value="left">Align Left</option>
//       <option value="center">Center</option>
//       <option value="right">Align Right</option>
//     </select>

//     {/* ROTATION */}
//     <div className="flex gap-2">
//       <button
//         type="button"
//         onClick={() =>
//           updateAttributes({
//             rotation: (rotation - 90 + 360) % 360,
//           })
//         }
//         className="flex-1 rounded-lg border border-gray-300 p-2 text-sm hover:bg-gray-100 hover:text-gray-900"
//       >
//         ↶ 90°
//       </button>

//       <button
//         type="button"
//         onClick={() =>
//           updateAttributes({
//             rotation: (rotation + 90) % 360,
//           })
//         }
//         className="flex-1 rounded-lg border border-gray-300 p-2 text-sm hover:bg-gray-100 hover:text-gray-900"
//       >
//         ↷ 90°
//       </button>
//     </div>

//     {/* DELETE */}
//     <button
//       type="button"
//       onClick={() => {
//         const pos =
//           typeof getPos === "function" ? getPos() : undefined;

//         if (typeof pos === "number") {
//           editor.commands.deleteRange({
//             from: pos,
//             to: pos + node.nodeSize,
//           });
//         }
//       }}
//       className="w-full rounded-lg bg-red-50 p-2 text-xs font-semibold text-red-600 hover:bg-red-100"
//     >
//       Delete Image
//     </button>
//   </div>
// )}

//     {/* IMAGE */}

//     {/* //===-====here chnage====== */}
//    <div className="relative w-full">
//    {/* <div
//   className="
//     relative
//     w-full max-w-full
//     max-h-[65vh]
//     overflow-auto
//     overscroll-contain
//     rounded-sm
//   "
// > */}

//   {/* Image */}
//   {/* <img
//     ref={imageRef}
//     src={String(attrs.src || "")}
//     alt={String(attrs.alt || "Chapter image")}
//     draggable={false}
//     onClick={() => setShowZoom(!showZoom)}
//     style={{
//       display: "block",
//       width: "100%",
//       height: pxHeight,
//       objectFit: "contain",
//       transform: `rotate(${rotation}deg) scale(${zoom})`,
//       transformOrigin: "center center",
//       transition: "transform 200ms ease",
//       cursor: "zoom-in",
//       border: borderWidth > 0
//         ? `${borderWidth}px ${borderStyle} ${borderColor}`
//         : "none",
//     }}
//   /> */}

//   {/* <img
//   ref={imageRef}
//   src={String(attrs.src || "")}
//   alt={String(attrs.alt || "Chapter image")}
//   onClick={(e) => {
//   e.stopPropagation();
//   setShowZoom((prev) => !prev);
// }}
//   draggable={false}
//   onPointerDown={startDrag}
//   onPointerMove={moveDrag}
//   onPointerUp={endDrag}
//   onPointerCancel={endDrag}
//   style={{
//     display: "block",
//     width: "100%",
//     height: pxHeight,
//     maxWidth: "100%",
//     objectFit: "contain",
//     transform: `rotate(${rotation}deg) scale(${zoom})`,
//     transformOrigin: "center center",
//     border:
//       borderWidth > 0
//         ? `${borderWidth}px ${borderStyle} ${borderColor}`
//         : "none",
//     cursor: dragging ? "grabbing" : "grab",
//     userSelect: "none",
//     touchAction: "none",
    
//   }}
// /> */}


// <img
//   ref={imageRef}
//   src={String(attrs.src || "")}
//   alt={String(attrs.alt || "Chapter image")}
//   draggable={false}
//   onClick={(e) => {
//     e.stopPropagation();
//     setShowZoom((prev) => !prev);
//   }}
//   onPointerDown={startDrag}
//   onPointerMove={moveDrag}
//   onPointerUp={endDrag}
//   onPointerCancel={endDrag}
//   style={{
//     display: "block",
//     width: pxWidth,
//     height: pxHeight,
//     maxWidth: "100%",
//     objectFit: "contain",
//     transform: `rotate(${rotation}deg) scale(${zoom})`,
//     transformOrigin: "center center",
//     border:
//       borderWidth > 0
//         ? `${borderWidth}px ${borderStyle} ${borderColor}`
//         : "none",
//     cursor: dragging ? "grabbing" : "grab",
//     userSelect: "none",
//     touchAction: "none",
//   }}
// />

//   {/* Fixed Zoom Toolbar */}
//  {showZoom && (
//   <div
//     contentEditable={false}
//     onPointerDown={(e) => e.stopPropagation()}
//     onMouseDown={(e) => e.stopPropagation()}
//     className="absolute bottom-3 right-3 z-[999] flex items-center gap-2 rounded-xl border border-gray-200 bg-white p-2 shadow-2xl"
//   >
   
//     {/* // className="fixed bottom-6 right-5 z-[10000]   flex items-center gap-2  rounded-xl border border-gray-200   bg-white p-2 shadow-2xl " */}

//     <button
//       type="button"
//       onClick={() => setZoom((prev) => Math.max(0.5, prev - 0.1))}
//       className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-xl font-bold text-gray-900 hover:bg-gray-200"
//     >
//       −
//     </button>

//     <span className="min-w-12 text-center text-sm font-semibold text-gray-900">
//       {Math.round(zoom * 100)}%
//     </span>

//     <button
//       type="button"
//       onClick={() => setZoom((prev) => Math.min(3, prev + 0.1))}
//       className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-xl font-bold text-gray-900 hover:bg-gray-200"
//     >
//       +
//     </button>

//     <button
//       type="button"
//       onClick={() => setZoom(1)}
//       className="rounded-lg px-2 py-2 text-xs font-semibold text-gray-900 hover:bg-gray-100"
//     >
//       Reset
//     </button>

//     <button
//       type="button"
//       onClick={() => setShowZoom(false)}
//       className="px-2 text-gray-500 hover:text-red-500"
//     >
//       ✕
//     </button>
//   </div>
// )}

// </div>

//     {/* RESIZE HANDLE */}
//     {showPanel && (
//       <button
//         type="button"
//         className="absolute -bottom-2 -right-2 z-50 h-5 w-5 cursor-se-resize rounded-full border-2 border-white bg-emerald-600 shadow-md"
//         title="Drag to resize image"
//         aria-label="Resize image"
//         onPointerDown={startResize}
//         onPointerMove={moveResize}
//         onPointerUp={endResize}
//         onPointerCancel={endResize}
//       />
//     )}
//   </NodeViewWrapper>
// );
// }



// // return (
// //   <NodeViewWrapper
// //     className={`chapter-image-node relative box-border block max-w-full transition-shadow duration-150
// //       ${selected ? "is-selected ring-1 ring-emerald-600/50 ring-offset-2" : ""}
// //       ${dragging ? "is-dragging cursor-grabbing opacity-85" : ""}
// //     `}
// //     contentEditable={false}
// //     onMouseEnter={() => setHovered(true)}
// //     onMouseLeave={() => setHovered(false)}
// //     style={{
// //       position: "relative",
// //       display: "block",
// //       width: pxWidth,
// //       maxWidth: "100%",
// //       left: `${left}px`,
// //       top: `${top}px`,
// //       margin:
// //         imageAlign === "left"
// //           ? "1.25rem auto 1.25rem 0"
// //           : imageAlign === "right"
// //           ? "1.25rem 0 1.25rem auto"
// //           : "1.25rem auto",
// //       zIndex: selected || hovered ? 5 : 1,
// //     }}
// //   >
// //     {showPanel && (
// //   <div className="absolute left-[calc(100%+10px)] top-0 z-30 flex max-h-[72vh] w-40 max-w-[calc(100vw-24px)] flex-col gap-2 overflow-y-auto rounded-xl border border-[var(--border)] bg-white p-3 text-[11px] text-gray-900 shadow-xl dark:bg-gray-800 dark:text-white">

// //     <span className="font-semibold text-gray-500">
// //       {parseInt(width, 10) || "auto"} ×{" "}
// //       {height === "auto" ? "auto" : parseInt(height, 10)} px
// //     </span>

// //     <label className="flex items-center justify-between gap-1">
// //       Width
// //       <input
// //         type="number"
// //         min="20"
// //         value={parseInt(width, 10) || 320}
// //         onChange={(e) =>
// //           updateAttributes({
// //             width: `${Math.max(20, Number(e.target.value) || 20)}px`,
// //           })
// //         }
// //         className="h-7 w-16 rounded-md border border-gray-300 bg-white px-1 text-gray-900"
// //       />
// //     </label>

// //     <label className="flex items-center justify-between gap-1">
// //       Height
// //       <input
// //         type="number"
// //         min="20"
// //         value={height === "auto" ? "" : parseInt(height, 10)}
// //         placeholder="Auto"
// //         onChange={(e) =>
// //           updateAttributes({
// //             height: e.target.value
// //               ? `${Math.max(20, Number(e.target.value) || 20)}px`
// //               : "auto",
// //           })
// //         }
// //         className="h-7 w-16 rounded-md border border-gray-300 bg-white px-1 text-gray-900"
// //       />
// //     </label>

// //     <label className="flex items-center justify-between gap-1">
// //       Border
// //       <input
// //         type="number"
// //         min="0"
// //         max="20"
// //         value={borderWidth}
// //         onChange={(e) =>
// //           updateAttributes({
// //             borderWidth: Math.min(20, Math.max(0, Number(e.target.value) || 0)),
// //           })
// //         }
// //         className="h-7 w-16 rounded-md border border-gray-300 bg-white px-1 text-gray-900"
// //       />
// //     </label>

// //     <input
// //       type="color"
// //       value={borderColor}
// //       onChange={(e) =>
// //         updateAttributes({ borderColor: e.target.value })
// //       }
// //       className="h-8 w-full cursor-pointer rounded-md border border-gray-300 bg-white p-1"
// //     />

// //     <select
// //       value={borderStyle}
// //       onChange={(e) =>
// //         updateAttributes({ borderStyle: e.target.value })
// //       }
// //       className="h-8 rounded-md border border-gray-300 bg-white px-2 text-gray-900"
// //     >
// //       <option value="solid">Solid</option>
// //       <option value="dashed">Dashed</option>
// //       <option value="dotted">Dotted</option>
// //       <option value="double">Double</option>
// //     </select>

// //     <select
// //       value={imageAlign}
// //       onChange={(e) =>
// //         updateAttributes({ imageAlign: e.target.value })
// //       }
// //       className="h-8 rounded-md border border-gray-300 bg-white px-2 text-gray-900"
// //     >
// //       <option value="left">Align left</option>
// //       <option value="center">Center</option>
// //       <option value="right">Align right</option>
// //     </select>

// //     <button
// //       type="button"
// //       onClick={() =>
// //         updateAttributes({
// //           rotation: (rotation - 90 + 360) % 360,
// //         })
// //       }
// //       className="rounded-md border border-gray-300 p-2 hover:bg-gray-100 hover:text-gray-900"
// //     >
// //       ↶ Rotate left
// //     </button>

// //     <button
// //       type="button"
// //       onClick={() =>
// //         updateAttributes({
// //           rotation: (rotation + 90) % 360,
// //         })
// //       }
// //       className="rounded-md border border-gray-300 p-2 hover:bg-gray-100 hover:text-gray-900"
// //     >
// //       ↷ Rotate right
// //     </button>

// //   </div>
// // )}
// // {showPanel && (
// //   <button
// //     type="button"
// //     className="absolute -bottom-1.5 -right-1.5 z-40 h-[13px] w-[13px] touch-none rounded border-2 border-white bg-emerald-700 cursor-nwse-resize"
// //     title="Drag to resize image"
// //     aria-label="Resize image"
// //     onPointerDown={startResize}
// //     onPointerMove={moveResize}
// //     onPointerUp={endResize}
// //     onPointerCancel={endResize}
// //   />
// // )}
// //  </NodeViewWrapper>
// // );}


// export default function RichTextEditor({
//   content,
//   onChange,
//   onFocus,
// }: Props) {
//   const imageInputRef = useRef<HTMLInputElement>(null);

//   // Initialize TipTap editor
//   const editor = useEditor({
//   //   extensions: [
//   //     StarterKit,

//   //     // Custom paragraph spacing
//   //     Paragraph.extend({
//   //       addAttributes() {
//   //         return {
//   //           ...this.parent?.(),

//   //           paragraphSpacing: {
//   //             default: "1em",

//   //             parseHTML: (element) =>
//   //               element.style.marginBottom || "1em",

//   //             renderHTML: (attributes) => ({
//   //               style: `margin-bottom: ${
//   //                 attributes.paragraphSpacing || "1em"
//   //               }`,
//   //             }),
//   //           },
//   //         };
//   //       },
//   //     }),


//   extensions: [
//   StarterKit.configure({
//     paragraph: false,
//   }),

//   // Custom paragraph spacing
//   Paragraph.extend({
//     addAttributes() {
//       return {
//         ...this.parent?.(),

//         paragraphSpacing: {
//           default: "1em",

//           parseHTML: (element) =>
//             element.style.marginBottom || "1em",

//           renderHTML: (attributes) => ({
//             style: `margin-bottom: ${
//               attributes.paragraphSpacing || "1em"
//             }`,
//           }),
//         },
//       };
//     },
//   }),


//       // Custom image extension
//       Image.extend({
//         addAttributes() {
//           return {
//             ...this.parent?.(),

//             // width: {
//             //   default: "320px",
//             //   parseHTML: (element) =>
//             //     element.style.width ||
//             //     element.getAttribute("width") ||
//             //     "320px",
//             // },

//             // height: {
//             //   default: "auto",
//             //   parseHTML: (element) =>
//             //     element.style.height ||
//             //     element.getAttribute("height") ||
//             //     "auto",
//             // },

//             // rotation: {
//             //   default: 0,
//             //   parseHTML: (element) =>
//             //     Number(element.getAttribute("data-rotation") || 0),

//             //   renderHTML: (attributes) => ({
//             //     "data-rotation": String(attributes.rotation || 0),
//             //   }),
//             // },

//             width: {
//   default: "320px",

//   parseHTML: (element) =>
//     element.style.width ||
//     (element.getAttribute("width")
//       ? `${element.getAttribute("width")}px`
//       : "320px"),

//   renderHTML: (attributes) => ({
//     width: attributes.width,
//     style: `width: ${attributes.width};`,
//   }),
// },

// height: {
//   default: "auto",

//   parseHTML: (element) =>
//     element.style.height ||
//     (element.getAttribute("height")
//       ? `${element.getAttribute("height")}px`
//       : "auto"),

//   renderHTML: (attributes) => ({
//     height: attributes.height,
//   }),
// },

//             offsetX: {
//               default: 0,
//               parseHTML: (element) =>
//                 Number(element.getAttribute("data-offset-x") || 0),

//               renderHTML: (attributes) => ({
//                 "data-offset-x": String(attributes.offsetX || 0),
//               }),
//             },

//             offsetY: {
//               default: 0,
//               parseHTML: (element) =>
//                 Number(element.getAttribute("data-offset-y") || 0),

//               renderHTML: (attributes) => ({
//                 "data-offset-y": String(attributes.offsetY || 0),
//               }),
//             },

//             borderWidth: {
//               default: 0,
//               parseHTML: (element) =>
//                 Number(element.getAttribute("data-border-width") || 0),

//               renderHTML: (attributes) => ({
//                 "data-border-width": String(
//                   attributes.borderWidth || 0
//                 ),
//               }),
//             },

//             borderColor: {
//               default: "#111827",
//               parseHTML: (element) =>
//                 element.getAttribute("data-border-color") ||
//                 "#111827",

//               renderHTML: (attributes) => ({
//                 "data-border-color":
//                   attributes.borderColor || "#111827",
//               }),
//             },

//             borderStyle: {
//               default: "solid",
//               parseHTML: (element) =>
//                 element.getAttribute("data-border-style") ||
//                 "solid",

//               renderHTML: (attributes) => ({
//                 "data-border-style":
//                   attributes.borderStyle || "solid",
//               }),
//             },

//             imageAlign: {
//               default: "center",
//               parseHTML: (element) =>
//                 element.getAttribute("data-image-align") ||
//                 "center",

//               renderHTML: (attributes) => ({
//                 "data-image-align":
//                   attributes.imageAlign || "center",
//               }),
//             },
//           };
//         },

//         // Custom React image node view
//         addNodeView() {
//           return ReactNodeViewRenderer(ChapterImageView);
//         },

//         // Save image attributes into HTML
//         renderHTML({ HTMLAttributes }) {
//           const width = String(
//             HTMLAttributes.width || "320px"
//           );

//           const height = String(
//             HTMLAttributes.height || "auto"
//           );

//           const rotation = Number(
//             HTMLAttributes["data-rotation"] || 0
//           );

//           const x = Number(
//             HTMLAttributes["data-offset-x"] || 0
//           );

//           const y = Number(
//             HTMLAttributes["data-offset-y"] || 0
//           );

//           const borderWidth = Number(
//             HTMLAttributes["data-border-width"] || 0
//           );

//           const borderColor = String(
//             HTMLAttributes["data-border-color"] || "#111827"
//           );

//           const borderStyle = String(
//             HTMLAttributes["data-border-style"] || "solid"
//           );

//           const imageAlign = String(
//             HTMLAttributes["data-image-align"] || "center"
//           );

//           const margin =
//             imageAlign === "left"
//               ? "1.25rem auto 1.25rem 0"
//               : imageAlign === "right"
//               ? "1.25rem 0 1.25rem auto"
//               : "1.25rem auto";

//           return [
//             "img",
//             {
//               ...HTMLAttributes,

//               // style: `
//               //   width:${width};
//               //   height:${height};
//               //   max-width:100%;
//               //   object-fit:contain;
//               //   position:relative;
//               //   left:${x}px;
//               //   top:${y}px;
//               //   transform:rotate(${rotation}deg);
//               //   margin:${margin};
//               //   border:${
//               //     borderWidth > 0
//               //       ? `${borderWidth}px ${borderStyle} ${borderColor}`
//               //       : "none"
//               //   };
//               //   border-radius:0;
//               // `,

//               style: `
//   width: ${width};
//   height: ${height};
//   max-width: 100%;
//   object-fit: contain;
//   position: relative;
//   left: ${x}px;
//   top: ${y}px;
//   transform: rotate(${rotation}deg);
//   margin: ${margin};
//   border: ${
//     borderWidth > 0
//       ? `${borderWidth}px ${borderStyle} ${borderColor}`
//       : "none"
//   };
//   border-radius: 0;
// `,
//             },
//           ];
//         },
//       }).configure({
//         inline: false,
//         allowBase64: true,
//       }),

//       // Font family and font size
//       TextStyleKit,

//       // Text highlighting
//       Highlight.configure({
//         multicolor: true,
//       }),

//       // Text alignment
//       TextAlign.configure({
//         types: ["heading", "paragraph"],
//       }),
//     ],

//     content: content || "<p></p>",

//     immediatelyRender: false,

//     editorProps: {
//       attributes: {
//         class:
//           "tiptap-book-editor min-h-[420px] px-8 py-8 text-base leading-8 outline-none sm:px-12 sm:py-10",
//       },
//     },

//     // Automatically update chapter content
//     onUpdate({ editor }) {
//       onChange(editor.getHTML());
//     },
//   });

//   // Update editor content when chapter changes
//   useEffect(() => {
//     if (!editor) return;

//     const currentContent = editor.getHTML();
//     const nextContent = content || "<p></p>";

//     if (currentContent !== nextContent) {
//       editor.commands.setContent(nextContent, {
//         emitUpdate: false,
//       });
//     }
//   }, [editor, content]);




//   useEffect(() => {
//   if (!editor) return;

//   const scrollToCursor = () => {
//     requestAnimationFrame(() => {
//       const scrollContainer = editor.view.dom.closest(
//         ".editor-writing-scroll"
//       );

//       if (!scrollContainer) return;

//       const selection = window.getSelection();

//       if (!selection || selection.rangeCount === 0) return;

//       const cursorRect = selection.getRangeAt(0).getBoundingClientRect();
//       const containerRect = scrollContainer.getBoundingClientRect();

//       if (
//         cursorRect.bottom > containerRect.bottom - 50 ||
//         cursorRect.top < containerRect.top + 50
//       ) {
//         const cursorPosition =
//           cursorRect.bottom -
//           containerRect.top -
//           containerRect.height +
//           70;

//         scrollContainer.scrollTop += cursorPosition;
//       }
//     });
//   };

//   editor.on("selectionUpdate", scrollToCursor);

//   return () => {
//     editor.off("selectionUpdate", scrollToCursor);
//   };
// }, [editor]);




//   // Loading editor UI
//   if (!editor) {
//     return (
//       <div className="min-h-[420px] animate-pulse rounded-2xl bg-[var(--muted)]" />
//     );
//   }
  
//   const activeEditor = editor;

//   function insertImageFromUrl() {
//   const url = window.prompt("Enter image URL", "https://");

//   if (!url || !url.trim()) return;

//   activeEditor
//     .chain()
//     .focus()
//     .setImage({
//       src: url.trim(),
//       alt: "Chapter image",
//     })
//     .run();
// }

// function handleImageUpload(file?: File) {
//   if (!file || !file.type.startsWith("image/")) return;

//   const reader = new FileReader();

//   reader.onload = () => {
//     const src = reader.result;

//     if (typeof src === "string") {
//       activeEditor
//         .chain()
//         .focus()
//         .setImage({
//           src,
//           alt: file.name || "Chapter image",
//         })
//         .run();
//     }
//   };

//   reader.readAsDataURL(file);
// }

// function addLink() {
//   const previousUrl =
//     activeEditor.getAttributes("link").href;

//   const url = window.prompt(
//     "Enter link URL",
//     previousUrl || "https://"
//   );

//   if (url === null) return;

//   if (!url.trim()) {
//     activeEditor.chain().focus().unsetLink().run();
//     return;
//   }

//   activeEditor
//     .chain()
//     .focus()
//     .extendMarkRange("link")
//     .setLink({ href: url.trim() })
//     .run();
// }

// function setFontFamily(value: string) {
//   if (!value) {
//     activeEditor
//       .chain()
//       .focus()
//       .unsetFontFamily()
//       .run();

//     return;
//   }

//   activeEditor
//     .chain()
//     .focus()
//     .setFontFamily(value)
//     .run();
// }

// function setFontSize(value: string) {
//   if (!value) {
//     activeEditor
//       .chain()
//       .focus()
//       .unsetFontSize()
//       .run();

//     return;
//   }

//   activeEditor
//     .chain()
//     .focus()
//     .setFontSize(`${value}px`)
//     .run();
// }



//   return (
//   // <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm">
//   // <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
//   // <div className="flex h-full min-h-0 w-full flex-1 flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]">
// <div className="flex h-[calc(100dvh-100px)] min-h-[650px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
// {/* <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]"></div> */}
//     {/* Main Toolbar */}
//     {/* <div className="relative z-20 shrink-0 border-b border-[var(--border)] bg-[var(--card)]"> */}
//            {/* <div className="relative z-30 flex-none border-b border-[var(--border)] bg-[var(--card)]"> */}
//             <div className="relative  z-20 shrink-0 bg-[var(--card)]">
              

//       <div className="flex flex-wrap items-center gap-1.5 p-3">

//         {/* Font family */}
//         <select
//           aria-label="Font family"
//           defaultValue=""
//           onChange={(e) => setFontFamily(e.target.value)}
//           className="h-9 max-w-[130px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 text-xs"
//         >
//           {fontFamilies.map((font) => (
//             <option key={font.label} value={font.value}>
//               {font.label}
//             </option>
//           ))}
//         </select>

//         {/* Font size */}
//         <select
//           aria-label="Font size"
//           defaultValue="16"
//           onChange={(e) => setFontSize(e.target.value)}
//           className="h-9 w-[70px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 text-xs"
//         >
//           {["12", "14", "16", "18", "20", "24", "28", "32", "36", "48"].map(
//             (size) => (
//               <option key={size} value={size}>
//                 {size}px
//               </option>
//             )
//           )}
//         </select>

//         {/* Paragraph spacing */}
//         <select
//           aria-label="Paragraph spacing"
//           defaultValue="1em"
//           onChange={(e) =>
//             activeEditor
//               .chain()
//               .focus()
//               .updateAttributes("paragraph", {
//                 paragraphSpacing: e.target.value,
//               })
//               .run()
//           }
//           className="h-9 max-w-[130px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 text-xs"
//         >
//           <option value="0.5em">Tight spacing</option>
//           <option value="1em">Normal spacing</option>
//           <option value="1.5em">Spacious</option>
//           <option value="2em">Extra spacing</option>
//         </select>

//         <div className="mx-1 h-6 w-px bg-[var(--border)]" />

//         {/* Bold */}
//         <ToolButton
//           editor={activeEditor}
//           label="Bold"
//           active={activeEditor.isActive("bold")}
//           onClick={() => activeEditor.chain().focus().toggleBold().run()}
//         >
//           <Bold size={17} />
//         </ToolButton>

//         {/* Italic */}
//         <ToolButton
//           editor={activeEditor}
//           label="Italic"
//           active={activeEditor.isActive("italic")}
//           onClick={() => activeEditor.chain().focus().toggleItalic().run()}
//         >
//           <Italic size={17} />
//         </ToolButton>

//         {/* Underline */}
//         <ToolButton
//           editor={activeEditor}
//           label="Underline"
//           active={activeEditor.isActive("underline")}
//           onClick={() => activeEditor.chain().focus().toggleUnderline().run()}
//         >
//           <UnderlineIcon size={17} />
//         </ToolButton>

//         {/* Strike */}
//         <ToolButton
//           editor={activeEditor}
//           label="Strikethrough"
//           active={activeEditor.isActive("strike")}
//           onClick={() => activeEditor.chain().focus().toggleStrike().run()}
//         >
//           <Strikethrough size={17} />
//         </ToolButton>

//         <div className="mx-1 h-6 w-px bg-[var(--border)]" />

//         {/* Text color */}
//         <div className="relative flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[var(--muted)]">
//           <input
//             type="color"
//             title="Text color"
//             defaultValue="#2f644f"
//             onChange={(e) =>
//               activeEditor.chain().focus().setColor(e.target.value).run()
//             }
//             className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
//           />
//           <Type size={17} />
//         </div>

//         {/* Highlight */}
//         <div className="relative flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[var(--muted)]">
//           <input
//             type="color"
//             title="Highlight color"
//             defaultValue="#fef08a"
//             onChange={(e) =>
//               activeEditor
//                 .chain()
//                 .focus()
//                 .toggleHighlight({ color: e.target.value })
//                 .run()
//             }
//             className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
//           />
//           <Highlighter size={17} />
//         </div>

//       </div>
//       <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--border)] px-3 py-2">

//         {/* Heading 1 */}
//         <ToolButton
//           editor={activeEditor}
//           label="Heading 1"
//           active={activeEditor.isActive("heading", { level: 1 })}
//           onClick={() =>
//             activeEditor.chain().focus().toggleHeading({ level: 1 }).run()
//           }
//         >
//           <Heading1 size={18} />
//         </ToolButton>

//         {/* Heading 2 */}
//         <ToolButton
//           editor={activeEditor}
//           label="Heading 2"
//           active={activeEditor.isActive("heading", { level: 2 })}
//           onClick={() =>
//             activeEditor.chain().focus().toggleHeading({ level: 2 }).run()
//           }
//         >
//           <Heading2 size={18} />
//         </ToolButton>

//         {/* Bullet list */}
//         <ToolButton
//           editor={activeEditor}
//           label="Bullet list"
//           active={activeEditor.isActive("bulletList")}
//           onClick={() =>
//             activeEditor.chain().focus().toggleBulletList().run()
//           }
//         >
//           <List size={18} />
//         </ToolButton>

//         {/* Numbered list */}
//         <ToolButton
//           editor={activeEditor}
//           label="Numbered list"
//           active={activeEditor.isActive("orderedList")}
//           onClick={() =>
//             activeEditor.chain().focus().toggleOrderedList().run()
//           }
//         >
//           <ListOrdered size={18} />
//         </ToolButton>

//         {/* Blockquote */}
//         <ToolButton
//           editor={activeEditor}
//           label="Blockquote"
//           active={activeEditor.isActive("blockquote")}
//           onClick={() =>
//             activeEditor.chain().focus().toggleBlockquote().run()
//           }
//         >
//           <Quote size={17} />
//         </ToolButton>

//         {/* Link */}
//         <ToolButton
//           editor={activeEditor}
//           label="Insert link"
//           active={activeEditor.isActive("link")}
//           onClick={addLink}
//         >
//           <LinkIcon size={17} />
//         </ToolButton>

//         {/* Image URL */}
//         <ToolButton
//           editor={activeEditor}
//           label="Insert image from URL"
//           onClick={insertImageFromUrl}
//         >
//           <ImageIcon size={17} />
//         </ToolButton>

//         {/* Upload image */}
//         <ToolButton
//           editor={activeEditor}
//           label="Upload image"
//           onClick={() => imageInputRef.current?.click()}
//         >
//           <Upload size={17} />
//         </ToolButton>

//         <input
//           ref={imageInputRef}
//           type="file"
//           accept="image/*"
//           className="hidden"
//           onChange={(e) => {
//             handleImageUpload(e.target.files?.[0]);
//             e.currentTarget.value = "";
//           }}
//         />

//         {/* Page break */}
//         <ToolButton
//           editor={activeEditor}
//           label="Insert page break"
//           onClick={() =>
//             activeEditor.chain().focus().setHorizontalRule().run()
//           }
//         >
//           <FilePlus2 size={17} />
//         </ToolButton>

//         {/* Horizontal line */}
//         <ToolButton
//           editor={activeEditor}
//           label="Horizontal line"
//           onClick={() =>
//             activeEditor.chain().focus().setHorizontalRule().run()
//           }
//         >
//           <Minus size={17} />
//         </ToolButton>

//       </div>
//         <div className="flex items-center justify-between border-t border-[var(--border)] px-3 py-2">

//         <div className="flex items-center gap-1">

//           {[
//             { label: "Align left", value: "left", Icon: AlignLeft },
//             { label: "Align center", value: "center", Icon: AlignCenter },
//             { label: "Align right", value: "right", Icon: AlignRight },
//             { label: "Justify", value: "justify", Icon: AlignJustify },
//           ].map(({ label, value, Icon }) => (
//             <ToolButton
//               key={value}
//               editor={activeEditor}
//               label={label}
//               active={activeEditor.isActive("paragraph", {
//                 textAlign: value,
//               })}
//               onClick={() =>
//                 activeEditor.chain().focus().setTextAlign(value).run()
//               }
//             >
//               <Icon size={17} />
//             </ToolButton>
//           ))}

//         </div>

//         <div className="flex items-center gap-1">

//           <ToolButton
//             editor={activeEditor}
//             label="Undo"
//             onClick={() => activeEditor.chain().focus().undo().run()}
//           >
//             <Undo2 size={17} />
//           </ToolButton>

//           <ToolButton
//             editor={activeEditor}
//             label="Redo"
//             onClick={() => activeEditor.chain().focus().redo().run()}
//           >
//             <Redo2 size={17} />
//           </ToolButton>

//         </div>

//       </div>
//             <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] px-3 py-3">

//         <span className="text-xs font-semibold text-[var(--muted-foreground)]">
//           Text
//         </span>

//         {textColors.map((color) => (
//           <button
//             key={color}
//             type="button"
//             title={`Text color ${color}`}
//             onClick={() =>
//               activeEditor.chain().focus().setColor(color).run()
//             }
//             className="h-5 w-5 rounded-full border border-black/10 transition hover:scale-125"
//             style={{ backgroundColor: color }}
//           />
//         ))}

//         <button
//           type="button"
//           onClick={() =>
//             activeEditor.chain().focus().unsetColor().run()
//           }
//           className="text-xs text-[var(--muted-foreground)] underline"
//         >
//           Reset
//         </button>

//         <div className="h-5 w-px bg-[var(--border)]" />

//         <span className="text-xs font-semibold text-[var(--muted-foreground)]">
//           Highlight
//         </span>

//         {highlightColors.map((color) => (
//           <button
//             key={color}
//             type="button"
//             title={`Highlight ${color}`}
//             onClick={() =>
//               activeEditor
//                 .chain()
//                 .focus()
//                 .toggleHighlight({ color })
//                 .run()
//             }
//             className="h-5 w-5 rounded-full border border-black/10 transition hover:scale-125"
//             style={{ backgroundColor: color }}
//           />
//         ))}

//       </div>

//     </div>
//         {/* Writing Area */}
//     {/* <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[var(--muted)]/40 p-3 sm:p-6 lg:p-8">

//       <div className="mx-auto min-h-[900px] max-w-[820px] rounded-xl border border-[var(--border)] bg-[var(--card)] px-6 py-10 shadow-sm transition-shadow sm:px-12 sm:py-14">

//         <EditorContent
//           editor={activeEditor}
//           onFocus={() => onFocus?.()}
//           className="book-editor-content"
//         />

//       </div> */}

//     {/* </div> */}

//     {/* <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#eef1f5] p-4 sm:p-8">

//       <div className="mx-auto min-h-[1100px] w-full max-w-[850px] border border-gray-200 bg-white px-6 py-12 shadow-sm sm:px-16 sm:py-16">

//         <EditorContent
//           editor={activeEditor}
//           onFocus={() => onFocus?.()}
//           className="book-editor-content"
//         />

//       </div>

//     </div> */}

//     {/* <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[var(--muted)]/40 p-3 sm:p-6"> */}

//   {/* <div className="mx-auto min-h-[1100px] w-full max-w-[850px] rounded-sm border border-[var(--border)] bg-[var(--card)] px-6 py-10 shadow-sm sm:px-16 sm:py-14">

//     <EditorContent
//       editor={activeEditor}
//       onFocus={() => onFocus?.()}
//       className="book-editor-content"
//     />

//   </div> */}

//     {/* <div className="min-h-0 flex-1 overflow-y-auto">
//     <EditorContent
//       editor={editor}
//       className="min-h-full"
//     />
//   </div>

// </div> */}


// {/* Writing Area - Independent Scroll */}

// {/* <div className="editor-scroll-area flex-1 min-h-0 overflow-y-auto overscroll-contain bg-[#eef1f5] p-4 sm:p-8">

//   <div className="mx-auto min-h-[1100px] w-full max-w-[850px] rounded-sm border border-gray-200 bg-white px-6 py-12 shadow-sm sm:px-16 sm:py-16">

//     <EditorContent
//       editor={activeEditor}
//       onFocus={() => onFocus?.()}
//       className="tiptap-book-editor"
//     />

//   </div>

// </div> */}

//  {/* <div className="editor-writing-scroll">

//       <div className="editor-paper"> */}

//           {/* <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-y-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#eef1f5] p-3 sm:p-6 lg:p-8"> */}
// <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[var(--muted)]/40 p-2 sm:p-4">
// {/* <div className="min-h-0 flex-1 overflow-hidden bg-[var(--muted)]/40 p-2 sm:p-4"> */}
// {/* <div className="w-full h-full min-h-0 overflow-y-auto p-0"> */}
//       {/* WHITE WRITING PAGE */}
//       {/* <div className="mx-auto min-h-[1100px] max-w-none w-full max-w-[850px] bg-white px-5 py-6 text-[#252a34] shadow-md sm:min-h-[1400px] sm:px-16 sm:py-14 lg:min-h-[1600px]"> */}
//        {/* <div className="mx-auto min-h-[1100px] max-w-none w-full max-w-[850px] bg-white px-5 pt-0 pb-6 text-[#252a34] shadow-md sm:min-h-[1400px] sm:px-16 sm:pt-0 sm:pb-14 lg:min-h-[1600px]"> */}
//        {/* //================== this change========= */}
// {/* <div className="mx-auto min-h-[1100px] max-w-none  w-full max-w-[850px] bg-white px-2 pt-2 pb-6 text-[#252a34] shadow-md sm:min-h-[1400px] sm:px-2 sm:pt-2 sm:pb-14 lg:min-h-[1600px]"> */}
// <div
//   className="
//     relative
//     mx-auto
//     min-h-[1100px]
//     w-full
//     max-w-[850px]
//     border border-gray-300
//     bg-white
//     px-8 pt-8 pb-10
//     text-[#252a34]
//     shadow-md
//     sm:min-h-[1400px]
//     sm:px-12 sm:pt-10 sm:pb-14
//     lg:min-h-[1600px]
//   "
// >
//  {/* <div
//   className="
//     relative box-border mx-auto
//     min-h-[1100px] w-full max-w-[850px]
//     border border-gray-300
//     bg-white
//     px-5 pt-5 pb-8
//     text-[#252a34]
//     shadow-md

//     sm:min-h-[1400px]
//     sm:px-8 sm:pt-8 sm:pb-14

//     lg:min-h-[1600px]
//   "
// > */}
//   {/* <div
//     className="mx-auto h-full min-h-0 w-full max-w-[850px]
//     overflow-y-auto overscroll-contain
//     bg-white px-2 pt-2 pb-6 text-[#252a34] shadow-md
//     sm:px-2 sm:pt-2 sm:pb-14"
//   > */}
//          {/* <div className="w-full max-w-none m-0 p-0 bg-white"> */}

//         {/* <EditorContent
//           editor={activeEditor}
//           onFocus={() => onFocus?.()}
//           className="book-editor-content"
//         /> */}
//         <EditorContent
//   editor={activeEditor}
//   onFocus={() => onFocus?.()}
//   className="
//     w-full
//     [&_.tiptap]:min-h-[1050px]
//     [&_.tiptap]:w-full
//     [&_.tiptap]:outline-none
//     [&_.tiptap]:break-words
//     [&_.tiptap]:font-serif
//     [&_.tiptap]:text-[17px]
//     [&_.tiptap]:leading-[1.9]
//     [&_.tiptap]:text-[#252a34]

//     [&_.tiptap_p]:mb-5

//     [&_.tiptap_h1]:mb-5
//     [&_.tiptap_h1]:mt-8
//     [&_.tiptap_h1]:text-[32px]
//     [&_.tiptap_h1]:font-bold

//     [&_.tiptap_h2]:mb-4
//     [&_.tiptap_h2]:mt-7
//     [&_.tiptap_h2]:text-[25px]
//     [&_.tiptap_h2]:font-bold

//     [&_.tiptap_h3]:mb-3
//     [&_.tiptap_h3]:mt-6
//     [&_.tiptap_h3]:text-xl
//     [&_.tiptap_h3]:font-semibold

//     [&_.tiptap_ul]:list-disc
//     [&_.tiptap_ul]:pl-8

//     [&_.tiptap_ol]:list-decimal
//     [&_.tiptap_ol]:pl-8

//     [&_.tiptap_img]:max-w-full
//     [&_.tiptap_img]:h-auto

//     max-sm:[&_.tiptap]:min-h-[1050px]
//     max-sm:[&_.tiptap]:text-base
//     max-sm:[&_.tiptap]:leading-[1.8]

//     [&_.tiptap]:pt-0
// [&_.tiptap]:mt-0
// [&_.tiptap_p:first-child]:mt-0
//   "
// />

//       </div>

//     </div>


//         <style jsx global>{`

    

// // /* =====================================
// //    TIPTAP EDITOR CONTENT
// // ===================================== */

// // // .tiptap-book-editor {
// // //   min-height: 1100px;
// // //   width: 100%;
// // //   padding: 32px 40px;
// // //   color: #252a34;
// // //   font-family: Georgia, "Times New Roman", serif;
// // //   font-size: 17px;
// // //   line-height: 1.9;
// // //   overflow-wrap: anywhere;
// // //   outline: none;
// // //   box-sizing: border-box;
// // // }

// // // .tiptap-book-editor {
// // //   box-sizing: border-box;
// // //   min-height: 1100px;
// // //   width: 100%;
// // //   max-width: 850px;
// // //   margin: 0 auto;

// // //   /* Text starts near top and left */
// // //   padding: 0px 0px;

// // //   outline: none;
// // //   overflow-wrap: anywhere;

// // //   background: white;
// // //   color: #252a34;

// // //   font-family: Georgia, "Times New Roman", serif;
// // //   font-size: 17px;
// // //   line-height: 1.9;
// // // }


// // /* MAIN EDITOR */
// // .rich-editor {
// //   display: flex;
// //   flex-direction: column;
// //   height: 100%;
// //   min-height: 0;
// //   width: 100%;
// //   overflow: hidden;
// //   background: var(--card);
// // }

// // /* TOOLBAR NEVER SCROLLS */
// // .editor-toolbar {
// //   position: relative;
// //   z-index: 50;
// //   flex: 0 0 auto;
// //   width: 100%;
// //   background: var(--card);
// //   border-bottom: 1px solid var(--border);
// // }

// // /* ONLY WRITING AREA SCROLLS */
// // .editor-writing-scroll {
// //   flex: 1 1 0;
// //   min-height: 0;
// //   min-width: 0;
// //   width: 100%;
// //   overflow-y: scroll;
// //   overflow-x: hidden;
// //   -webkit-overflow-scrolling: touch;
// //   overscroll-behavior: contain;
// //   touch-action: pan-y;
// // }

// // /* PAGE */
// // .editor-paper {
// //   width: 100%;
// //   min-height: 100%;
// //   padding: 30px 45px;
// //   background: var(--card);
// // }

// // /* TIPTAP */
// // .book-editor-content {
// //   width: 100%;
// //   min-height: 100%;
// // }

// // .book-editor-content .tiptap {
// //   min-height: 1100px;
// //   width: 100%;
// //   margin: 0;
// //   padding: 0;
// //   outline: none;
// //   overflow-wrap: anywhere;
// //   color: var(--foreground);
// //   font-family: Georgia, "Times New Roman", serif;
// //   font-size: 17px;
// //   line-height: 1.9;
// // }

// // .book-editor-content .tiptap p {
// //   margin-bottom: 1.2em;
// // }


// // /* Paragraph */

// // .tiptap-book-editor p {
// //   margin: 0 0 1.2em;
// //   text-align: left;
// // }

// // /* Heading 1 */

// // .tiptap-book-editor h1 {
// //   font-family: Arial, sans-serif;
// //   font-size: 32px;
// //   font-weight: 750;
// //   line-height: 1.3;
// //   margin: 1.4em 0 0.7em;
// //   color: #172033;
// // }

// // /* Heading 2 */

// // .tiptap-book-editor h2 {
// //   font-family: Arial, sans-serif;
// //   font-size: 25px;
// //   font-weight: 700;
// //   line-height: 1.4;
// //   margin: 1.3em 0 0.6em;
// //   color: #263449;
// // }

// // /* Heading 3 */

// // .tiptap-book-editor h3 {
// //   font-family: Arial, sans-serif;
// //   font-size: 20px;
// //   font-weight: 650;
// //   margin: 1.2em 0 0.5em;
// // }

// // /* Lists */

// // .tiptap-book-editor ul,
// // .tiptap-book-editor ol {
// //   padding-left: 2em;
// //   margin: 1em 0;
// // }

// // .tiptap-book-editor ul {
// //   list-style: disc;
// // }

// // .tiptap-book-editor ol {
// //   list-style: decimal;
// // }

// // /* Blockquote */

// // .tiptap-book-editor blockquote {
// //   border-left: 4px solid #2f644f;
// //   padding: 12px 20px;
// //   margin: 25px 0;
// //   background: #f4f8f5;
// //   color: #52645b;
// //   border-radius: 0 10px 10px 0;
// // }

// // /* Links */

// // .tiptap-book-editor a {
// //   color: #2563eb;
// //   text-decoration: underline;
// // }

// // /* Images */

// // .tiptap-book-editor img {
// //   max-width: 100%;
// //   height: auto;
// // }

// // /* =====================================
// //    IMAGE NODE
// // ===================================== */

// // .tiptap-book-editor .chapter-image-node {
// //   box-sizing: border-box;
// //   transition: box-shadow 0.15s ease;
// // }

// // .tiptap-book-editor .chapter-image-node:hover {
// //   outline: 1px solid rgba(47, 100, 79, 0.45);
// //   outline-offset: 2px;
// // }

// // .tiptap-book-editor .chapter-image-node.is-dragging {
// //   opacity: 0.85;
// //   cursor: grabbing;
// // }

// // .tiptap-book-editor .chapter-image-node__resize-handle {
// //   position: absolute;
// //   right: -6px;
// //   bottom: -6px;
// //   z-index: 15;
// //   width: 13px;
// //   height: 13px;
// //   border: 2px solid white;
// //   border-radius: 4px;
// //   background: #2f644f;
// //   cursor: nwse-resize;
// //   touch-action: none;
// // }

// // /* Image settings panel */

// // .tiptap-book-editor .chapter-image-node__panel {
// //   position: absolute;
// //   left: calc(100% + 10px);
// //   top: 0;
// //   z-index: 30;
// //   display: flex;
// //   flex-direction: column;
// //   gap: 8px;
// //   width: 160px;
// //   max-width: calc(100vw - 24px);
// //   max-height: 72vh;
// //   overflow-y: auto;
// //   padding: 10px;
// //   border: 1px solid var(--border);
// //   border-radius: 12px;
// //   background: var(--card);
// //   color: var(--foreground);
// //   box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
// //   font-size: 11px;
// // }

// // .tiptap-book-editor .chapter-image-node__panel label {
// //   display: flex;
// //   align-items: center;
// //   justify-content: space-between;
// //   gap: 4px;
// // }

// // .tiptap-book-editor .chapter-image-node__panel button,
// // .tiptap-book-editor .chapter-image-node__panel select {
// //   width: 100%;
// //   min-height: 28px;
// //   border: 1px solid var(--border);
// //   border-radius: 6px;
// //   background: var(--background);
// //   color: var(--foreground);
// //   padding: 4px;
// // }

// // .tiptap-book-editor .chapter-image-node__panel input[type="number"] {
// //   width: 60px;
// //   height: 26px;
// //   border: 1px solid var(--border);
// //   border-radius: 5px;
// //   background: var(--background);
// //   color: var(--foreground);
// //   padding: 3px;
// // }

// // .tiptap-book-editor .chapter-image-node__panel input[type="color"] {
// //   width: 30px;
// //   height: 26px;
// //   border: 1px solid var(--border);
// //   border-radius: 5px;
// //   background: var(--background);
// // }

// // .tiptap-book-editor .chapter-image-node__size {
// //   font-weight: 600;
// //   color: var(--muted-foreground);
// // }

// // /* =====================================
// //    EDITOR SCROLL AREA
// // ===================================== */

// // .editor-scroll-area {
// //   flex: 1;
// //   min-height: 0;
// //   overflow-y: auto;
// //   overflow-x: hidden;
// //   overscroll-behavior: contain;
// //   scrollbar-gutter: stable;
// // }

// // /* Scrollbar */

// // .editor-scroll-area::-webkit-scrollbar {
// //   width: 8px;
// // }

// // .editor-scroll-area::-webkit-scrollbar-thumb {
// //   background: var(--border);
// //   border-radius: 20px;
// // }

// // .editor-scroll-area::-webkit-scrollbar-track {
// //   background: transparent;
// // }

// // /* =====================================
// //    MOBILE RESPONSIVE
// // ===================================== */

// // // @media (max-width: 640px) {
// // //   .editor-paper {
// // //     padding: 16px 14px;
// // //   }

// // //   .book-editor-content .tiptap {
// // //     min-height: 1000px;
// // //     font-size: 16px;
// // //     line-height: 1.8;
// // //   }

// // //   .editor-writing-scroll {
// // //     overflow-y: auto;
// // //     -webkit-overflow-scrolling: touch;
// // //     touch-action: pan-y;
// // //   }

// // //   .editor-toolbar {
// // //     flex-shrink: 0;


// // /* DESKTOP */
// // @media (min-width: 641px) {
// //   .editor-writing-scroll {
// //     scrollbar-width: thin;
// //     scrollbar-color: var(--border) transparent;
// //   }
// // }

// // /* MOBILE */
// // @media (max-width: 640px) {
// //   .editor-paper {
// //     padding: 18px 14px;
// //   }

// //   .book-editor-content .tiptap {
// //     min-height: 1100px;
// //     font-size: 16px;
// //     line-height: 1.8;
// //   }

// //   .editor-writing-scroll {
// //     overflow-y: scroll;
// //     overflow-x: hidden;
// //     -webkit-overflow-scrolling: touch;
// //     touch-action: pan-y;
// //   }

// //   .editor-toolbar {
// //     flex-shrink: 0;
// //   }
// // }


// /* MAIN EDITOR */
// /* Main editor */
// // .rich-editor {
// //   display: flex;
// //   flex-direction: column;
// //   width: 100%;
// //   height: 100%;
// //   min-height: 0;
// //   flex: 1 1 0%;
// //   overflow: hidden;
// //   background: var(--card);
// // }

// // /* Fixed toolbar */
// // .editor-toolbar {
// //   position: relative;
// //   flex: 0 0 auto;
// //   width: 100%;
// //   z-index: 20;
// //   background: var(--card);
// //   border-bottom: 1px solid var(--border);
// // }

// // /* Only text area scrolls */
// // .editor-writing-scroll {
// //   flex: 1 1 0%;
// //   min-height: 0;
// //   overflow-y: auto;
// //   overflow-x: hidden;
// //   padding: 20px;
// //   background: #eef1f5;
// //   -webkit-overflow-scrolling: touch;
// // }

// // /* Writing page */
// // /* Full writing page */
// // .editor-paper {
// //   width: 100%;
// //   max-width: 1000px;
// //   min-height: 1800px;
// //   margin: 0 auto;
// //   padding: 50px 65px;
// //   background: white;
// //   color: #252a34;
// //   box-shadow: 0 2px 12px rgba(0,0,0,0.08);
// //   box-sizing: border-box;
// // }
// // .book-editor-content .tiptap {
// //   min-height: 1700px;
// //   outline: none;
// // }

// // /* TipTap */
// // .book-editor-content {
// //   width: 100%;
// //   min-height: 100%;
// // }

// // .book-editor-content .tiptap {
// //   min-height: 1400px;
// //   width: 100%;
// //   padding: 0;
// //   margin: 0;
// //   outline: none;
// //   font-size: 17px;
// //   line-height: 1.9;
// //   color: var(--foreground);
// // }

// // .book-editor-content .tiptap p {
// //   margin: 0 0 1.2em;
// // }

// // /* HEADINGS */
// // .book-editor-content .tiptap h1 {
// //   font-size: 32px;
// //   font-weight: 750;
// //   margin: 1.4em 0 0.7em;
// // }

// // .book-editor-content .tiptap h2 {
// //   font-size: 25px;
// //   font-weight: 700;
// //   margin: 1.3em 0 0.6em;
// // }

// // .book-editor-content .tiptap h3 {
// //   font-size: 20px;
// //   font-weight: 650;
// //   margin: 1.2em 0 0.5em;
// // }

// // /* LISTS */
// // .book-editor-content .tiptap ul,
// // .book-editor-content .tiptap ol {
// //   padding-left: 2em;
// //   margin: 1em 0;
// // }

// // .book-editor-content .tiptap ul {
// //   list-style: disc;
// // }

// // .book-editor-content .tiptap ol {
// //   list-style: decimal;
// // }

// // /* BLOCKQUOTE */
// // .book-editor-content .tiptap blockquote {
// //   border-left: 4px solid #2f644f;
// //   padding: 12px 20px;
// //   margin: 25px 0;
// //   background: #f4f8f5;
// //   border-radius: 0 10px 10px 0;
// // }

// // /* LINKS AND IMAGES */
// // .book-editor-content .tiptap a {
// //   color: #2563eb;
// //   text-decoration: underline;
// // }

// // .book-editor-content .tiptap img {
// //   max-width: 100%;
// //   height: auto;
// // }

// // /* MOBILE */
// // @media (max-width: 640px) {
// //   .editor-paper {
// //     padding: 14px 12px;
// //   }

// //   .book-editor-content .tiptap {
// //     min-height: 1100px;
// //     font-size: 16px;
// //     line-height: 1.8;
// //   }

// //   .editor-writing-scroll {
// //     overflow-y: auto;
// //     -webkit-overflow-scrolling: touch;
// //     touch-action: pan-y;
// //   }
// // } 
//     `}</style>

//   </div>
// );}







// correct coder ==============================









// "use client";

// import {
//   useEffect,
//   useRef,
//   useState,
//   type ReactNode,
//   type PointerEvent as ReactPointerEvent,
// } from "react";

// import {
//   useEditor,
//   EditorContent,
//   NodeViewWrapper,
//   ReactNodeViewRenderer,
//   type Editor,
//   type NodeViewProps,
// } from "@tiptap/react";

// import { Node } from "@tiptap/core";
// import Paragraph from "@tiptap/extension-paragraph";
// import StarterKit from "@tiptap/starter-kit";
// import { TextStyleKit } from "@tiptap/extension-text-style";
// import Highlight from "@tiptap/extension-highlight";
// import TextAlign from "@tiptap/extension-text-align";
// import Image from "@tiptap/extension-image";

// import {
//   Bold,
//   Italic,
//   Underline as UnderlineIcon,
//   Strikethrough,
//   AlignLeft,
//   AlignCenter,
//   AlignRight,
//   AlignJustify,
//   List,
//   ListOrdered,
//   Heading1,
//   Heading2,
//   Quote,
//   Undo2,
//   Redo2,
//   Link as LinkIcon,
//   Highlighter,
//   Type,
//   Minus,
//   Image as ImageIcon,
//   Upload,
//   FilePlus2,
//   RotateCcw,
// } from "lucide-react";

// type Props = {
//   content: string;
//   onChange: (content: string) => void;
//   onFocus?: () => void;
// };



// // type PageBorderSettings = {
// //   enabled: boolean;
// //   width: number;
// //   color: string;
// //   style: string;
// //   inset: number;
// // };

// // const defaultPageBorder: PageBorderSettings = {
// //   enabled: true,
// //   width: 2,
// //   color: "#111827",
// //   style: "solid",
// //   inset: 30,
// // };

// // type Props = {
// //   content: string;
// //   onChange: (content: string) => void;
// //   onFocus?: () => void;

// //   pageBorder?: PageBorderSettings;
// //   onPageBorderChange?: (settings: PageBorderSettings) => void;
// // };

// const fontFamilies = [
//   { label: "Default", value: "" },
//   { label: "Georgia", value: "Georgia, serif" },
//   { label: "Arial", value: "Arial, sans-serif" },
//   { label: "Times New Roman", value: "'Times New Roman', serif" },
//   { label: "Verdana", value: "Verdana, sans-serif" },
//   { label: "Courier New", value: "'Courier New', monospace" },
// ];

// const textColors = [
//   "#111827",
//   "#2f644f",
//   "#2563eb",
//   "#7c3aed",
//   "#dc2626",
//   "#ea580c",
//   "#ca8a04",
//   "#64748b",
// ];

// const highlightColors = [
//   "#fef08a",
//   "#bbf7d0",
//   "#bfdbfe",
//   "#fbcfe8",
//   "#fed7aa",
// ];

// function ToolButton({
//   editor,
//   active,
//   label,
//   onClick,
//   children,
// }: {
//   editor: Editor;
//   active?: boolean;
//   label: string;
//   onClick: () => void;
//   children: ReactNode;
// }) {
//   return (
//     <button
//       type="button"
//       title={label}
//       aria-label={label}
//       onClick={onClick}
//       disabled={!editor.isEditable}
//       className={`
//         flex h-9 min-w-9 items-center justify-center
//         rounded-lg transition-all duration-200
//         disabled:cursor-not-allowed disabled:opacity-40
//         ${
//           active
//             ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
//             : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
//         }
//       `}
//     >
//       {children}
//     </button>
//   );
// }

// // function ChapterImageView({
// //   node,
// //   updateAttributes,
// //   selected,
// //   editor,
// //   getPos,
// // }: NodeViewProps) {
// //   const attrs = node.attrs as Record<string, any>;

// //   const [dragging, setDragging] = useState(false);
// //   const [hovered, setHovered] = useState(false);

// //   const dragStart = useRef<{
// //     x: number;
// //     y: number;
// //     left: number;
// //     top: number;
// //   } | null>(null);

// //   const resizeStart = useRef<{
// //     x: number;
// //     y: number;
// //     width: number;
// //     height: number;
// //   } | null>(null);

// //   const imageRef = useRef<HTMLImageElement>(null);

// //   const width = String(attrs.width || "320px");
// //   const height = String(attrs.height || "auto");
// //   const [zoom, setZoom] = useState(1);
// // const [showZoom, setShowZoom] = useState(false);

// //   const rotation = Number(attrs.rotation || 0);
// //   const left = Number(attrs.offsetX || 0);
// //   const top = Number(attrs.offsetY || 0);

// //   const borderWidth = Number(attrs.borderWidth || 0);
// //   const borderColor = String(attrs.borderColor || "#111827");
// //   const borderStyle = String(attrs.borderStyle || "solid");

// //   const imageAlign = String(attrs.imageAlign || "center");

// //   const showPanel = hovered || selected || dragging;
 

// //   const pxWidth = width || "320px";
// // const pxHeight = height || "auto";

// //   // function startDrag(event: ReactPointerEvent<HTMLImageElement>) {
// //   //   if (event.button !== 0) return;

// //   //   const pos = typeof getPos === "function" ? getPos() : undefined;

// //   //   if (typeof pos === "number") {
// //   //     editor.chain().focus().setNodeSelection(pos).run();
// //   //   }

// //   //   event.preventDefault();
// //   //   event.currentTarget.setPointerCapture(event.pointerId);

// //   //   dragStart.current = {
// //   //     x: event.clientX,
// //   //     y: event.clientY,
// //   //     left,
// //   //     top,
// //   //   };

// //   //   setDragging(true);
// //   // }

// //   // function moveDrag(event: ReactPointerEvent<HTMLImageElement>) {
// //   //   if (!dragStart.current || !dragging) return;

// //   //   updateAttributes({
// //   //     offsetX: Math.round(
// //   //       dragStart.current.left +
// //   //       event.clientX -
// //   //       dragStart.current.x
// //   //     ),
// //   //     offsetY: Math.round(
// //   //       dragStart.current.top +
// //   //       event.clientY -
// //   //       dragStart.current.y
// //   //     ),
// //   //   });
// //   // }

// //   // function endDrag() {
// //   //   dragStart.current = null;
// //   //   setDragging(false);
// //   // }



// //   function startDrag(event: ReactPointerEvent<HTMLImageElement>) {
// //   if (event.button !== 0) return;

// //   const pos = typeof getPos === "function" ? getPos() : undefined;

// //   if (typeof pos === "number") {
// //     editor.chain().focus().setNodeSelection(pos).run();
// //   }

// //   event.preventDefault();
// //   event.currentTarget.setPointerCapture(event.pointerId);

// //   dragStart.current = {
// //     x: event.clientX,
// //     y: event.clientY,
// //     left,
// //     top,
// //   };

// //   setDragging(true);
// // }

// // function moveDrag(event: ReactPointerEvent<HTMLImageElement>) {
// //   if (!dragStart.current || !dragging) return;

// //   updateAttributes({
// //     offsetX: Math.round(
// //       dragStart.current.left + event.clientX - dragStart.current.x
// //     ),
// //     offsetY: Math.round(
// //       dragStart.current.top + event.clientY - dragStart.current.y
// //     ),
// //   });
// // }

// // function endDrag() {
// //   dragStart.current = null;
// //   setDragging(false);
// // }
// // //   function startResize(event: ReactPointerEvent<HTMLButtonElement>) {
// // //   event.preventDefault();
// // //   event.stopPropagation();

// // //   const rect = imageRef.current?.getBoundingClientRect();

// // //   if (!rect) return;

// // //   resizeStart.current = {
// // //     x: event.clientX,
// // //     y: event.clientY,
// // //     width: parseInt(width, 10) || rect.width,
// // //     height:
// // //       height === "auto"
// // //         ? rect.height
// // //         : parseInt(height, 10),
// // //   };

// // //   event.currentTarget.setPointerCapture(event.pointerId);
// // // }

// // // function moveResize(event: ReactPointerEvent<HTMLButtonElement>) {
// // //   if (!resizeStart.current) return;

// // //   const widthNext = Math.max(
// // //     40,
// // //     Math.round(
// // //       resizeStart.current.width +
// // //         event.clientX -
// // //         resizeStart.current.x
// // //     )
// // //   );

// // //   const heightNext = Math.max(
// // //     40,
// // //     Math.round(
// // //       resizeStart.current.height +
// // //         event.clientY -
// // //         resizeStart.current.y
// // //     )
// // //   );

// // //   updateAttributes({
// // //     width: `${widthNext}px`,
// // //     height: `${heightNext}px`,
// // //   });
// // // }

// // // function endResize() {
// // //   resizeStart.current = null;
// // // }



// // function startResize(event: ReactPointerEvent<HTMLButtonElement>) {
// //   event.preventDefault();
// //   event.stopPropagation();

// //   const rect = imageRef.current?.getBoundingClientRect();

// //   if (!rect) return;

// //   resizeStart.current = {
// //     x: event.clientX,
// //     y: event.clientY,
// //     width: rect.width,
// //     height: rect.height,
// //   };

// //   event.currentTarget.setPointerCapture(event.pointerId);
// // }

// // function moveResize(event: ReactPointerEvent<HTMLButtonElement>) {
// //   if (!resizeStart.current) return;

// //   const start = resizeStart.current;

// //   const aspectRatio = start.width / start.height;

// //   const deltaX = event.clientX - start.x;
// //   const deltaY = event.clientY - start.y;

// //   const widthNext = Math.max(
// //     40,
// //     Math.round(start.width + Math.max(deltaX, deltaY * aspectRatio))
// //   );

// //   const heightNext = Math.round(widthNext / aspectRatio);

// //   updateAttributes({
// //     width: `${widthNext}px`,
// //     height: `${heightNext}px`,
// //   });
// // }

// // function endResize() {
// //   resizeStart.current = null;
// // }

// // return (
// //   <NodeViewWrapper
// //     className={`relative block max-w-full transition-shadow ${
// //       selected ? "ring-2 ring-emerald-500 rounded-lg" : ""
// //     } ${dragging ? "cursor-grabbing" : ""}`}
// //     contentEditable={false}
// //     onMouseEnter={() => setHovered(true)}
// //     onMouseLeave={() => setHovered(false)}
// //     style={{
// //       width: pxWidth,
// //       left: `${left}px`,
// //       top: `${top}px`,
// //       margin:
// //         imageAlign === "left"
// //           ? "1.25rem auto 1.25rem 0"
// //           : imageAlign === "right"
// //           ? "1.25rem 0 1.25rem auto"
// //           : "1.25rem auto",
// //       zIndex: selected || hovered ? 50 : 1,
// //     }}
// //   >
// //     {/* IMAGE TOOLBAR */}
// //    {/* RIGHT SIDE IMAGE TOOLBAR */}
// // {showPanel && (
  
// // <div
// //   contentEditable={false}
// //   onPointerDown={(e) => e.stopPropagation()}
// //   onMouseDown={(e) => e.stopPropagation()}
// //   className="
// //     absolute left-[calc(100%+12px)] top-0
// //     z-[100] flex w-44 flex-col gap-2
// //     rounded-xl border border-gray-200
// //     bg-white p-3 text-gray-900 shadow-xl
// //     max-h-[70vh] overflow-y-auto
// //   "
// // >
// //       <div className="text-xs text-gray-500">
// //     {parseInt(width, 10)} ×{" "}
// //     {height === "auto" ? "Auto" : parseInt(height, 10)} px
// //   </div>


// //     {/* WIDTH */}
// //     <label className="flex flex-col gap-1 text-xs">
// //       Width
// //       <input
// //         type="number"
// //         min="20"
// //         value={parseInt(width, 10) || 320}
// //         onChange={(e) =>
// //           updateAttributes({
// //             width: `${Math.max(20, Number(e.target.value) || 20)}px`,
// //           })
// //         }
// //         className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900 outline-none focus:border-emerald-500"
// //       />
// //     </label>

// //     {/* HEIGHT */}
// //     <label className="flex flex-col gap-1 text-xs">
// //       Height
// //       <input
// //         type="number"
// //         min="20"
// //         placeholder="Auto"
// //         value={height === "auto" ? "" : parseInt(height, 10)}
// //         onChange={(e) =>
// //           updateAttributes({
// //             height: e.target.value
// //               ? `${Math.max(20, Number(e.target.value) || 20)}px`
// //               : "auto",
// //           })
// //         }
// //         className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900 outline-none focus:border-emerald-500"
// //       />
// //     </label>

// //     {/* BORDER */}
// //     <label className="flex flex-col gap-1 text-xs">
// //       Border Width
// //       <input
// //         type="number"
// //         min="0"
// //         max="20"
// //         value={borderWidth}
// //         onChange={(e) =>
// //           updateAttributes({
// //             borderWidth: Math.min(
// //               20,
// //               Math.max(0, Number(e.target.value) || 0)
// //             ),
// //           })
// //         }
// //         className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900"
// //       />
// //     </label>

// //     {/* BORDER COLOR */}
// //     <label className="flex items-center justify-between text-xs">
// //       Border Color
// //       <input
// //         type="color"
// //         value={borderColor}
// //         onChange={(e) =>
// //           updateAttributes({ borderColor: e.target.value })
// //         }
// //         className="h-8 w-10 cursor-pointer"
// //       />
// //     </label>

// //     {/* BORDER STYLE */}
// //     <select
// //       value={borderStyle}
// //       onChange={(e) =>
// //         updateAttributes({ borderStyle: e.target.value })
// //       }
// //       className="w-full rounded-lg border border-gray-300 bg-white p-2 text-xs text-gray-900"
// //     >
// //       <option value="solid">Solid</option>
// //       <option value="dashed">Dashed</option>
// //       <option value="dotted">Dotted</option>
// //       <option value="double">Double</option>
// //     </select>

// //     {/* ALIGNMENT */}
// //     <select
// //       value={imageAlign}
// //       onChange={(e) =>
// //         updateAttributes({ imageAlign: e.target.value })
// //       }
// //       className="w-full rounded-lg border border-gray-300 bg-white p-2 text-xs text-gray-900"
// //     >
// //       <option value="left">Align Left</option>
// //       <option value="center">Center</option>
// //       <option value="right">Align Right</option>
// //     </select>

// //     {/* ROTATION */}
// //     <div className="flex gap-2">
// //       <button
// //         type="button"
// //         onClick={() =>
// //           updateAttributes({
// //             rotation: (rotation - 90 + 360) % 360,
// //           })
// //         }
// //         className="flex-1 rounded-lg border border-gray-300 p-2 text-sm hover:bg-gray-100 hover:text-gray-900"
// //       >
// //         ↶ 90°
// //       </button>

// //       <button
// //         type="button"
// //         onClick={() =>
// //           updateAttributes({
// //             rotation: (rotation + 90) % 360,
// //           })
// //         }
// //         className="flex-1 rounded-lg border border-gray-300 p-2 text-sm hover:bg-gray-100 hover:text-gray-900"
// //       >
// //         ↷ 90°
// //       </button>
// //     </div>

// //     {/* DELETE */}
// //     <button
// //       type="button"
// //       onClick={() => {
// //         const pos =
// //           typeof getPos === "function" ? getPos() : undefined;

// //         if (typeof pos === "number") {
// //           editor.commands.deleteRange({
// //             from: pos,
// //             to: pos + node.nodeSize,
// //           });
// //         }
// //       }}
// //       className="w-full rounded-lg bg-red-50 p-2 text-xs font-semibold text-red-600 hover:bg-red-100"
// //     >
// //       Delete Image
// //     </button>
// //   </div>
// // )}

// //     {/* IMAGE */}

// //     {/* //===-====here chnage====== */}
// //    <div className="relative w-full">
// // {/* <img
// //   ref={imageRef}
// //   src={String(attrs.src || "")}
// //   alt={String(attrs.alt || "Chapter image")}
// //   draggable={false}
// //   onClick={(e) => {
// //     e.stopPropagation();
// //     setShowZoom((prev) => !prev);
// //   }}
// //   onPointerDown={startDrag}
// //   onPointerMove={moveDrag}
// //   onPointerUp={endDrag}
// //   onPointerCancel={endDrag}
// //   style={{
// //     display: "block",
// //     width: pxWidth,
// //     height: pxHeight,
// //     maxWidth: "100%",
// //     objectFit: "contain",
// //     transform: `rotate(${rotation}deg) scale(${zoom})`,
// //     transformOrigin: "center center",
// //     border:
// //       borderWidth > 0
// //         ? `${borderWidth}px ${borderStyle} ${borderColor}`
// //         : "none",
// //     cursor: dragging ? "grabbing" : "grab",
// //     userSelect: "none",
// //     touchAction: "none",
// //   }}
// // /> */}

// // <img
// //   ref={imageRef}
// //   src={String(attrs.src || "")}
// //   alt={String(attrs.alt || "Chapter image")}
// //   draggable={false}
// //   onClick={(e) => {
// //     e.stopPropagation();
// //     setShowZoom((prev) => !prev);
// //   }}
// //   onPointerDown={startDrag}
// //   onPointerMove={moveDrag}
// //   onPointerUp={endDrag}
// //   onPointerCancel={endDrag}
// //   style={{
// //     display: "block",
// //     width: "100%",
// //     height: pxHeight,
// //     objectFit: "contain",
// //     transform: `rotate(${rotation}deg) scale(${zoom})`,
// //     cursor: dragging ? "grabbing" : "grab",
// //     userSelect: "none",
// //     touchAction: "none",
// //   }}
// // />

// //   {/* Fixed Zoom Toolbar */}
// //  {showZoom && (
// //   <div
// //     contentEditable={false}
// //     onPointerDown={(e) => e.stopPropagation()}
// //     onMouseDown={(e) => e.stopPropagation()}
// //     className="absolute bottom-3 right-3 z-[999] flex items-center gap-2 rounded-xl border border-gray-200 bg-white p-2 shadow-2xl"
// //   >
   
// //     {/* // className="fixed bottom-6 right-5 z-[10000]   flex items-center gap-2  rounded-xl border border-gray-200   bg-white p-2 shadow-2xl " */}

// //     <button
// //       type="button"
// //       onClick={() => setZoom((prev) => Math.max(0.5, prev - 0.1))}
// //       className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-xl font-bold text-gray-900 hover:bg-gray-200"
// //     >
// //       −
// //     </button>

// //     <span className="min-w-12 text-center text-sm font-semibold text-gray-900">
// //       {Math.round(zoom * 100)}%
// //     </span>

// //     <button
// //       type="button"
// //       onClick={() => setZoom((prev) => Math.min(3, prev + 0.1))}
// //       className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-xl font-bold text-gray-900 hover:bg-gray-200"
// //     >
// //       +
// //     </button>

// //     <button
// //       type="button"
// //       onClick={() => setZoom(1)}
// //       className="rounded-lg px-2 py-2 text-xs font-semibold text-gray-900 hover:bg-gray-100"
// //     >
// //       Reset
// //     </button>

// //     <button
// //       type="button"
// //       onClick={() => setShowZoom(false)}
// //       className="px-2 text-gray-500 hover:text-red-500"
// //     >
// //       ✕
// //     </button>
// //   </div>
// // )}

// // </div>

// //     {/* RESIZE HANDLE */}
// //     {showPanel && (
// //       <button
// //         type="button"
// //         className="absolute -bottom-2 -right-2 z-50 h-5 w-5 cursor-se-resize rounded-full border-2 border-white bg-emerald-600 shadow-md"
// //         title="Drag to resize image"
// //         aria-label="Resize image"
// //         onPointerDown={startResize}
// //         onPointerMove={moveResize}
// //         onPointerUp={endResize}
// //         onPointerCancel={endResize}
// //       />
// //     )}
// //   </NodeViewWrapper>
// // );
// // }





// function ChapterImageView({
//   node,
//   updateAttributes,
//   selected,
//   editor,
//   getPos,
// }: NodeViewProps) {
//   const attrs = node.attrs as Record<string, any>;

//   const [dragging, setDragging] = useState(false);
//   const [hovered, setHovered] = useState(false);
//   const [zoom, setZoom] = useState(1);
//   const [showZoom, setShowZoom] = useState(false);

//   const dragStart = useRef<{
//     x: number;
//     y: number;
//     left: number;
//     top: number;
//   } | null>(null);

//   // const resizeStart = useRef<{
//   //   x: number;
//   //   y: number;
//   //   width: number;
//   //   height: number;
//   // } | null>(null);


//   const resizeStart = useRef<{
//   x: number;
//   y: number;
//   width: number;
//   height: number;
//   position: string;
// } | null>(null);
//   const imageRef = useRef<HTMLImageElement>(null);

//   // IMAGE ATTRIBUTES
//   const width = String(attrs.width || "320px");
//   const height = String(attrs.height || "auto");

//   const rotation = Number(attrs.rotation || 0);
//   const left = Number(attrs.offsetX || 0);
//   const top = Number(attrs.offsetY || 0);

//   const borderWidth = Number(attrs.borderWidth || 0);
//   const borderColor = String(attrs.borderColor || "#111827");
//   const borderStyle = String(attrs.borderStyle || "solid");

//   const imageAlign = String(attrs.imageAlign || "center");

//   const showPanel = hovered || selected || dragging;

//   const pxWidth = width;
//   const pxHeight = height;

//   // SELECT IMAGE
//   function selectImage() {
//     const pos = typeof getPos === "function" ? getPos() : undefined;

//     if (typeof pos === "number") {
//       editor.chain().focus().setNodeSelection(pos).run();
//     }
//   }

//   // DRAG IMAGE
//   function startDrag(event: ReactPointerEvent<HTMLImageElement>) {
//     if (event.button !== 0) return;

//     event.preventDefault();
//     event.stopPropagation();

//     selectImage();

//     event.currentTarget.setPointerCapture(event.pointerId);

//     dragStart.current = {
//       x: event.clientX,
//       y: event.clientY,
//       left,
//       top,
//     };

//     setDragging(true);
//   }

//   function moveDrag(event: ReactPointerEvent<HTMLImageElement>) {
//     if (!dragStart.current || !dragging) return;

//     const start = dragStart.current;

//     const newLeft = Math.round(
//       start.left + event.clientX - start.x
//     );

//     const newTop = Math.round(
//       start.top + event.clientY - start.y
//     );

//     updateAttributes({
//       offsetX: newLeft,
//       offsetY: newTop,
//     });
//   }

//   function endDrag() {
//     dragStart.current = null;
//     setDragging(false);
//   }

//   // RESIZE IMAGE
//   // function startResize(event: ReactPointerEvent<HTMLButtonElement>) {
//   //   event.preventDefault();
//   //   event.stopPropagation();

//   //   const rect = imageRef.current?.getBoundingClientRect();

//   //   if (!rect) return;

//   //   resizeStart.current = {
//   //     x: event.clientX,
//   //     y: event.clientY,
//   //     width: rect.width,
//   //     height: rect.height,
//   //   };

//   //   event.currentTarget.setPointerCapture(event.pointerId);
//   // }

//   // function moveResize(event: ReactPointerEvent<HTMLButtonElement>) {
//   //   if (!resizeStart.current) return;

//   //   const start = resizeStart.current;

//   //   const aspectRatio =
//   //     start.width / Math.max(1, start.height);

//   //   const deltaX = event.clientX - start.x;
//   //   const deltaY = event.clientY - start.y;

//   //   const widthNext = Math.max(
//   //     40,
//   //     Math.round(
//   //       start.width + Math.max(deltaX, deltaY * aspectRatio)
//   //     )
//   //   );

//   //   const heightNext = Math.max(
//   //     20,
//   //     Math.round(widthNext / aspectRatio)
//   //   );

//   //   updateAttributes({
//   //     width: `${widthNext}px`,
//   //     height: `${heightNext}px`,
//   //   });
//   // }

//   // function endResize() {
//   //   resizeStart.current = null;
//   // }




  


// function startResize(
//   event: ReactPointerEvent<HTMLButtonElement>,
//   position: string
// ) {
//   event.preventDefault();
//   event.stopPropagation();

//   const rect = imageRef.current?.getBoundingClientRect();
//   if (!rect) return;

//   resizeStart.current = {
//     x: event.clientX,
//     y: event.clientY,
//     width: rect.width,
//     height: rect.height,
//     position,
//   };

//   event.currentTarget.setPointerCapture(event.pointerId);
// }

// // function moveResize(event: ReactPointerEvent<HTMLButtonElement>) {
// //   if (!resizeStart.current) return;

// //   const start = resizeStart.current;

// //   const dx = event.clientX - start.x;
// //   const dy = event.clientY - start.y;

// //   const ratio = start.width / Math.max(1, start.height);

// //   let delta = 0;

// //   switch (start.position) {
// //     case "bottom-right":
// //       delta = (dx + dy * ratio) / (1 + ratio * ratio);
// //       break;

// //     case "top-left":
// //       delta = (-dx - dy * ratio) / (1 + ratio * ratio);
// //       break;

// //     case "top-right":
// //       delta = (dx - dy * ratio) / (1 + ratio * ratio);
// //       break;

// //     case "bottom-left":
// //       delta = (-dx + dy * ratio) / (1 + ratio * ratio);
// //       break;
// //   }

// //   const newWidth = Math.max(
// //     40,
// //     Math.min(1200, Math.round(start.width + delta))
// //   );

// //   const newHeight = Math.round(newWidth / ratio);

// //   updateAttributes({
// //     width: `${newWidth}px`,
// //     height: `${newHeight}px`,
// //   });
// // }




// function moveResize(event: ReactPointerEvent<HTMLButtonElement>) {
//   if (!resizeStart.current) return;

//   const start = resizeStart.current;

//   const dx = event.clientX - start.x;
//   const dy = event.clientY - start.y;

//   let newWidth = start.width;
//   let newHeight = start.height;

//   switch (start.position) {
//     case "bottom-right":
//       newWidth = start.width + dx;
//       newHeight = start.height + dy;
//       break;

//     case "top-left":
//       newWidth = start.width - dx;
//       newHeight = start.height - dy;
//       break;

//     case "top-right":
//       newWidth = start.width + dx;
//       newHeight = start.height - dy;
//       break;

//     case "bottom-left":
//       newWidth = start.width - dx;
//       newHeight = start.height + dy;
//       break;
//   }

//   updateAttributes({
//     width: `${Math.max(40, Math.round(newWidth))}px`,
//     height: `${Math.max(30, Math.round(newHeight))}px`,
//   });
// }




// function endResize() {
//   resizeStart.current = null;
// }


//   // ALIGNMENT: WORD-STYLE TEXT WRAPPING
//   const isLeft = imageAlign === "left";
//   const isRight = imageAlign === "right";

//   const wrapperStyle: React.CSSProperties = {
//     width: pxWidth,
//     maxWidth: "100%",

//     // Float makes following text flow around the image.
//     float: isLeft ? "left" : isRight ? "right" : "none",

//     display: "block",

//     margin: isLeft
//       ? "1.25rem 1.5rem 1rem 0"
//       : isRight
//       ? "1.25rem 0 1rem 1.5rem"
//       : "1.25rem auto",

//     // Drag offsets without removing the image from text flow.
//     transform: `translate(${left}px, ${top}px)`,

//     position: "relative",

//     zIndex: selected || hovered || dragging ? 50 : 1,
//   };

//   return (
//     <NodeViewWrapper
//       className={`relative transition-shadow ${
//         selected
//           ? "rounded-lg ring-2 ring-emerald-500"
//           : ""
//       } ${dragging ? "cursor-grabbing" : ""}`}
//       contentEditable={false}
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       style={wrapperStyle}
//     >
//       {/* IMAGE TOOLBAR */}
//       {showPanel && (
//         <div
//           contentEditable={false}
//           onPointerDown={(e) => e.stopPropagation()}
//           onMouseDown={(e) => e.stopPropagation()}
//           className="
//             absolute left-[calc(100%+12px)] top-0
//             z-[100] flex w-44 flex-col gap-2
//             rounded-xl border border-gray-200
//             bg-white p-3 text-gray-900 shadow-xl
//             max-h-[70vh] overflow-y-auto
//           "
//         >
//           <div className="text-xs text-gray-500">
//             {parseInt(width, 10)} ×{" "}
//             {height === "auto"
//               ? "Auto"
//               : parseInt(height, 10)}{" "}
//             px
//           </div>

//           {/* WIDTH */}
//           <label className="flex flex-col gap-1 text-xs">
//             Width
//             <input
//               type="number"
//               min="20"
//               value={parseInt(width, 10) || 320}
//               onChange={(e) =>
//                 updateAttributes({
//                   width: `${Math.max(
//                     20,
//                     Number(e.target.value) || 20
//                   )}px`,
//                 })
//               }
//               className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900"
//             />
//           </label>

//           {/* HEIGHT */}
//           <label className="flex flex-col gap-1 text-xs">
//             Height
//             <input
//               type="number"
//               min="20"
//               placeholder="Auto"
//               value={
//                 height === "auto"
//                   ? ""
//                   : parseInt(height, 10)
//               }
//               onChange={(e) =>
//                 updateAttributes({
//                   height: e.target.value
//                     ? `${Math.max(
//                         20,
//                         Number(e.target.value) || 20
//                       )}px`
//                     : "auto",
//                 })
//               }
//               className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900"
//             />
//           </label>

//           {/* BORDER WIDTH */}
//           <label className="flex flex-col gap-1 text-xs">
//             Border Width
//             <input
//               type="number"
//               min="0"
//               max="20"
//               value={borderWidth}
//               onChange={(e) =>
//                 updateAttributes({
//                   borderWidth: Math.min(
//                     20,
//                     Math.max(0, Number(e.target.value) || 0)
//                   ),
//                 })
//               }
//               className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900"
//             />
//           </label>

//           {/* BORDER COLOR */}
//           <label className="flex items-center justify-between text-xs">
//             Border Color
//             <input
//               type="color"
//               value={borderColor}
//               onChange={(e) =>
//                 updateAttributes({
//                   borderColor: e.target.value,
//                 })
//               }
//               className="h-8 w-10 cursor-pointer"
//             />
//           </label>

//           {/* BORDER STYLE */}
//           <select
//             value={borderStyle}
//             onChange={(e) =>
//               updateAttributes({
//                 borderStyle: e.target.value,
//               })
//             }
//             className="w-full rounded-lg border border-gray-300 bg-white p-2 text-xs text-gray-900"
//           >
//             <option value="solid">Solid</option>
//             <option value="dashed">Dashed</option>
//             <option value="dotted">Dotted</option>
//             <option value="double">Double</option>
//           </select>

//           {/* ALIGNMENT */}
//           <label className="flex flex-col gap-1 text-xs">
//             Text Wrapping
//             <select
//               value={imageAlign}
//               onChange={(e) =>
//                 updateAttributes({
//                   imageAlign: e.target.value,
//                   offsetX: 0,
//                   offsetY: 0,
//                 })
//               }
//               className="w-full rounded-lg border border-gray-300 bg-white p-2 text-xs text-gray-900"
//             >
//               <option value="left">Left - Wrap Text</option>
//               <option value="center">Center - No Wrap</option>
//               <option value="right">Right - Wrap Text</option>
//             </select>
//           </label>

//           {/* ROTATION */}
//           <div className="flex gap-2">
//             <button
//               type="button"
//               onClick={() =>
//                 updateAttributes({
//                   rotation: (rotation - 90 + 360) % 360,
//                 })
//               }
//               className="flex-1 rounded-lg border border-gray-300 p-2 text-sm hover:bg-gray-100"
//             >
//               ↶ 90°
//             </button>

//             <button
//               type="button"
//               onClick={() =>
//                 updateAttributes({
//                   rotation: (rotation + 90) % 360,
//                 })
//               }
//               className="flex-1 rounded-lg border border-gray-300 p-2 text-sm hover:bg-gray-100"
//             >
//               ↷ 90°
//             </button>
//           </div>

//           {/* DELETE */}
//           <button
//             type="button"
//             onClick={() => {
//               const pos =
//                 typeof getPos === "function"
//                   ? getPos()
//                   : undefined;

//               if (typeof pos === "number") {
//                 editor.commands.deleteRange({
//                   from: pos,
//                   to: pos + node.nodeSize,
//                 });
//               }
//             }}
//             className="w-full rounded-lg bg-red-50 p-2 text-xs font-semibold text-red-600 hover:bg-red-100"
//           >
//             Delete Image
//           </button>
//         </div>
//       )}

//       {/* IMAGE */}
//       <div className="relative w-full">
//         {/* <img
//           ref={imageRef}
//           src={String(attrs.src || "")}
//           alt={String(attrs.alt || "Chapter image")}
//           draggable={false}
//           onClick={(e) => {
//             e.stopPropagation();
//             setShowZoom((prev) => !prev);
//           }}
//           onPointerDown={startDrag}
//           onPointerMove={moveDrag}
//           onPointerUp={endDrag}
//           onPointerCancel={endDrag}
//           style={{
//             display: "block",
//             width: "100%",
//             height: pxHeight,
//             maxWidth: "100%",
//             objectFit: "contain",

//             transform: `rotate(${rotation}deg) scale(${zoom})`,
//             transformOrigin: "center center",

//             border:
//               borderWidth > 0
//                 ? `${borderWidth}px ${borderStyle} ${borderColor}`
//                 : "none",

//             cursor: dragging ? "grabbing" : "grab",
//             userSelect: "none",
//             touchAction: "none",
//           }}
//         /> */}

        

// <div
//   className="relative"
//   style={{
//     width: pxWidth,
//     height: pxHeight === "auto" ? "auto" : pxHeight,
//     maxWidth: "100%",
//   }}
// >
//   <img
//     ref={imageRef}
//     src={String(attrs.src || "")}
//     alt={String(attrs.alt || "Chapter image")}
//     draggable={false}
//     onClick={(e) => {
//       e.stopPropagation();
//       selectImage();
//     }}
//     // style={{
//     //   display: "block",
//     //   width: "100%",
//     //   height: pxHeight === "auto" ? "auto" : "100%",
//     //   maxWidth: "100%",
//     //   objectFit: "fill",
//     //   boxSizing: "border-box",
//     //   border: borderWidth > 0
//     //     ? `${borderWidth}px ${borderStyle} ${borderColor}`
//     //     : "none",
//     //   transform: `rotate(${rotation}deg)`,
//     //   userSelect: "none",
//     // }}

    
// style={{
//   display: "block",
//   width: "100%",
//   height: pxHeight === "auto" ? "auto" : "100%",
//   maxWidth: "100%",
//   objectFit: "fill",
//   boxSizing: "border-box",
//   border: borderWidth > 0
//     ? `${borderWidth}px ${borderStyle} ${borderColor}`
//     : "none",
//   transform: `rotate(${rotation}deg)`,
// }}

//   />
// </div>



//         {/* ZOOM TOOLBAR */}
//         {showZoom && (
//           <div
//             contentEditable={false}
//             onPointerDown={(e) => e.stopPropagation()}
//             onMouseDown={(e) => e.stopPropagation()}
//             className="
//               absolute bottom-3 right-3 z-[999]
//               flex items-center gap-2 rounded-xl
//               border border-gray-200 bg-white p-2 shadow-2xl
//             "
//           >
//             <button
//               type="button"
//               onClick={() =>
//                 setZoom((prev) => Math.max(0.5, prev - 0.1))
//               }
//               className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-xl font-bold text-gray-900"
//             >
//               −
//             </button>

//             <span className="min-w-12 text-center text-sm font-semibold text-gray-900">
//               {Math.round(zoom * 100)}%
//             </span>

//             <button
//               type="button"
//               onClick={() =>
//                 setZoom((prev) => Math.min(3, prev + 0.1))
//               }
//               className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-xl font-bold text-gray-900"
//             >
//               +
//             </button>

//             <button
//               type="button"
//               onClick={() => setZoom(1)}
//               className="rounded-lg px-2 py-2 text-xs font-semibold text-gray-900"
//             >
//               Reset
//             </button>

//             <button
//               type="button"
//               onClick={() => setShowZoom(false)}
//               className="px-2 text-gray-500 hover:text-red-500"
//             >
//               ✕
//             </button>
//           </div>
//         )}
//       </div>

//       {/* RESIZE HANDLE */}
//       {/* {showPanel && (
//         <button
//           type="button"
//           className="
//             absolute -bottom-2 -right-2 z-[100]
//             h-5 w-5 cursor-se-resize rounded-full
//             border-2 border-white bg-emerald-600 shadow-md
//           "
//           title="Drag to resize image"
//           aria-label="Resize image"
//           onPointerDown={startResize}
//           onPointerMove={moveResize}
//           onPointerUp={endResize}
//           onPointerCancel={endResize}
//         />
//       )} */}

      
// {/* MS WORD STYLE RESIZE HANDLES */}
// {selected && (
//   <>
//     {[
//       "top-left",
//       "top-right",
//       "bottom-left",
//       "bottom-right",
//     ].map((position) => (
//       <button
//         key={position}
//         type="button"
//         aria-label={`Resize image ${position}`}
//         onPointerDown={(e) => startResize(e, position)}
//         onPointerMove={moveResize}
//         onPointerUp={endResize}
//         onPointerCancel={endResize}
//         className={`
//           absolute z-[100] h-3 w-3
//           rounded-full border-2 border-blue-600
//           bg-white shadow-sm
//           ${
//             position === "top-left"
//               ? "-left-1.5 -top-1.5 cursor-nwse-resize"
//               : position === "top-right"
//               ? "-right-1.5 -top-1.5 cursor-nesw-resize"
//               : position === "bottom-left"
//               ? "-bottom-1.5 -left-1.5 cursor-nesw-resize"
//               : "-bottom-1.5 -right-1.5 cursor-nwse-resize"
//           }
//         `}
//       />
//     ))}
//   </>
// )}

//     </NodeViewWrapper>
//   );
// }



// export default function RichTextEditor({
//   content,
//   onChange,
//   onFocus,
// }: Props) {

//   const imageInputRef = useRef<HTMLInputElement>(null);

// const [showPageBorder, setShowPageBorder] = useState(true);
// const [pageBorderWidth, setPageBorderWidth] = useState(2);
// const [pageBorderColor, setPageBorderColor] = useState("#111827");
// const [pageBorderStyle, setPageBorderStyle] = useState("solid");
// const [pageBorderInset, setPageBorderInset] = useState(30);

// // const [showPageBorder, setShowPageBorder] = useState(true);
// // const [pageBorderWidth, setPageBorderWidth] = useState(2);
// // const [pageBorderColor, setPageBorderColor] = useState("#111827");
// // const [pageBorderStyle, setPageBorderStyle] = useState("solid");
// // const [pageBorderInset, setPageBorderInset] = useState(30);

//   // Initialize TipTap editor
//   const editor = useEditor({

//   extensions: [
//   StarterKit.configure({
//     paragraph: false,
//   }),

//   // Custom paragraph spacing
//   Paragraph.extend({
//     addAttributes() {
//       return {
//         ...this.parent?.(),

//         paragraphSpacing: {
//           default: "1em",

//           parseHTML: (element) =>
//             element.style.marginBottom || "1em",

//           renderHTML: (attributes) => ({
//             style: `margin-bottom: ${
//               attributes.paragraphSpacing || "1em"
//             }`,
//           }),
//         },
//       };
//     },
//   }),



//       // Custom image extension
//       Image.extend({
//         addAttributes() {

          
//           return {
//             ...this.parent?.(),
//             width: {
//   default: "320px",

//   parseHTML: (element) =>
//     element.style.width ||
//     (element.getAttribute("width")
//       ? `${element.getAttribute("width")}px`
//       : "320px"),

//   renderHTML: (attributes) => ({
//     width: attributes.width,
//     style: `width: ${attributes.width};`,
//   }),
// },

// height: {
//   default: "auto",

//   parseHTML: (element) =>
//     element.style.height ||
//     (element.getAttribute("height")
//       ? `${element.getAttribute("height")}px`
//       : "auto"),

//   renderHTML: (attributes) => ({
//     height: attributes.height,
//   }),
// },

//             offsetX: {
//               default: 0,
//               parseHTML: (element) =>
//                 Number(element.getAttribute("data-offset-x") || 0),

//               renderHTML: (attributes) => ({
//                 "data-offset-x": String(attributes.offsetX || 0),
//               }),
//             },

//             offsetY: {
//               default: 0,
//               parseHTML: (element) =>
//                 Number(element.getAttribute("data-offset-y") || 0),

//               renderHTML: (attributes) => ({
//                 "data-offset-y": String(attributes.offsetY || 0),
//               }),
//             },

//             borderWidth: {
//               default: 0,
//               parseHTML: (element) =>
//                 Number(element.getAttribute("data-border-width") || 0),

//               renderHTML: (attributes) => ({
//                 "data-border-width": String(
//                   attributes.borderWidth || 0
//                 ),
//               }),
//             },

//             borderColor: {
//               default: "#111827",
//               parseHTML: (element) =>
//                 element.getAttribute("data-border-color") ||
//                 "#111827",

//               renderHTML: (attributes) => ({
//                 "data-border-color":
//                   attributes.borderColor || "#111827",
//               }),
//             },

//             borderStyle: {
//               default: "solid",
//               parseHTML: (element) =>
//                 element.getAttribute("data-border-style") ||
//                 "solid",

//               renderHTML: (attributes) => ({
//                 "data-border-style":
//                   attributes.borderStyle || "solid",
//               }),
//             },

//             imageAlign: {
//               default: "center",
//               parseHTML: (element) =>
//                 element.getAttribute("data-image-align") ||
//                 "center",

//               renderHTML: (attributes) => ({
//                 "data-image-align":
//                   attributes.imageAlign || "center",
//               }),
//             },
//           };
//         },

//         // Custom React image node view
//         addNodeView() {
//           return ReactNodeViewRenderer(ChapterImageView);
//         },

//         // Save image attributes into HTML
//         renderHTML({ HTMLAttributes }) {
//           const width = String(
//             HTMLAttributes.width || "320px"
//           );

//           const height = String(
//             HTMLAttributes.height || "auto"
//           );

//           const rotation = Number(
//             HTMLAttributes["data-rotation"] || 0
//           );

//           const x = Number(
//             HTMLAttributes["data-offset-x"] || 0
//           );

//           const y = Number(
//             HTMLAttributes["data-offset-y"] || 0
//           );

//           const borderWidth = Number(
//             HTMLAttributes["data-border-width"] || 0
//           );

//           const borderColor = String(
//             HTMLAttributes["data-border-color"] || "#111827"
//           );

//           const borderStyle = String(
//             HTMLAttributes["data-border-style"] || "solid"
//           );

//           const imageAlign = String(
//             HTMLAttributes["data-image-align"] || "center"
//           );

//           const margin =
//             imageAlign === "left"
//               ? "1.25rem auto 1.25rem 0"
//               : imageAlign === "right"
//               ? "1.25rem 0 1.25rem auto"
//               : "1.25rem auto";

//           return [
//             "img",
//             {
//               ...HTMLAttributes,


//               style: `
//   width: ${width};
//   height: ${height};
//   max-width: 100%;
//   object-fit: contain;
//   position: relative;
//   left: ${x}px;
//   top: ${y}px;
//   transform: rotate(${rotation}deg);
//   margin: ${margin};
//   border: ${
//     borderWidth > 0
//       ? `${borderWidth}px ${borderStyle} ${borderColor}`
//       : "none"
//   };
//   border-radius: 0;
// `,
//             },
//           ];
//         },
//       }).configure({
//         inline: false,
//         allowBase64: true,
//       }),

//       // Font family and font size
//       TextStyleKit,

//       // Text highlighting
//       Highlight.configure({
//         multicolor: true,
//       }),

//       // Text alignment
//       TextAlign.configure({
//         types: ["heading", "paragraph"],
//       }),
//     ],

//     content: content || "<p></p>",

//     immediatelyRender: false,

//     editorProps: {
//       attributes: {
//         class:
//           "tiptap-book-editor min-h-[420px] px-8 py-8 text-base leading-8 outline-none sm:px-12 sm:py-10",
//       },
//     },

//     // Automatically update chapter content
//     onUpdate({ editor }) {
//       onChange(editor.getHTML());
//     },
//   });

//   // Update editor content when chapter changes
//   useEffect(() => {
//     if (!editor) return;

//     const currentContent = editor.getHTML();
//     const nextContent = content || "<p></p>";

//     if (currentContent !== nextContent) {
//       editor.commands.setContent(nextContent, {
//         emitUpdate: false,
//       });
//     }
//   }, [editor, content]);




//   useEffect(() => {
//   if (!editor) return;

//   const scrollToCursor = () => {
//     requestAnimationFrame(() => {
//       const scrollContainer = editor.view.dom.closest(
//         ".editor-writing-scroll"
//       );

//       if (!scrollContainer) return;

//       const selection = window.getSelection();

//       if (!selection || selection.rangeCount === 0) return;

//       const cursorRect = selection.getRangeAt(0).getBoundingClientRect();
//       const containerRect = scrollContainer.getBoundingClientRect();

//       if (
//         cursorRect.bottom > containerRect.bottom - 50 ||
//         cursorRect.top < containerRect.top + 50
//       ) {
//         const cursorPosition =
//           cursorRect.bottom -
//           containerRect.top -
//           containerRect.height +
//           70;

//         scrollContainer.scrollTop += cursorPosition;
//       }
//     });
//   };

//   editor.on("selectionUpdate", scrollToCursor);

//   return () => {
//     editor.off("selectionUpdate", scrollToCursor);
//   };
// }, [editor]);




//   // Loading editor UI
//   if (!editor) {
//     return (
//       <div className="min-h-[420px] animate-pulse rounded-2xl bg-[var(--muted)]" />
//     );
//   }
  
//   const activeEditor = editor;

//   function insertImageFromUrl() {
//   const url = window.prompt("Enter image URL", "https://");

//   if (!url || !url.trim()) return;

//   activeEditor
//     .chain()
//     .focus()
//     .setImage({
//       src: url.trim(),
//       alt: "Chapter image",
//     })
//     .run();
// }

// function handleImageUpload(file?: File) {
//   if (!file || !file.type.startsWith("image/")) return;

//   const reader = new FileReader();

//   reader.onload = () => {
//     const src = reader.result;

//     if (typeof src === "string") {
//       activeEditor
//         .chain()
//         .focus()
//         .setImage({
//           src,
//           alt: file.name || "Chapter image",
//         })
//         .run();
//     }
//   };

//   reader.readAsDataURL(file);
// }

// function addLink() {
//   const previousUrl =
//     activeEditor.getAttributes("link").href;

//   const url = window.prompt(
//     "Enter link URL",
//     previousUrl || "https://"
//   );

//   if (url === null) return;

//   if (!url.trim()) {
//     activeEditor.chain().focus().unsetLink().run();
//     return;
//   }

//   activeEditor
//     .chain()
//     .focus()
//     .extendMarkRange("link")
//     .setLink({ href: url.trim() })
//     .run();
// }

// function setFontFamily(value: string) {
//   if (!value) {
//     activeEditor
//       .chain()
//       .focus()
//       .unsetFontFamily()
//       .run();

//     return;
//   }

//   activeEditor
//     .chain()
//     .focus()
//     .setFontFamily(value)
//     .run();
// }

// function setFontSize(value: string) {
//   if (!value) {
//     activeEditor
//       .chain()
//       .focus()
//       .unsetFontSize()
//       .run();

//     return;
//   }

//   activeEditor
//     .chain()
//     .focus()
//     .setFontSize(`${value}px`)
//     .run();
// }



//   return (
// <div className="flex h-[calc(100dvh-100px)] min-h-[650px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
//  <div className="relative  z-20 shrink-0 bg-[var(--card)]">
//  <div className="flex flex-wrap items-center gap-1.5 p-3">

//         {/* Font family */}
//         <select
//           aria-label="Font family"
//           defaultValue=""
//           onChange={(e) => setFontFamily(e.target.value)}
//           className="h-9 max-w-[130px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 text-xs"
//         >
//           {fontFamilies.map((font) => (
//             <option key={font.label} value={font.value}>
//               {font.label}
//             </option>
//           ))}
//         </select>

//         {/* Font size */}
//         <select
//           aria-label="Font size"
//           defaultValue="16"
//           onChange={(e) => setFontSize(e.target.value)}
//           className="h-9 w-[70px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 text-xs"
//         >
//           {["12", "14", "16", "18", "20", "24", "28", "32", "36", "48"].map(
//             (size) => (
//               <option key={size} value={size}>
//                 {size}px
//               </option>
//             )
//           )}
//         </select>

//         {/* Paragraph spacing */}
//         <select
//           aria-label="Paragraph spacing"
//           defaultValue="1em"
//           onChange={(e) =>
//             activeEditor
//               .chain()
//               .focus()
//               .updateAttributes("paragraph", {
//                 paragraphSpacing: e.target.value,
//               })
//               .run()
//           }
//           className="h-9 max-w-[130px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 text-xs"
//         >
//           <option value="0.5em">Tight spacing</option>
//           <option value="1em">Normal spacing</option>
//           <option value="1.5em">Spacious</option>
//           <option value="2em">Extra spacing</option>
//         </select>

//         <div className="mx-1 h-6 w-px bg-[var(--border)]" />

//         {/* Bold */}
//         <ToolButton
//           editor={activeEditor}
//           label="Bold"
//           active={activeEditor.isActive("bold")}
//           onClick={() => activeEditor.chain().focus().toggleBold().run()}
//         >
//           <Bold size={17} />
//         </ToolButton>

//         {/* Italic */}
//         <ToolButton
//           editor={activeEditor}
//           label="Italic"
//           active={activeEditor.isActive("italic")}
//           onClick={() => activeEditor.chain().focus().toggleItalic().run()}
//         >
//           <Italic size={17} />
//         </ToolButton>

//         {/* Underline */}
//         <ToolButton
//           editor={activeEditor}
//           label="Underline"
//           active={activeEditor.isActive("underline")}
//           onClick={() => activeEditor.chain().focus().toggleUnderline().run()}
//         >
//           <UnderlineIcon size={17} />
//         </ToolButton>

//         {/* Strike */}
//         <ToolButton
//           editor={activeEditor}
//           label="Strikethrough"
//           active={activeEditor.isActive("strike")}
//           onClick={() => activeEditor.chain().focus().toggleStrike().run()}
//         >
//           <Strikethrough size={17} />
//         </ToolButton>

//         <div className="mx-1 h-6 w-px bg-[var(--border)]" />

//         {/* Text color */}
//         <div className="relative flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[var(--muted)]">
//           <input
//             type="color"
//             title="Text color"
//             defaultValue="#2f644f"
//             onChange={(e) =>
//               activeEditor.chain().focus().setColor(e.target.value).run()
//             }
//             className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
//           />
//           <Type size={17} />
//         </div>

//         {/* Highlight */}
//         <div className="relative flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[var(--muted)]">
//           <input
//             type="color"
//             title="Highlight color"
//             defaultValue="#fef08a"
//             onChange={(e) =>
//               activeEditor
//                 .chain()
//                 .focus()
//                 .toggleHighlight({ color: e.target.value })
//                 .run()
//             }
//             className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
//           />
//           <Highlighter size={17} />
//         </div>


//         {/* PAGE BORDER SETTINGS */}

// {/* INSIDE PAGE BORDER */}

// <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] px-3 py-3">

//   <span className="text-xs font-semibold">
//     Inside Page Border
//   </span>

//   <label className="flex items-center gap-2 text-xs">
//     <input
//       type="checkbox"
//       checked={showPageBorder}
//       onChange={(e) => setShowPageBorder(e.target.checked)}
//     />

//     {/* <input
//   type="checkbox"
//   checked={borderSettings.enabled}
//   onChange={(e) =>
//     updatePageBorder({ enabled: e.target.checked })
//   }
// /> */}
//     Enable
//   </label>

//   <select
//     value={pageBorderWidth}
//     onChange={(e) => setPageBorderWidth(Number(e.target.value))}
//     className="h-9 rounded-lg border px-2 text-xs"
//   >

//   {/* <select
//   value={borderSettings.width}
//   onChange={(e) =>
//     updatePageBorder({ width: Number(e.target.value) })
//   }
// > */}
//     {[1, 2, 3, 4, 5, 6].map((v) => (
//       <option key={v} value={v}>
//         {v}px
//       </option>
//     ))}
//   </select>

//   <select
//     value={pageBorderStyle}
//     onChange={(e) => setPageBorderStyle(e.target.value)}
//     className="h-9 rounded-lg border px-2 text-xs"
//   >

//   {/* <select
//   value={borderSettings.style}
//   onChange={(e) =>
//     updatePageBorder({ style: e.target.value })
//   }
// > */}
//     <option value="solid">Solid</option>
//     <option value="dashed">Dashed</option>
//     <option value="dotted">Dotted</option>
//     <option value="double">Double</option>
//   </select>

//   <input
//     type="color"
//     value={pageBorderColor}
//     onChange={(e) => setPageBorderColor(e.target.value)}
//     className="h-9 w-10 cursor-pointer"
//   />

//   {/* <input
//   type="color"
//   value={borderSettings.color}
//   onChange={(e) =>
//     updatePageBorder({ color: e.target.value })
//   }
// /> */}

//   <label className="flex items-center gap-2 text-xs">
//     Inset
//     <input
//       type="number"
//       min="5"
//       max="100"
//       value={pageBorderInset}
//       onChange={(e) =>
//         setPageBorderInset(
//           Math.min(100, Math.max(5, Number(e.target.value) || 5))
//         )
//       }
//       className="w-16 rounded-lg border p-2"
//     />

//     {/* <input
//   type="number"
//   value={borderSettings.inset}
//   onChange={(e) =>
//     updatePageBorder({
//       inset: Math.min(
//         100,
//         Math.max(5, Number(e.target.value) || 5)
//       ),
//     })
//   }
// /> */}
//     px
//   </label>

// </div>

//       </div>
//       <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--border)] px-3 py-2">

//         {/* Heading 1 */}
//         <ToolButton
//           editor={activeEditor}
//           label="Heading 1"
//           active={activeEditor.isActive("heading", { level: 1 })}
//           onClick={() =>
//             activeEditor.chain().focus().toggleHeading({ level: 1 }).run()
//           }
//         >
//           <Heading1 size={18} />
//         </ToolButton>

//         {/* Heading 2 */}
//         <ToolButton
//           editor={activeEditor}
//           label="Heading 2"
//           active={activeEditor.isActive("heading", { level: 2 })}
//           onClick={() =>
//             activeEditor.chain().focus().toggleHeading({ level: 2 }).run()
//           }
//         >
//           <Heading2 size={18} />
//         </ToolButton>

//         {/* Bullet list */}
//         <ToolButton
//           editor={activeEditor}
//           label="Bullet list"
//           active={activeEditor.isActive("bulletList")}
//           onClick={() =>
//             activeEditor.chain().focus().toggleBulletList().run()
//           }
//         >
//           <List size={18} />
//         </ToolButton>

//         {/* Numbered list */}
//         <ToolButton
//           editor={activeEditor}
//           label="Numbered list"
//           active={activeEditor.isActive("orderedList")}
//           onClick={() =>
//             activeEditor.chain().focus().toggleOrderedList().run()
//           }
//         >
//           <ListOrdered size={18} />
//         </ToolButton>

//         {/* Blockquote */}
//         <ToolButton
//           editor={activeEditor}
//           label="Blockquote"
//           active={activeEditor.isActive("blockquote")}
//           onClick={() =>
//             activeEditor.chain().focus().toggleBlockquote().run()
//           }
//         >
//           <Quote size={17} />
//         </ToolButton>

//         {/* Link */}
//         <ToolButton
//           editor={activeEditor}
//           label="Insert link"
//           active={activeEditor.isActive("link")}
//           onClick={addLink}
//         >
//           <LinkIcon size={17} />
//         </ToolButton>

//         {/* Image URL */}
//         <ToolButton
//           editor={activeEditor}
//           label="Insert image from URL"
//           onClick={insertImageFromUrl}
//         >
//           <ImageIcon size={17} />
//         </ToolButton>

//         {/* Upload image */}
//         <ToolButton
//           editor={activeEditor}
//           label="Upload image"
//           onClick={() => imageInputRef.current?.click()}
//         >
//           <Upload size={17} />
//         </ToolButton>

//         <input
//           ref={imageInputRef}
//           type="file"
//           accept="image/*"
//           className="hidden"
//           onChange={(e) => {
//             handleImageUpload(e.target.files?.[0]);
//             e.currentTarget.value = "";
//           }}
//         />

//         {/* Page break */}
//         <ToolButton
//           editor={activeEditor}
//           label="Insert page break"
//           onClick={() =>
//             activeEditor.chain().focus().setHorizontalRule().run()
//           }
//         >
//           <FilePlus2 size={17} />
//         </ToolButton>

//         {/* Horizontal line */}
//         <ToolButton
//           editor={activeEditor}
//           label="Horizontal line"
//           onClick={() =>
//             activeEditor.chain().focus().setHorizontalRule().run()
//           }
//         >
//           <Minus size={17} />
//         </ToolButton>

//       </div>
//         <div className="flex items-center justify-between border-t border-[var(--border)] px-3 py-2">

//         <div className="flex items-center gap-1">

//           {[
//             { label: "Align left", value: "left", Icon: AlignLeft },
//             { label: "Align center", value: "center", Icon: AlignCenter },
//             { label: "Align right", value: "right", Icon: AlignRight },
//             { label: "Justify", value: "justify", Icon: AlignJustify },
//           ].map(({ label, value, Icon }) => (
//             <ToolButton
//               key={value}
//               editor={activeEditor}
//               label={label}
//               active={activeEditor.isActive("paragraph", {
//                 textAlign: value,
//               })}
//               onClick={() =>
//                 activeEditor.chain().focus().setTextAlign(value).run()
//               }
//             >
//               <Icon size={17} />
//             </ToolButton>
//           ))}

//         </div>

//         <div className="flex items-center gap-1">

//           <ToolButton
//             editor={activeEditor}
//             label="Undo"
//             onClick={() => activeEditor.chain().focus().undo().run()}
//           >
//             <Undo2 size={17} />
//           </ToolButton>

//           <ToolButton
//             editor={activeEditor}
//             label="Redo"
//             onClick={() => activeEditor.chain().focus().redo().run()}
//           >
//             <Redo2 size={17} />
//           </ToolButton>

//         </div>

//       </div>
//             <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] px-3 py-3">

//         <span className="text-xs font-semibold text-[var(--muted-foreground)]">
//           Text
//         </span>

//         {textColors.map((color) => (
//           <button
//             key={color}
//             type="button"
//             title={`Text color ${color}`}
//             onClick={() =>
//               activeEditor.chain().focus().setColor(color).run()
//             }
//             className="h-5 w-5 rounded-full border border-black/10 transition hover:scale-125"
//             style={{ backgroundColor: color }}
//           />
//         ))}

//         <button
//           type="button"
//           onClick={() =>
//             activeEditor.chain().focus().unsetColor().run()
//           }
//           className="text-xs text-[var(--muted-foreground)] underline"
//         >
//           Reset
//         </button>

//         <div className="h-5 w-px bg-[var(--border)]" />

//         <span className="text-xs font-semibold text-[var(--muted-foreground)]">
//           Highlight
//         </span>

//         {highlightColors.map((color) => (
//           <button
//             key={color}
//             type="button"
//             title={`Highlight ${color}`}
//             onClick={() =>
//               activeEditor
//                 .chain()
//                 .focus()
//                 .toggleHighlight({ color })
//                 .run()
//             }
//             className="h-5 w-5 rounded-full border border-black/10 transition hover:scale-125"
//             style={{ backgroundColor: color }}
//           />
//         ))}

//       </div>

//     </div>
// <div className="min-h-0 flex-1  overflow-y-auto overscroll-contain bg-[var(--muted)]/40 p-2 sm:p-4">

// {/* <div
//   className="
//     relative
//     mx-auto
//     min-h-[1100px]
//     w-full
//     max-w-[850px]
//     bg-white
//     px-8 pt-8 pb-10
//     text-[#252a34]
//     shadow-md
//     sm:min-h-[1400px]
//     sm:px-12 sm:pt-10 sm:pb-14
//     lg:min-h-[1600px]
//   "
//   style={{
//     border: showPageBorder
//       ? `${pageBorderWidth}px ${pageBorderStyle} ${pageBorderColor}`
//       : "none",
//     boxSizing: "border-box",
//   }}
// > */}

// <div
//   className="
//     relative
//     mx-auto
//     min-h-[1000px]
//     w-full
//     max-w-[850px]
//     bg-white
//     text-[#252a34]
//     shadow-md
//     sm:min-h-[1400px]
//     lg:min-h-[1600px]
//   "
// >

//   {/* className="relative mx-auto w-full max-w-[794px] min-h-[1123px] bg-white shadow-md" */}
//   {/* INSIDE PAGE BORDER */}

//    {showPageBorder && (
//     <div
//       className="pointer-events-none absolute z-10"
//       style={{
//         top: `${pageBorderInset}px`,
//         left: `${pageBorderInset}px`,
//         right: `${pageBorderInset}px`,
//         bottom: `${pageBorderInset}px`,
//         border: `${pageBorderWidth}px ${pageBorderStyle} ${pageBorderColor}`,
//       }}
//     />
//   )}
//         <EditorContent
//   editor={activeEditor}
//   onFocus={() => onFocus?.()}
//   className="

//    relative z-20 w-full
//       [&_.tiptap]:min-h-[1050px]
//       [&_.tiptap]:w-full
//       [&_.tiptap]:outline-none
//       [&_.tiptap]:break-words
//       [&_.tiptap]:font-serif
//       [&_.tiptap]:text-[17px]
//       [&_.tiptap]:leading-[1.9]
//       [&_.tiptap]:text-[#252a34]
//       [&_.tiptap]:px-12
//       [&_.tiptap]:py-12
//       [&_.tiptap]:pt-10
//       [&_.tiptap_p]:mb-5
//       [&_.tiptap_img]:max-w-full
//       [&_.tiptap_img]:h-auto





//     w-full
//     [&_.tiptap]:min-h-[1050px]
//     [&_.tiptap]:w-full
//     [&_.tiptap]:outline-none
//     [&_.tiptap]:break-words
//     [&_.tiptap]:font-serif
//     [&_.tiptap]:text-[17px]
//     [&_.tiptap]:leading-[1.9]
//     [&_.tiptap]:text-[#252a34]

//     [&_.tiptap_p]:mb-5

//     [&_.tiptap_h1]:mb-5
//     [&_.tiptap_h1]:mt-8
//     [&_.tiptap_h1]:text-[32px]
//     [&_.tiptap_h1]:font-bold

//     [&_.tiptap_h2]:mb-4
//     [&_.tiptap_h2]:mt-7
//     [&_.tiptap_h2]:text-[25px]
//     [&_.tiptap_h2]:font-bold

//     [&_.tiptap_h3]:mb-3
//     [&_.tiptap_h3]:mt-6
//     [&_.tiptap_h3]:text-xl
//     [&_.tiptap_h3]:font-semibold

//     [&_.tiptap_ul]:list-disc
//     [&_.tiptap_ul]:pl-8

//     [&_.tiptap_ol]:list-decimal
//     [&_.tiptap_ol]:pl-8

//     [&_.tiptap_img]:max-w-full
//     [&_.tiptap_img]:h-auto

//     max-sm:[&_.tiptap]:min-h-[1050px]
//     max-sm:[&_.tiptap]:text-base
//     max-sm:[&_.tiptap]:leading-[1.8]

//     [&_.tiptap]:pt-0
// [&_.tiptap]:mt-0
// [&_.tiptap_p:first-child]:mt-0
//   "
// />

//       </div>

//     </div>
//   {/* <style jsx global></style> */}

//   </div>
// );}




//======= here change than correct-================






"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
} from "react";

import {
  useEditor,
  EditorContent,
  NodeViewWrapper,
  ReactNodeViewRenderer,
  type Editor,
  type NodeViewProps,
} from "@tiptap/react";

import { Node } from "@tiptap/core";
import Paragraph from "@tiptap/extension-paragraph";
import StarterKit from "@tiptap/starter-kit";
import { TextStyleKit } from "@tiptap/extension-text-style";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";

import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  Quote,
  Undo2,
  Redo2,
  Link as LinkIcon,
  Highlighter,
  Type,
  Minus,
  Image as ImageIcon,
  Upload,
  FilePlus2,
  RotateCcw,
} from "lucide-react";


type PageBorderSettings = {
  enabled: boolean;
  width: number;
  color: string;
  style: string;
  inset: number;
};


// type Props = {
//   content: string;
//   onChange: (content: string) => void;
//   onFocus?: () => void;
// };

type Props = {
  content: string;
  onChange: (content: string) => void;
  onFocus?: () => void;

  pageBorder?: PageBorderSettings;
  onPageBorderChange?: (settings: PageBorderSettings) => void;
};


const fontFamilies = [
  { label: "Default", value: "" },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "Arial", value: "Arial, sans-serif" },
  { label: "Times New Roman", value: "'Times New Roman', serif" },
  { label: "Verdana", value: "Verdana, sans-serif" },
  { label: "Courier New", value: "'Courier New', monospace" },
];

const textColors = [
  "#111827",
  "#2f644f",
  "#2563eb",
  "#7c3aed",
  "#dc2626",
  "#ea580c",
  "#ca8a04",
  "#64748b",
];

const highlightColors = [
  "#fef08a",
  "#bbf7d0",
  "#bfdbfe",
  "#fbcfe8",
  "#fed7aa",
];

function ToolButton({
  editor,
  active,
  label,
  onClick,
  children,
}: {
  editor: Editor;
  active?: boolean;
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      disabled={!editor.isEditable}
      className={`
        flex h-9 min-w-9 items-center justify-center
        rounded-lg transition-all duration-200
        disabled:cursor-not-allowed disabled:opacity-40
        ${
          active
            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
            : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
        }
      `}
    >
      {children}
    </button>
  );
}

function ChapterImageView({
  node,
  updateAttributes,
  selected,
  editor,
  getPos,
}: NodeViewProps) {
  const attrs = node.attrs as Record<string, any>;

  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [showZoom, setShowZoom] = useState(false);

  const dragStart = useRef<{
    x: number;
    y: number;
    left: number;
    top: number;
  } | null>(null);


  const resizeStart = useRef<{
  x: number;
  y: number;
  width: number;
  height: number;
  position: string;
} | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // IMAGE ATTRIBUTES
  const width = String(attrs.width || "320px");
  const height = String(attrs.height || "auto");

  const rotation = Number(attrs.rotation || 0);
  const left = Number(attrs.offsetX || 0);
  const top = Number(attrs.offsetY || 0);

  const borderWidth = Number(attrs.borderWidth || 0);
  const borderColor = String(attrs.borderColor || "#111827");
  const borderStyle = String(attrs.borderStyle || "solid");

  const imageAlign = String(attrs.imageAlign || "center");

  const showPanel = hovered || selected || dragging;

  const pxWidth = width;
  const pxHeight = height;

  // SELECT IMAGE
  function selectImage() {
    const pos = typeof getPos === "function" ? getPos() : undefined;

    if (typeof pos === "number") {
      editor.chain().focus().setNodeSelection(pos).run();
    }
  }

  // DRAG IMAGE
  function startDrag(event: ReactPointerEvent<HTMLImageElement>) {
    if (event.button !== 0) return;

    event.preventDefault();
    event.stopPropagation();

    selectImage();

    event.currentTarget.setPointerCapture(event.pointerId);

    dragStart.current = {
      x: event.clientX,
      y: event.clientY,
      left,
      top,
    };

    setDragging(true);
  }

  function moveDrag(event: ReactPointerEvent<HTMLImageElement>) {
    if (!dragStart.current || !dragging) return;

    const start = dragStart.current;

    const newLeft = Math.round(
      start.left + event.clientX - start.x
    );

    const newTop = Math.round(
      start.top + event.clientY - start.y
    );

    updateAttributes({
      offsetX: newLeft,
      offsetY: newTop,
    });
  }

  function endDrag() {
    dragStart.current = null;
    setDragging(false);
  }
function startResize(
  event: ReactPointerEvent<HTMLButtonElement>,
  position: string
) {
  event.preventDefault();
  event.stopPropagation();

  const rect = imageRef.current?.getBoundingClientRect();
  if (!rect) return;

  resizeStart.current = {
    x: event.clientX,
    y: event.clientY,
    width: rect.width,
    height: rect.height,
    position,
  };

  event.currentTarget.setPointerCapture(event.pointerId);
}

function moveResize(event: ReactPointerEvent<HTMLButtonElement>) {
  if (!resizeStart.current) return;

  const start = resizeStart.current;

  const dx = event.clientX - start.x;
  const dy = event.clientY - start.y;

  let newWidth = start.width;
  let newHeight = start.height;

  switch (start.position) {
    case "bottom-right":
      newWidth = start.width + dx;
      newHeight = start.height + dy;
      break;

    case "top-left":
      newWidth = start.width - dx;
      newHeight = start.height - dy;
      break;

    case "top-right":
      newWidth = start.width + dx;
      newHeight = start.height - dy;
      break;

    case "bottom-left":
      newWidth = start.width - dx;
      newHeight = start.height + dy;
      break;
  }

  updateAttributes({
    width: `${Math.max(40, Math.round(newWidth))}px`,
    height: `${Math.max(30, Math.round(newHeight))}px`,
  });
}




function endResize() {
  resizeStart.current = null;
}


  // ALIGNMENT: WORD-STYLE TEXT WRAPPING
  const isLeft = imageAlign === "left";
  const isRight = imageAlign === "right";

  const wrapperStyle: React.CSSProperties = {
    width: pxWidth,
    maxWidth: "100%",

    // Float makes following text flow around the image.
    float: isLeft ? "left" : isRight ? "right" : "none",

    display: "block",

    margin: isLeft
      ? "1.25rem 1.5rem 1rem 0"
      : isRight
      ? "1.25rem 0 1rem 1.5rem"
      : "1.25rem auto",

    // Drag offsets without removing the image from text flow.
    transform: `translate(${left}px, ${top}px)`,

    position: "relative",

    zIndex: selected || hovered || dragging ? 50 : 1,
  };

  return (
    <NodeViewWrapper
      className={`relative transition-shadow ${
        selected
          ? "rounded-lg ring-2 ring-emerald-500"
          : ""
      } ${dragging ? "cursor-grabbing" : ""}`}
      contentEditable={false}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={wrapperStyle}
    >
      {/* IMAGE TOOLBAR */}
      {showPanel && (
        <div
          contentEditable={false}
          onPointerDown={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          className="
            absolute left-[calc(100%+12px)] top-0
            z-[100] flex w-44 flex-col gap-2
            rounded-xl border border-gray-200
            bg-white p-3 text-gray-900 shadow-xl
            max-h-[70vh] overflow-y-auto
          "
        >
          <div className="text-xs text-gray-500">
            {parseInt(width, 10)} ×{" "}
            {height === "auto"
              ? "Auto"
              : parseInt(height, 10)}{" "}
            px
          </div>

          {/* WIDTH */}
          <label className="flex flex-col gap-1 text-xs">
            Width
            <input
              type="number"
              min="20"
              value={parseInt(width, 10) || 320}
              onChange={(e) =>
                updateAttributes({
                  width: `${Math.max(
                    20,
                    Number(e.target.value) || 20
                  )}px`,
                })
              }
              className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900"
            />
          </label>

          {/* HEIGHT */}
          <label className="flex flex-col gap-1 text-xs">
            Height
            <input
              type="number"
              min="20"
              placeholder="Auto"
              value={
                height === "auto"
                  ? ""
                  : parseInt(height, 10)
              }
              onChange={(e) =>
                updateAttributes({
                  height: e.target.value
                    ? `${Math.max(
                        20,
                        Number(e.target.value) || 20
                      )}px`
                    : "auto",
                })
              }
              className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900"
            />
          </label>

          {/* BORDER WIDTH */}
          <label className="flex flex-col gap-1 text-xs">
            Border Width
            <input
              type="number"
              min="0"
              max="20"
              value={borderWidth}
              onChange={(e) =>
                updateAttributes({
                  borderWidth: Math.min(
                    20,
                    Math.max(0, Number(e.target.value) || 0)
                  ),
                })
              }
              className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900"
            />
          </label>

          {/* BORDER COLOR */}
          <label className="flex items-center justify-between text-xs">
            Border Color
            <input
              type="color"
              value={borderColor}
              onChange={(e) =>
                updateAttributes({
                  borderColor: e.target.value,
                })
              }
              className="h-8 w-10 cursor-pointer"
            />
          </label>

          {/* BORDER STYLE */}
          <select
            value={borderStyle}
            onChange={(e) =>
              updateAttributes({
                borderStyle: e.target.value,
              })
            }
            className="w-full rounded-lg border border-gray-300 bg-white p-2 text-xs text-gray-900"
          >
            <option value="solid">Solid</option>
            <option value="dashed">Dashed</option>
            <option value="dotted">Dotted</option>
            <option value="double">Double</option>
          </select>

          {/* ALIGNMENT */}
          <label className="flex flex-col gap-1 text-xs">
            Text Wrapping
            <select
              value={imageAlign}
              onChange={(e) =>
                updateAttributes({
                  imageAlign: e.target.value,
                  offsetX: 0,
                  offsetY: 0,
                })
              }
              className="w-full rounded-lg border border-gray-300 bg-white p-2 text-xs text-gray-900"
            >
              <option value="left">Left - Wrap Text</option>
              <option value="center">Center - No Wrap</option>
              <option value="right">Right - Wrap Text</option>
            </select>
          </label>

          {/* ROTATION */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                updateAttributes({
                  rotation: (rotation - 90 + 360) % 360,
                })
              }
              className="flex-1 rounded-lg border border-gray-300 p-2 text-sm hover:bg-gray-100"
            >
              ↶ 90°
            </button>

            <button
              type="button"
              onClick={() =>
                updateAttributes({
                  rotation: (rotation + 90) % 360,
                })
              }
              className="flex-1 rounded-lg border border-gray-300 p-2 text-sm hover:bg-gray-100"
            >
              ↷ 90°
            </button>
          </div>

          {/* DELETE */}
          <button
            type="button"
            onClick={() => {
              const pos =
                typeof getPos === "function"
                  ? getPos()
                  : undefined;

              if (typeof pos === "number") {
                editor.commands.deleteRange({
                  from: pos,
                  to: pos + node.nodeSize,
                });
              }
            }}
            className="w-full rounded-lg bg-red-50 p-2 text-xs font-semibold text-red-600 hover:bg-red-100"
          >
            Delete Image
          </button>
        </div>
      )}

      {/* IMAGE */}
      <div className="relative w-full">
       
<div
  className="relative"
  style={{
    width: pxWidth,
    height: pxHeight === "auto" ? "auto" : pxHeight,
    maxWidth: "100%",
  }}
>
  <img
    ref={imageRef}
    src={String(attrs.src || "")}
    alt={String(attrs.alt || "Chapter image")}
    draggable={false}
    onClick={(e) => {
      e.stopPropagation();
      selectImage();
    }}
  
style={{
  display: "block",
  width: "100%",
  height: pxHeight === "auto" ? "auto" : "100%",
  maxWidth: "100%",
  objectFit: "fill",
  boxSizing: "border-box",
  border: borderWidth > 0
    ? `${borderWidth}px ${borderStyle} ${borderColor}`
    : "none",
  transform: `rotate(${rotation}deg)`,
}}

  />
</div>



        {/* ZOOM TOOLBAR */}
        {showZoom && (
          <div
            contentEditable={false}
            onPointerDown={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            className="
              absolute bottom-3 right-3 z-[999]
              flex items-center gap-2 rounded-xl
              border border-gray-200 bg-white p-2 shadow-2xl
            "
          >
            <button
              type="button"
              onClick={() =>
                setZoom((prev) => Math.max(0.5, prev - 0.1))
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-xl font-bold text-gray-900"
            >
              −
            </button>

            <span className="min-w-12 text-center text-sm font-semibold text-gray-900">
              {Math.round(zoom * 100)}%
            </span>

            <button
              type="button"
              onClick={() =>
                setZoom((prev) => Math.min(3, prev + 0.1))
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-xl font-bold text-gray-900"
            >
              +
            </button>

            <button
              type="button"
              onClick={() => setZoom(1)}
              className="rounded-lg px-2 py-2 text-xs font-semibold text-gray-900"
            >
              Reset
            </button>

            <button
              type="button"
              onClick={() => setShowZoom(false)}
              className="px-2 text-gray-500 hover:text-red-500"
            >
              ✕
            </button>
          </div>
        )}
      </div>

{/* MS WORD STYLE RESIZE HANDLES */}
{selected && (
  <>
    {[
      "top-left",
      "top-right",
      "bottom-left",
      "bottom-right",
    ].map((position) => (
      <button
        key={position}
        type="button"
        aria-label={`Resize image ${position}`}
        onPointerDown={(e) => startResize(e, position)}
        onPointerMove={moveResize}
        onPointerUp={endResize}
        onPointerCancel={endResize}
        className={`
          absolute z-[100] h-3 w-3
          rounded-full border-2 border-blue-600
          bg-white shadow-sm
          ${
            position === "top-left"
              ? "-left-1.5 -top-1.5 cursor-nwse-resize"
              : position === "top-right"
              ? "-right-1.5 -top-1.5 cursor-nesw-resize"
              : position === "bottom-left"
              ? "-bottom-1.5 -left-1.5 cursor-nesw-resize"
              : "-bottom-1.5 -right-1.5 cursor-nwse-resize"
          }
        `}
      />
    ))}
  </>
)}

    </NodeViewWrapper>
  );
}



// export default function RichTextEditor({
//   content,
//   onChange,
//   onFocus,

export default function RichTextEditor({
  content,
  onChange,
  onFocus,
  pageBorder,
  onPageBorderChange,
}: Props) {

  const imageInputRef = useRef<HTMLInputElement>(null);

// const [showPageBorder, setShowPageBorder] = useState(true);
// const [pageBorderWidth, setPageBorderWidth] = useState(2);
// const [pageBorderColor, setPageBorderColor] = useState("#111827");
// const [pageBorderStyle, setPageBorderStyle] = useState("solid");
// const [pageBorderInset, setPageBorderInset] = useState(30);

const [showPageBorder, setShowPageBorder] = useState(
  pageBorder?.enabled ?? true
);

const [pageBorderWidth, setPageBorderWidth] = useState(
  pageBorder?.width ?? 2
);

const [pageBorderColor, setPageBorderColor] = useState(
  pageBorder?.color ?? "#111827"
);

const [pageBorderStyle, setPageBorderStyle] = useState(
  pageBorder?.style ?? "solid"
);

const [pageBorderInset, setPageBorderInset] = useState(
  pageBorder?.inset ?? 30
);



// Sync settings when the selected chapter or saved settings change
useEffect(() => {
  if (!pageBorder) return;

  setShowPageBorder(pageBorder.enabled);
  setPageBorderWidth(pageBorder.width);
  setPageBorderColor(pageBorder.color);
  setPageBorderStyle(pageBorder.style);
  setPageBorderInset(pageBorder.inset);
}, [pageBorder]);

// useEffect(() => {
//   onPageBorderChange?.({
//     enabled: showPageBorder,
//     width: pageBorderWidth,
//     color: pageBorderColor,
//     style: pageBorderStyle,
//     inset: pageBorderInset,
//   });
// }, [
//   showPageBorder,
//   pageBorderWidth,
//   pageBorderColor,
//   pageBorderStyle,
//   pageBorderInset,
//   onPageBorderChange,
// ]);


function updatePageBorder(
  changes: Partial<PageBorderSettings>
) {
  const updatedSettings: PageBorderSettings = {
    enabled: showPageBorder,
    width: pageBorderWidth,
    color: pageBorderColor,
    style: pageBorderStyle,
    inset: pageBorderInset,
    ...changes,
  };

  setShowPageBorder(updatedSettings.enabled);
  setPageBorderWidth(updatedSettings.width);
  setPageBorderColor(updatedSettings.color);
  setPageBorderStyle(updatedSettings.style);
  setPageBorderInset(updatedSettings.inset);

  // Send updated settings to parent immediately
  onPageBorderChange?.(updatedSettings);
}

  // Initialize TipTap editor
  const editor = useEditor({

  extensions: [
  StarterKit.configure({
    paragraph: false,
  }),

  // Custom paragraph spacing
  Paragraph.extend({
    addAttributes() {
      return {
        ...this.parent?.(),

        paragraphSpacing: {
          default: "1em",

          parseHTML: (element) =>
            element.style.marginBottom || "1em",

          renderHTML: (attributes) => ({
            style: `margin-bottom: ${
              attributes.paragraphSpacing || "1em"
            }`,
          }),
        },
      };
    },
  }),



      // Custom image extension
      Image.extend({
        addAttributes() {

          
          return {
            ...this.parent?.(),
            width: {
  default: "320px",

  parseHTML: (element) =>
    element.style.width ||
    (element.getAttribute("width")
      ? `${element.getAttribute("width")}px`
      : "320px"),

  renderHTML: (attributes) => ({
    width: attributes.width,
    style: `width: ${attributes.width};`,
  }),
},

height: {
  default: "auto",

  parseHTML: (element) =>
    element.style.height ||
    (element.getAttribute("height")
      ? `${element.getAttribute("height")}px`
      : "auto"),

  renderHTML: (attributes) => ({
    height: attributes.height,
  }),
},

            offsetX: {
              default: 0,
              parseHTML: (element) =>
                Number(element.getAttribute("data-offset-x") || 0),

              renderHTML: (attributes) => ({
                "data-offset-x": String(attributes.offsetX || 0),
              }),
            },

            offsetY: {
              default: 0,
              parseHTML: (element) =>
                Number(element.getAttribute("data-offset-y") || 0),

              renderHTML: (attributes) => ({
                "data-offset-y": String(attributes.offsetY || 0),
              }),
            },

            borderWidth: {
              default: 0,
              parseHTML: (element) =>
                Number(element.getAttribute("data-border-width") || 0),

              renderHTML: (attributes) => ({
                "data-border-width": String(
                  attributes.borderWidth || 0
                ),
              }),
            },

            borderColor: {
              default: "#111827",
              parseHTML: (element) =>
                element.getAttribute("data-border-color") ||
                "#111827",

              renderHTML: (attributes) => ({
                "data-border-color":
                  attributes.borderColor || "#111827",
              }),
            },

            borderStyle: {
              default: "solid",
              parseHTML: (element) =>
                element.getAttribute("data-border-style") ||
                "solid",

              renderHTML: (attributes) => ({
                "data-border-style":
                  attributes.borderStyle || "solid",
              }),
            },

            imageAlign: {
              default: "center",
              parseHTML: (element) =>
                element.getAttribute("data-image-align") ||
                "center",

              renderHTML: (attributes) => ({
                "data-image-align":
                  attributes.imageAlign || "center",
              }),
            },
          };
        },

        // Custom React image node view
        addNodeView() {
          return ReactNodeViewRenderer(ChapterImageView);
        },

        // Save image attributes into HTML
        renderHTML({ HTMLAttributes }) {
          const width = String(
            HTMLAttributes.width || "320px"
          );

          const height = String(
            HTMLAttributes.height || "auto"
          );

          const rotation = Number(
            HTMLAttributes["data-rotation"] || 0
          );

          const x = Number(
            HTMLAttributes["data-offset-x"] || 0
          );

          const y = Number(
            HTMLAttributes["data-offset-y"] || 0
          );

          const borderWidth = Number(
            HTMLAttributes["data-border-width"] || 0
          );

          const borderColor = String(
            HTMLAttributes["data-border-color"] || "#111827"
          );

          const borderStyle = String(
            HTMLAttributes["data-border-style"] || "solid"
          );

          const imageAlign = String(
            HTMLAttributes["data-image-align"] || "center"
          );

          const margin =
            imageAlign === "left"
              ? "1.25rem auto 1.25rem 0"
              : imageAlign === "right"
              ? "1.25rem 0 1.25rem auto"
              : "1.25rem auto";

          return [
            "img",
            {
              ...HTMLAttributes,


              style: `
  width: ${width};
  height: ${height};
  max-width: 100%;
  object-fit: contain;
  position: relative;
  left: ${x}px;
  top: ${y}px;
  transform: rotate(${rotation}deg);
  margin: ${margin};
  border: ${
    borderWidth > 0
      ? `${borderWidth}px ${borderStyle} ${borderColor}`
      : "none"
  };
  border-radius: 0;
`,
            },
          ];
        },
      }).configure({
        inline: false,
        allowBase64: true,
      }),

      // Font family and font size
      TextStyleKit,

      // Text highlighting
      Highlight.configure({
        multicolor: true,
      }),

      // Text alignment
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
    ],

    content: content || "<p></p>",

    immediatelyRender: false,

    editorProps: {
      attributes: {
        class:
          "tiptap-book-editor min-h-[420px] px-8 py-8 text-base leading-8 outline-none sm:px-12 sm:py-10",
      },
    },

    // Automatically update chapter content
    onUpdate({ editor }) {
      onChange(editor.getHTML());
    },
  });

  // Update editor content when chapter changes
  useEffect(() => {
    if (!editor) return;

    const currentContent = editor.getHTML();
    const nextContent = content || "<p></p>";

    if (currentContent !== nextContent) {
      editor.commands.setContent(nextContent, {
        emitUpdate: false,
      });
    }
  }, [editor, content]);




  useEffect(() => {
  if (!editor) return;

  const scrollToCursor = () => {
    requestAnimationFrame(() => {
      const scrollContainer = editor.view.dom.closest(
        ".editor-writing-scroll"
      );

      if (!scrollContainer) return;

      const selection = window.getSelection();

      if (!selection || selection.rangeCount === 0) return;

      const cursorRect = selection.getRangeAt(0).getBoundingClientRect();
      const containerRect = scrollContainer.getBoundingClientRect();

      if (
        cursorRect.bottom > containerRect.bottom - 50 ||
        cursorRect.top < containerRect.top + 50
      ) {
        const cursorPosition =
          cursorRect.bottom -
          containerRect.top -
          containerRect.height +
          70;

        scrollContainer.scrollTop += cursorPosition;
      }
    });
  };

  editor.on("selectionUpdate", scrollToCursor);

  return () => {
    editor.off("selectionUpdate", scrollToCursor);
  };
}, [editor]);




  // Loading editor UI
  if (!editor) {
    return (
      <div className="min-h-[420px] animate-pulse rounded-2xl bg-[var(--muted)]" />
    );
  }
  
  const activeEditor = editor;

  function insertImageFromUrl() {
  const url = window.prompt("Enter image URL", "https://");

  if (!url || !url.trim()) return;

  activeEditor
    .chain()
    .focus()
    .setImage({
      src: url.trim(),
      alt: "Chapter image",
    })
    .run();
}

function handleImageUpload(file?: File) {
  if (!file || !file.type.startsWith("image/")) return;

  const reader = new FileReader();

  reader.onload = () => {
    const src = reader.result;

    if (typeof src === "string") {
      activeEditor
        .chain()
        .focus()
        .setImage({
          src,
          alt: file.name || "Chapter image",
        })
        .run();
    }
  };

  reader.readAsDataURL(file);
}

function addLink() {
  const previousUrl =
    activeEditor.getAttributes("link").href;

  const url = window.prompt(
    "Enter link URL",
    previousUrl || "https://"
  );

  if (url === null) return;

  if (!url.trim()) {
    activeEditor.chain().focus().unsetLink().run();
    return;
  }

  activeEditor
    .chain()
    .focus()
    .extendMarkRange("link")
    .setLink({ href: url.trim() })
    .run();
}

function setFontFamily(value: string) {
  if (!value) {
    activeEditor
      .chain()
      .focus()
      .unsetFontFamily()
      .run();

    return;
  }

  activeEditor
    .chain()
    .focus()
    .setFontFamily(value)
    .run();
}

function setFontSize(value: string) {
  if (!value) {
    activeEditor
      .chain()
      .focus()
      .unsetFontSize()
      .run();

    return;
  }

  activeEditor
    .chain()
    .focus()
    .setFontSize(`${value}px`)
    .run();
}



  return (
<div className="flex h-[calc(100dvh-100px)] min-h-[650px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
 <div className="relative  z-20 shrink-0 bg-[var(--card)]">
 <div className="flex flex-wrap items-center gap-1.5 p-3">

        {/* Font family */}
        <select
          aria-label="Font family"
          defaultValue=""
          onChange={(e) => setFontFamily(e.target.value)}
          className="h-9 max-w-[130px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 text-xs"
        >
          {fontFamilies.map((font) => (
            <option key={font.label} value={font.value}>
              {font.label}
            </option>
          ))}
        </select>

        {/* Font size */}
        <select
          aria-label="Font size"
          defaultValue="16"
          onChange={(e) => setFontSize(e.target.value)}
          className="h-9 w-[70px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 text-xs"
        >
          {["12", "14", "16", "18", "20", "24", "28", "32", "36", "48"].map(
            (size) => (
              <option key={size} value={size}>
                {size}px
              </option>
            )
          )}
        </select>

        {/* Paragraph spacing */}
        <select
          aria-label="Paragraph spacing"
          defaultValue="1em"
          onChange={(e) =>
            activeEditor
              .chain()
              .focus()
              .updateAttributes("paragraph", {
                paragraphSpacing: e.target.value,
              })
              .run()
          }
          className="h-9 max-w-[130px] rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 text-xs"
        >
          <option value="0.5em">Tight spacing</option>
          <option value="1em">Normal spacing</option>
          <option value="1.5em">Spacious</option>
          <option value="2em">Extra spacing</option>
        </select>

        <div className="mx-1 h-6 w-px bg-[var(--border)]" />

        {/* Bold */}
        <ToolButton
          editor={activeEditor}
          label="Bold"
          active={activeEditor.isActive("bold")}
          onClick={() => activeEditor.chain().focus().toggleBold().run()}
        >
          <Bold size={17} />
        </ToolButton>

        {/* Italic */}
        <ToolButton
          editor={activeEditor}
          label="Italic"
          active={activeEditor.isActive("italic")}
          onClick={() => activeEditor.chain().focus().toggleItalic().run()}
        >
          <Italic size={17} />
        </ToolButton>

        {/* Underline */}
        <ToolButton
          editor={activeEditor}
          label="Underline"
          active={activeEditor.isActive("underline")}
          onClick={() => activeEditor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon size={17} />
        </ToolButton>

        {/* Strike */}
        <ToolButton
          editor={activeEditor}
          label="Strikethrough"
          active={activeEditor.isActive("strike")}
          onClick={() => activeEditor.chain().focus().toggleStrike().run()}
        >
          <Strikethrough size={17} />
        </ToolButton>

        <div className="mx-1 h-6 w-px bg-[var(--border)]" />

        {/* Text color */}
        <div className="relative flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[var(--muted)]">
          <input
            type="color"
            title="Text color"
            defaultValue="#2f644f"
            onChange={(e) =>
              activeEditor.chain().focus().setColor(e.target.value).run()
            }
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
          <Type size={17} />
        </div>

        {/* Highlight */}
        <div className="relative flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[var(--muted)]">
          <input
            type="color"
            title="Highlight color"
            defaultValue="#fef08a"
            onChange={(e) =>
              activeEditor
                .chain()
                .focus()
                .toggleHighlight({ color: e.target.value })
                .run()
            }
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
          <Highlighter size={17} />
        </div>


        {/* PAGE BORDER SETTINGS */}

{/* INSIDE PAGE BORDER */}

{/* <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] px-3 py-3">

  <span className="text-xs font-semibold">
    Inside Page Border
  </span>

  <label className="flex items-center gap-2 text-xs">
    <input
      type="checkbox"
      checked={showPageBorder}
      onChange={(e) => setShowPageBorder(e.target.checked)}
    />

    Enable
  </label>

  <select
    value={pageBorderWidth}
    onChange={(e) => setPageBorderWidth(Number(e.target.value))}
    className="h-9 rounded-lg border px-2 text-xs"
  >

    {[1, 2, 3, 4, 5, 6].map((v) => (
      <option key={v} value={v}>
        {v}px
      </option>
    ))}
  </select>

  <select
    value={pageBorderStyle}
    onChange={(e) => setPageBorderStyle(e.target.value)}
    className="h-9 rounded-lg border px-2 text-xs"
  >

    <option value="solid">Solid</option>
    <option value="dashed">Dashed</option>
    <option value="dotted">Dotted</option>
    <option value="double">Double</option>
  </select>

  <input
    type="color"
    value={pageBorderColor}
    onChange={(e) => setPageBorderColor(e.target.value)}
    className="h-9 w-10 cursor-pointer"
  />


  <label className="flex items-center gap-2 text-xs">
    Inset
    <input
      type="number"
      min="5"
      max="100"
      value={pageBorderInset}
      onChange={(e) =>
        setPageBorderInset(
          Math.min(100, Math.max(5, Number(e.target.value) || 5))
        )
      }
      className="w-16 rounded-lg border p-2"
    />

    px
  </label>

</div> */}


{/* INSIDE PAGE BORDER SETTINGS */}

<div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] px-3 py-3">

  <span className="text-xs font-semibold">
    Inside Page Border
  </span>

  {/* ENABLE */}
  <label className="flex items-center gap-2 text-xs">
    <input
      type="checkbox"
      checked={showPageBorder}
      onChange={(e) =>
        updatePageBorder({
          enabled: e.target.checked,
        })
      }
    />
    Enable
  </label>

  {/* BORDER WIDTH */}
  <select
    value={pageBorderWidth}
    onChange={(e) =>
      updatePageBorder({
        width: Number(e.target.value),
      })
    }
    className="h-9 rounded-lg border px-2 text-xs"
  >
    {[1, 2, 3, 4, 5, 6].map((v) => (
      <option key={v} value={v}>
        {v}px
      </option>
    ))}
  </select>

  {/* BORDER STYLE */}
  <select
    value={pageBorderStyle}
    onChange={(e) =>
      updatePageBorder({
        style: e.target.value,
      })
    }
    className="h-9 rounded-lg border px-2 text-xs"
  >
    <option value="solid">Solid</option>
    <option value="dashed">Dashed</option>
    <option value="dotted">Dotted</option>
    <option value="double">Double</option>
  </select>

  {/* BORDER COLOR */}
  <input
    type="color"
    value={pageBorderColor}
    onChange={(e) =>
      updatePageBorder({
        color: e.target.value,
      })
    }
    className="h-9 w-10 cursor-pointer"
  />

  {/* BORDER INSET */}
  <label className="flex items-center gap-2 text-xs">
    Inset

    <input
      type="number"
      min="5"
      max="100"
      value={pageBorderInset}
      onChange={(e) =>
        updatePageBorder({
          inset: Math.min(
            100,
            Math.max(5, Number(e.target.value) || 5)
          ),
        })
      }
      className="w-16 rounded-lg border p-2"
    />

    px
  </label>

</div>






      </div>
      <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--border)] px-3 py-2">

        {/* Heading 1 */}
        <ToolButton
          editor={activeEditor}
          label="Heading 1"
          active={activeEditor.isActive("heading", { level: 1 })}
          onClick={() =>
            activeEditor.chain().focus().toggleHeading({ level: 1 }).run()
          }
        >
          <Heading1 size={18} />
        </ToolButton>

        {/* Heading 2 */}
        <ToolButton
          editor={activeEditor}
          label="Heading 2"
          active={activeEditor.isActive("heading", { level: 2 })}
          onClick={() =>
            activeEditor.chain().focus().toggleHeading({ level: 2 }).run()
          }
        >
          <Heading2 size={18} />
        </ToolButton>

        {/* Bullet list */}
        <ToolButton
          editor={activeEditor}
          label="Bullet list"
          active={activeEditor.isActive("bulletList")}
          onClick={() =>
            activeEditor.chain().focus().toggleBulletList().run()
          }
        >
          <List size={18} />
        </ToolButton>

        {/* Numbered list */}
        <ToolButton
          editor={activeEditor}
          label="Numbered list"
          active={activeEditor.isActive("orderedList")}
          onClick={() =>
            activeEditor.chain().focus().toggleOrderedList().run()
          }
        >
          <ListOrdered size={18} />
        </ToolButton>

        {/* Blockquote */}
        <ToolButton
          editor={activeEditor}
          label="Blockquote"
          active={activeEditor.isActive("blockquote")}
          onClick={() =>
            activeEditor.chain().focus().toggleBlockquote().run()
          }
        >
          <Quote size={17} />
        </ToolButton>

        {/* Link */}
        <ToolButton
          editor={activeEditor}
          label="Insert link"
          active={activeEditor.isActive("link")}
          onClick={addLink}
        >
          <LinkIcon size={17} />
        </ToolButton>

        {/* Image URL */}
        <ToolButton
          editor={activeEditor}
          label="Insert image from URL"
          onClick={insertImageFromUrl}
        >
          <ImageIcon size={17} />
        </ToolButton>

        {/* Upload image */}
        <ToolButton
          editor={activeEditor}
          label="Upload image"
          onClick={() => imageInputRef.current?.click()}
        >
          <Upload size={17} />
        </ToolButton>

        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            handleImageUpload(e.target.files?.[0]);
            e.currentTarget.value = "";
          }}
        />

        {/* Page break */}
        <ToolButton
          editor={activeEditor}
          label="Insert page break"
          onClick={() =>
            activeEditor.chain().focus().setHorizontalRule().run()
          }
        >
          <FilePlus2 size={17} />
        </ToolButton>

        {/* Horizontal line */}
        <ToolButton
          editor={activeEditor}
          label="Horizontal line"
          onClick={() =>
            activeEditor.chain().focus().setHorizontalRule().run()
          }
        >
          <Minus size={17} />
        </ToolButton>

      </div>
        <div className="flex items-center justify-between border-t border-[var(--border)] px-3 py-2">

        <div className="flex items-center gap-1">

          {[
            { label: "Align left", value: "left", Icon: AlignLeft },
            { label: "Align center", value: "center", Icon: AlignCenter },
            { label: "Align right", value: "right", Icon: AlignRight },
            { label: "Justify", value: "justify", Icon: AlignJustify },
          ].map(({ label, value, Icon }) => (
            <ToolButton
              key={value}
              editor={activeEditor}
              label={label}
              active={activeEditor.isActive("paragraph", {
                textAlign: value,
              })}
              onClick={() =>
                activeEditor.chain().focus().setTextAlign(value).run()
              }
            >
              <Icon size={17} />
            </ToolButton>
          ))}

        </div>

        <div className="flex items-center gap-1">

          <ToolButton
            editor={activeEditor}
            label="Undo"
            onClick={() => activeEditor.chain().focus().undo().run()}
          >
            <Undo2 size={17} />
          </ToolButton>

          <ToolButton
            editor={activeEditor}
            label="Redo"
            onClick={() => activeEditor.chain().focus().redo().run()}
          >
            <Redo2 size={17} />
          </ToolButton>

        </div>

      </div>
            <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] px-3 py-3">

        <span className="text-xs font-semibold text-[var(--muted-foreground)]">
          Text
        </span>

        {textColors.map((color) => (
          <button
            key={color}
            type="button"
            title={`Text color ${color}`}
            onClick={() =>
              activeEditor.chain().focus().setColor(color).run()
            }
            className="h-5 w-5 rounded-full border border-black/10 transition hover:scale-125"
            style={{ backgroundColor: color }}
          />
        ))}

        <button
          type="button"
          onClick={() =>
            activeEditor.chain().focus().unsetColor().run()
          }
          className="text-xs text-[var(--muted-foreground)] underline"
        >
          Reset
        </button>

        <div className="h-5 w-px bg-[var(--border)]" />

        <span className="text-xs font-semibold text-[var(--muted-foreground)]">
          Highlight
        </span>

        {highlightColors.map((color) => (
          <button
            key={color}
            type="button"
            title={`Highlight ${color}`}
            onClick={() =>
              activeEditor
                .chain()
                .focus()
                .toggleHighlight({ color })
                .run()
            }
            className="h-5 w-5 rounded-full border border-black/10 transition hover:scale-125"
            style={{ backgroundColor: color }}
          />
        ))}

      </div>

    </div>
<div className="min-h-0 flex-1  overflow-y-auto overscroll-contain bg-[var(--muted)]/40 p-2 sm:p-4">

<div
  className="
    relative
    mx-auto
    min-h-[1000px]
    w-full
    max-w-[850px]
    bg-white
    text-[#252a34]
    shadow-md
    sm:min-h-[1400px]
    lg:min-h-[1600px]
  "
>

  {/* className="relative mx-auto w-full max-w-[794px] min-h-[1123px] bg-white shadow-md" */}
  {/* INSIDE PAGE BORDER */}

   {showPageBorder && (
    <div
      className="pointer-events-none absolute z-10"
      style={{
        top: `${pageBorderInset}px`,
        left: `${pageBorderInset}px`,
        right: `${pageBorderInset}px`,
        bottom: `${pageBorderInset}px`,
        border: `${pageBorderWidth}px ${pageBorderStyle} ${pageBorderColor}`,
      }}
    />
  )}
        <EditorContent
  editor={activeEditor}
  onFocus={() => onFocus?.()}
  className="

   relative z-20 w-full
      [&_.tiptap]:min-h-[1050px]
      [&_.tiptap]:w-full
      [&_.tiptap]:outline-none
      [&_.tiptap]:break-words
      [&_.tiptap]:font-serif
      [&_.tiptap]:text-[17px]
      [&_.tiptap]:leading-[1.9]
      [&_.tiptap]:text-[#252a34]
      [&_.tiptap]:px-12
      [&_.tiptap]:py-12
      [&_.tiptap]:pt-10
      [&_.tiptap_p]:mb-5
      [&_.tiptap_img]:max-w-full
      [&_.tiptap_img]:h-auto

    w-full
    [&_.tiptap]:min-h-[1050px]
    [&_.tiptap]:w-full
    [&_.tiptap]:outline-none
    [&_.tiptap]:break-words
    [&_.tiptap]:font-serif
    [&_.tiptap]:text-[17px]
    [&_.tiptap]:leading-[1.9]
    [&_.tiptap]:text-[#252a34]

    [&_.tiptap_p]:mb-5

    [&_.tiptap_h1]:mb-5
    [&_.tiptap_h1]:mt-8
    [&_.tiptap_h1]:text-[32px]
    [&_.tiptap_h1]:font-bold

    [&_.tiptap_h2]:mb-4
    [&_.tiptap_h2]:mt-7
    [&_.tiptap_h2]:text-[25px]
    [&_.tiptap_h2]:font-bold

    [&_.tiptap_h3]:mb-3
    [&_.tiptap_h3]:mt-6
    [&_.tiptap_h3]:text-xl
    [&_.tiptap_h3]:font-semibold

    [&_.tiptap_ul]:list-disc
    [&_.tiptap_ul]:pl-8

    [&_.tiptap_ol]:list-decimal
    [&_.tiptap_ol]:pl-8

    [&_.tiptap_img]:max-w-full
    [&_.tiptap_img]:h-auto

    max-sm:[&_.tiptap]:min-h-[1050px]
    max-sm:[&_.tiptap]:text-base
    max-sm:[&_.tiptap]:leading-[1.8]

    [&_.tiptap]:pt-0
[&_.tiptap]:mt-0
[&_.tiptap_p:first-child]:mt-0
  "
/>

      </div>

    </div>

  </div>
);}








// const updatedChapters = Array.isArray(body.chapters)
//   ? body.chapters.map((chapter: any, index: number) => ({
//       ...chapter,

//       pageBorder: {
//         enabled: chapter.pageBorder?.enabled ?? true,
//         width: chapter.pageBorder?.width ?? 2,
//         color: chapter.pageBorder?.color ?? "#111827",
//         style: chapter.pageBorder?.style ?? "solid",
//         inset: chapter.pageBorder?.inset ?? 30,
//       },

//       order: index + 1,
//     }))
//   : undefined;

// const updateData: Record<string, any> = {
//   updatedAt: new Date(),
// };

// if (typeof body.title === "string") {
//   updateData.title = body.title;
// }

// if (typeof body.description === "string") {
//   updateData.description = body.description;
// }

// if (updatedChapters !== undefined) {
//   updateData.chapters = updatedChapters;
//   updateData.chaptersCount = updatedChapters.length;
// }

// if (body.status === "submitted") {
//   updateData.status = "submitted";
//   updateData.submittedAt = new Date();
// }

// const result = await books.updateOne(
//   {
//     _id: new ObjectId(bookId),
//     authorId: new ObjectId(account.id),
//   },
//   {
//     $set: updateData,
//   }
// );



