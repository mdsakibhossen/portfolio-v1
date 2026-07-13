# Reusable Rich Text Editor

Portable TinyMCE-based editor with real MathType + ChemType (Wiris) equation/chemistry input, image editing, and color tools.

## Install (in any Next.js project)
Copy this folder into `src/components/rich-text-editor`, then:

```bash
npm install @tinymce/tinymce-react @wiris/mathtype-tinymce7
```

Get a free API key at https://tiny.cloud

### MathType/ChemType setup (required)
1. Copy the plugin into your project's public folder so it's servable at runtime:
```bash
   mkdir -p public/tinymce-plugins/mathtype
   cp node_modules/@wiris/mathtype-tinymce7/plugin.min.js public/tinymce-plugins/mathtype/plugin.min.js
```
2. Add the Wiris display script to your root layout (needed so saved equations render correctly outside the editor, e.g. on a public blog post page). In `src/app/layout.js`, right before `</body>`:
```javascript
   <script src="https://www.wiris.net/demo/plugins/app/WIRISplugins.js?viewer=image" async></script>
```

## Usage

```javascript
import { RichTextEditor, createUploadHandler } from "@/components/rich-text-editor";

<RichTextEditor
  value={content}
  onChange={setContent}
  apiKey={process.env.NEXT_PUBLIC_TINYMCE_API_KEY}
  uploadHandler={createUploadHandler("/api/admin/upload")}
  theme={{ accent: "#00E5FF" }}  // optional, overrides defaults
  error={errors.content}          // optional, react-hook-form style
/>
```

## Props
| Prop | Type | Required | Description |
|---|---|---|---|
| `value` | string | yes | Current HTML content |
| `onChange` | function | yes | Fires with updated HTML on every change |
| `apiKey` | string | yes | TinyMCE Cloud API key |
| `uploadHandler` | function | yes | Resolves to an uploaded image URL (see `createUploadHandler`) |
| `error` | object | no | react-hook-form style `{ message }` |
| `theme` | object | no | Partial override of default dark theme colors |
| `height` | number | no | Editor height in px (default 500) |
| `placeholder` | string | no | Placeholder text |
| `mathtypePluginPath` | string | no | Path to the Wiris plugin file (default `/tinymce-plugins/mathtype/plugin.min.js`) |

## Notes
- `uploadHandler` must resolve to a string image URL, and your endpoint must accept `multipart/form-data` with a `file` field, returning `{ url: "..." }`.
- MathType/ChemType equations render as images returned by Wiris's rendering service. By default this uses their public demo endpoint (`wiris.net/demo/...`), suitable for development and light usage but not guaranteed for heavy production traffic.
- For production at scale, self-host Wiris's free backend rendering service (PHP/Java/.NET/Ruby available at wiris.com) and point the display script at your own endpoint instead — no component code changes needed.
- Equation images come back dark-stroke-on-transparent by default. On dark UIs, apply this CSS globally so they stay visible:
```css
  img.Wirisformula {
    filter: invert(1) hue-rotate(180deg);
    display: inline-block;
  }
```