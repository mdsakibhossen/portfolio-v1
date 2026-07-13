// "use client";

// import dynamic from "next/dynamic";
// import { useRef, useState } from "react";
// import "mathlive";
// import "katex/dist/katex.min.css";
// import MathRibbon from "./MathRibbon";

// const Editor = dynamic(
//   () => import("@tinymce/tinymce-react").then((mod) => mod.Editor),
//   { ssr: false },
// );

// const DEFAULT_THEME = {
//   background: "#0A0A0F",
//   surface: "#12121A",
//   border: "#26263380",
//   textPrimary: "#F5F5F7",
//   textSecondary: "#9A9AA8",
//   error: "#FF5470",
//   accent: "#00E5FF",
// };

// /**
//  * Reusable Rich Text Editor.
//  * Portable across projects — pass apiKey, uploadHandler, and theme to customize.
//  */
// export default function RichTextEditor({
//   value,
//   onChange,
//   apiKey,
//   uploadHandler,
//   error,
//   theme,
//   height = 500,
//   placeholder = "Start writing...",
// }) {
//   const mergedTheme = { ...DEFAULT_THEME, ...theme };
//   const editorRef = useRef(null);
//   const [mathRibbonOpen, setMathRibbonOpen] = useState(false);

//   if (!apiKey) {
//     console.warn(
//       "[RichTextEditor] Missing apiKey prop — get a free key at tiny.cloud",
//     );
//   }
//   if (!uploadHandler) {
//     console.warn(
//       "[RichTextEditor] Missing uploadHandler prop — image uploads will fail",
//     );
//   }

//   const setupEditor = (editor) => {
//     editorRef.current = editor;

//     editor.ui.registry.addToggleButton("mathequation", {
//       icon: "sigma",
//       text: "Equation",
//       tooltip: "Insert Equation",
//       onAction: (api) => {
//         setMathRibbonOpen((prev) => !prev);
//         api.setActive(!api.isActive());
//       },
//     });
//   };

//   return (
//     <div className="rte-wrapper">
//       <div
//         style={{
//           borderRadius: "12px",
//           border: `1px solid ${error ? mergedTheme.error : mergedTheme.border}`,
//           overflow: "hidden",
//         }}
//       >
//         <Editor
//           apiKey={apiKey}
//           value={value}
//           onEditorChange={(content) => onChange(content)}
//           init={{
//             height,
//             menubar: false,
//             skin: "oxide-dark",
//             content_css: "dark",
//             placeholder,
//             toolbar_mode: "wrap",
//             setup: setupEditor,
//             plugins: [
//               "advlist",
//               "autolink",
//               "lists",
//               "link",
//               "image",
//               "charmap",
//               "searchreplace",
//               "visualblocks",
//               "code",
//               "fullscreen",
//               "insertdatetime",
//               "media",
//               "table",
//               "wordcount",
//             ],
//             toolbar:
//               "undo redo | blocks | bold italic underline strikethrough forecolor backcolor | " +
//               "alignleft aligncenter alignright | bullist numlist outdent indent | " +
//               "link image media table | mathequation | " +
//               "removeformat fullscreen code",
//             image_advtab: true,
//             image_caption: true,
//             images_upload_handler: uploadHandler,
//             automatic_uploads: true,
//             content_style: `
//               body {
//                 font-family: Inter, sans-serif;
//                 background: ${mergedTheme.surface};
//                 color: ${mergedTheme.textPrimary};
//               }
//               .rte-math-inline { display: inline-block; }
//             `,
//           }}
//         />

//         {mathRibbonOpen && editorRef.current && (
//           <MathRibbon
//             editor={editorRef.current}
//             theme={mergedTheme}
//             onClose={() => setMathRibbonOpen(false)}
//           />
//         )}
//       </div>

//       {error?.message && (
//         <p
//           style={{
//             fontSize: "12px",
//             color: mergedTheme.error,
//             marginTop: "6px",
//           }}
//         >
//           {error.message}
//         </p>
//       )}
//     </div>
//   );
// }

"use client";

import dynamic from "next/dynamic";

const Editor = dynamic(
  () => import("@tinymce/tinymce-react").then((mod) => mod.Editor),
  { ssr: false },
);

const DEFAULT_THEME = {
  background: "#0A0A0F",
  surface: "#12121A",
  border: "#26263380",
  textPrimary: "#F5F5F7",
  textSecondary: "#9A9AA8",
  error: "#FF5470",
  accent: "#00E5FF",
};

/**
 * Reusable Rich Text Editor.
 * Portable across projects — pass apiKey, uploadHandler, and theme to customize.
 *
 * Includes real MathType + ChemType (Wiris) for equation/chemistry editing.
 *
 * @param {string} value
 * @param {(html: string) => void} onChange
 * @param {string} apiKey - TinyMCE Cloud API key (free tier: tiny.cloud)
 * @param {(blobInfo: object) => Promise<string>} uploadHandler
 * @param {object} [error]
 * @param {object} [theme]
 * @param {number} [height=500]
 * @param {string} [placeholder]
 * @param {string} [mathtypePluginPath="/tinymce-plugins/mathtype/plugin.min.js"]
 */
export default function RichTextEditor({
  value,
  onChange,
  apiKey,
  uploadHandler,
  error,
  theme,
  height = 500,
  placeholder = "Start writing...",
  mathtypePluginPath = "/tinymce-plugins/mathtype/plugin.min.js",
}) {
  const mergedTheme = { ...DEFAULT_THEME, ...theme };

  if (!apiKey) {
    console.warn(
      "[RichTextEditor] Missing apiKey prop — get a free key at tiny.cloud",
    );
  }
  if (!uploadHandler) {
    console.warn(
      "[RichTextEditor] Missing uploadHandler prop — image uploads will fail",
    );
  }

  return (
    <div className="rte-wrapper">
      <div
        style={{
          borderRadius: "12px",
          border: `1px solid ${error ? mergedTheme.error : mergedTheme.border}`,
          overflow: "hidden",
        }}
      >
        <Editor
          apiKey={apiKey}
          value={value}
          onEditorChange={(content) => onChange(content)}
          init={{
            height,
            menubar: false,
            skin: "oxide-dark",
            content_css: "dark",
            placeholder,
            toolbar_mode: "wrap",
            draggable_modal: true,
            external_plugins: {
              tiny_mce_wiris: mathtypePluginPath,
            },
            plugins: [
              "advlist",
              "autolink",
              "lists",
              "link",
              "image",
              "charmap",
              "searchreplace",
              "visualblocks",
              "code",
              "fullscreen",
              "insertdatetime",
              "media",
              "table",
              "wordcount",
            ],
            toolbar:
              "undo redo | blocks | bold italic underline strikethrough forecolor backcolor | " +
              "alignleft aligncenter alignright | bullist numlist outdent indent | " +
              "link image media table | tiny_mce_wiris_formulaEditor tiny_mce_wiris_formulaEditorChemistry | " +
              "removeformat fullscreen code",
            image_advtab: true,
            image_caption: true,
            images_upload_handler: uploadHandler,
            automatic_uploads: true,
            // content_style: `
            //     body {
            //         font-family: Inter, sans-serif;
            //         background: ${mergedTheme.surface};
            //         color: ${mergedTheme.textPrimary};
            //     }
            //     img.Wirisformula {
            //         background: #FFFFFF;
            //         border-radius: 4px;
            //         padding: 2px 4px;
            //         display: inline-block;
            //     }
            //     `,

            content_style: `
                body {
                    font-family: Inter, sans-serif;
                    background: ${mergedTheme.surface};
                    color: ${mergedTheme.textPrimary};
                }
                img.Wirisformula {
                    filter: invert(1) hue-rotate(180deg);
                    display: inline-block;
                }
                `,
          }}
        />
      </div>

      {error?.message && (
        <p
          style={{
            fontSize: "12px",
            color: mergedTheme.error,
            marginTop: "6px",
          }}
        >
          {error.message}
        </p>
      )}
    </div>
  );
}