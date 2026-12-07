
import { useState } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import TextAlign from '@tiptap/extension-text-align'
import {
  Bold,
  Italic,
  Strikethrough,
  Code,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Minus,
  Undo2,
  Redo2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  RemoveFormatting,
  FileText,
  ChevronDown,
} from 'lucide-react'

type ToolButtonProps = {
  icon: React.ElementType
  label: string
  active?: boolean
  disabled?: boolean
  onClick: () => void
}

const ToolButton = ({
  icon: Icon,
  label,
  active = false,
  disabled = false,
  onClick,
}: ToolButtonProps) => (
  <button
    type="button"
    title={label}
    aria-label={label}
    aria-pressed={active}
    disabled={disabled}
    onClick={onClick}
    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors
      ${active
        ? 'bg-indigo-100 text-indigo-700'
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-950'
      }
      disabled:cursor-not-allowed disabled:opacity-30`}
  >
    <Icon size={17} strokeWidth={2} />
  </button>
)

const Tiptap = () => {
  const [title, setTitle] = useState('Untitled Document')

  const editor = useEditor({
    extensions: [
      StarterKit,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
    ],
    content: `
      <h1>Welcome to your editor</h1>
      <p>
        Start writing your document here. This editor supports rich text
        formatting, headings, lists, blockquotes and much more.
      </p>
      <h2>Getting started</h2>
      <p>
        Select any text to format it using the toolbar above.
        You can also use keyboard shortcuts such as
        <strong>Ctrl + B</strong> for bold and
        <em>Ctrl + I</em> for italic.
      </p>
      <ul>
        <li>Write and format your content</li>
        <li>Create structured documents</li>
        <li>Organize information with lists</li>
      </ul>
    `,
  })

  if (!editor) return null

  const button = (
    label: string,
    icon: React.ElementType,
    action: () => void,
    active = false,
    disabled = false,
  ) => (
    <ToolButton
      label={label}
      icon={icon}
      active={active}
      disabled={disabled}
      onClick={action}
    />
  )

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Document header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
              <FileText size={21} />
            </div>

            <div className="min-w-0">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full max-w-64 truncate border-none bg-transparent text-sm font-semibold text-gray-900 outline-none"
                aria-label="Document title"
              />
              <p className="text-xs text-gray-400">Rich text document</p>
            </div>
          </div>

          <span className="text-xs text-gray-400">
            Editing document
          </span>
        </div>

        {/* Toolbar */}
        <div className="sticky top-0 z-10 border-b border-gray-200 bg-white">

          <div className="flex flex-wrap items-center gap-1 px-3 py-3">

            {/* Headings */}
            <div className="flex items-center gap-1 rounded-lg border border-gray-200 p-1">
              <select
                aria-label="Text style"
                value={
                  editor.isActive('heading', { level: 1 }) ? 'h1' :
                  editor.isActive('heading', { level: 2 }) ? 'h2' :
                  editor.isActive('heading', { level: 3 }) ? 'h3' :
                  'paragraph'
                }
                onChange={(e) => {
                  const value = e.target.value

                  if (value === 'paragraph') {
                    editor.chain().focus().setParagraph().run()
                  } else {
                    editor.chain().focus().toggleHeading({
                      level: Number(value.slice(1)) as 1 | 2 | 3,
                    }).run()
                  }
                }}
                className="h-9 cursor-pointer rounded-md border-none bg-white px-2 text-sm font-medium text-gray-700 outline-none hover:bg-gray-100"
              >
                <option value="paragraph">Paragraph</option>
                <option value="h1">Heading 1</option>
                <option value="h2">Heading 2</option>
                <option value="h3">Heading 3</option>
              </select>
            </div>

            <div className="mx-1 h-7 w-px bg-gray-200" />

            {/* Text formatting */}
            <div className="flex items-center gap-0.5">
              {button('Bold', Bold, () => editor.chain().focus().toggleBold().run(), editor.isActive('bold'))}
              {button('Italic', Italic, () => editor.chain().focus().toggleItalic().run(), editor.isActive('italic'))}
              {button('Strikethrough', Strikethrough, () => editor.chain().focus().toggleStrike().run(), editor.isActive('strike'))}
              {button('Inline code', Code, () => editor.chain().focus().toggleCode().run(), editor.isActive('code'))}
            </div>

            <div className="mx-1 h-7 w-px bg-gray-200" />

            {/* Lists */}
            <div className="flex items-center gap-0.5">
              {button('Bullet list', List, () => editor.chain().focus().toggleBulletList().run(), editor.isActive('bulletList'))}
              {button('Numbered list', ListOrdered, () => editor.chain().focus().toggleOrderedList().run(), editor.isActive('orderedList'))}
              {button('Blockquote', Quote, () => editor.chain().focus().toggleBlockquote().run(), editor.isActive('blockquote'))}
            </div>

            <div className="mx-1 h-7 w-px bg-gray-200" />

            {/* Alignment */}
            <div className="flex items-center gap-0.5">
              {button('Align left', AlignLeft, () => editor.chain().focus().setTextAlign('left').run(), editor.isActive({ textAlign: 'left' }))}
              {button('Align center', AlignCenter, () => editor.chain().focus().setTextAlign('center').run(), editor.isActive({ textAlign: 'center' }))}
              {button('Align right', AlignRight, () => editor.chain().focus().setTextAlign('right').run(), editor.isActive({ textAlign: 'right' }))}
              {button('Justify', AlignJustify, () => editor.chain().focus().setTextAlign('justify').run(), editor.isActive({ textAlign: 'justify' }))}
            </div>

            <div className="mx-1 h-7 w-px bg-gray-200" />

            {/* More formatting */}
            <div className="flex items-center gap-0.5">
              {button('Horizontal divider', Minus, () => editor.chain().focus().setHorizontalRule().run())}
              {button('Clear formatting', RemoveFormatting, () => editor.chain().focus().unsetAllMarks().clearNodes().run())}
            </div>

            <div className="mx-1 h-7 w-px bg-gray-200" />

            {/* History */}
            <div className="flex items-center gap-0.5">
              {button('Undo', Undo2, () => editor.chain().focus().undo().run(), false, !editor.can().undo())}
              {button('Redo', Redo2, () => editor.chain().focus().redo().run(), false, !editor.can().redo())}
            </div>
          </div>
        </div>

        {/* Writing area */}
        <div className="min-h-[650px] bg-white px-5 py-10 sm:px-12 sm:py-14 lg:px-20">
          <EditorContent
            editor={editor}
            className="
              min-h-[550px] outline-none
              [&_.tiptap]:min-h-[550px]
              [&_.tiptap]:text-[15px]
              [&_.tiptap]:leading-8
              [&_.tiptap]:text-gray-700
              [&_.tiptap]:outline-none
              [&_.tiptap_h1]:mb-5
              [&_.tiptap_h1]:mt-8
              [&_.tiptap_h1]:text-3xl
              [&_.tiptap_h1]:font-bold
              [&_.tiptap_h1]:tracking-tight
              [&_.tiptap_h1]:text-gray-950
              [&_.tiptap_h2]:mb-3
              [&_.tiptap_h2]:mt-7
              [&_.tiptap_h2]:text-2xl
              [&_.tiptap_h2]:font-semibold
              [&_.tiptap_h2]:text-gray-900
              [&_.tiptap_h3]:mb-2
              [&_.tiptap_h3]:mt-5
              [&_.tiptap_h3]:text-xl
              [&_.tiptap_h3]:font-semibold
              [&_.tiptap_p]:mb-4
              [&_.tiptap_ul]:my-4
              [&_.tiptap_ul]:list-disc
              [&_.tiptap_ul]:pl-7
              [&_.tiptap_ol]:my-4
              [&_.tiptap_ol]:list-decimal
              [&_.tiptap_ol]:pl-7
              [&_.tiptap_li]:my-1
              [&_.tiptap_blockquote]:my-5
              [&_.tiptap_blockquote]:border-l-4
              [&_.tiptap_blockquote]:border-indigo-300
              [&_.tiptap_blockquote]:pl-5
              [&_.tiptap_blockquote]:italic
              [&_.tiptap_blockquote]:text-gray-500
              [&_.tiptap_code]:rounded
              [&_.tiptap_code]:bg-gray-100
              [&_.tiptap_code]:px-1.5
              [&_.tiptap_code]:py-0.5
              [&_.tiptap_code]:font-mono
              [&_.tiptap_code]:text-sm
              [&_.tiptap_hr]:my-8
              [&_.tiptap_hr]:border-gray-200
              [&_.tiptap_p.is-editor-empty:first-child::before]:pointer-events-none
              [&_.tiptap_p.is-editor-empty:first-child::before]:float-left
              [&_.tiptap_p.is-editor-empty:first-child::before]:h-0
              [&_.tiptap_p.is-editor-empty:first-child::before]:text-gray-400
              [&_.tiptap_p.is-editor-empty:first-child::before]:content-['Start_writing_your_document...']
              [&_.tiptap_*::selection]:bg-indigo-100
            "
          />
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 bg-gray-50 px-5 py-3">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Editor ready
          </div>

          <div className="text-xs text-gray-400">
            {editor.storage.characterCount?.characters?.() ??
              editor.getText().length} characters
          </div>
        </div>
      </div>
    </div>
  )
}

export default Tiptap
