import { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import type { TiptapJSON } from '../types';

interface PostEditorProps {
  initialValue?: TiptapJSON | string;
  onChange: (value: TiptapJSON) => void;
}

export function PostEditor({ initialValue, onChange }: PostEditorProps) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: initialValue ?? '',
    onUpdate({ editor }) {
      const json = editor.getJSON();
      onChange(json);
    },
  });

  useEffect(() => {
    if (!editor) return;

    if (!initialValue) {
      editor.commands.clearContent();
      return;
    }

    if (typeof initialValue === 'string') {
      editor.commands.setContent(initialValue);
    } else {
      editor.commands.setContent(initialValue);
    }
  }, [editor, initialValue]);

  if (!editor) return null;

  const handleToggle = (action: () => void) => {
    action();
  };

  return (
    <div className="border rounded-lg">
      {/* 메뉴바 */}
      <div className="flex flex-wrap gap-2 border-b px-2 py-1 text-sm">
        <button
          type="button"
          onClick={() => handleToggle(() => editor.chain().focus().toggleBold().run())}
          className={`px-2 py-1 rounded ${editor.isActive('bold') ? 'bg-gray-200' : ''}`}
        >
          굵게
        </button>
        <button
          type="button"
          onClick={() => handleToggle(() => editor.chain().focus().toggleItalic().run())}
          className={`px-2 py-1 rounded ${editor.isActive('italic') ? 'bg-gray-200' : ''}`}
        >
          기울임
        </button>
        <button
          type="button"
          onClick={() => handleToggle(() => editor.chain().focus().toggleHeading({ level: 2 }).run())}
          className={`px-2 py-1 rounded ${editor.isActive('heading', { level: 2 }) ? 'bg-gray-200' : ''}`}
        >
          제목2
        </button>
        <button
          type="button"
          onClick={() => handleToggle(() => editor.chain().focus().toggleHeading({ level: 3 }).run())}
          className={`px-2 py-1 rounded ${editor.isActive('heading', { level: 3 }) ? 'bg-gray-200' : ''}`}
        >
          제목3
        </button>
        <button
          type="button"
          onClick={() => handleToggle(() => editor.chain().focus().toggleBulletList().run())}
          className={`px-2 py-1 rounded ${editor.isActive('bulletList') ? 'bg-gray-200' : ''}`}
        >
          글머리 기호
        </button>
        <button
          type="button"
          onClick={() => handleToggle(() => editor.chain().focus().toggleOrderedList().run())}
          className={`px-2 py-1 rounded ${editor.isActive('orderedList') ? 'bg-gray-200' : ''}`}
        >
          번호 매기기
        </button>

        <span className="mx-1 border-l h-5" />

        <button
          type="button"
          onClick={() => handleToggle(() => editor.chain().focus().undo().run())}
          className="px-2 py-1 rounded"
        >
          되돌리기
        </button>
        <button
          type="button"
          onClick={() => handleToggle(() => editor.chain().focus().redo().run())}
          className="px-2 py-1 rounded"
        >
          다시하기
        </button>
      </div>

      {/* 에디터 본문 */}
      <div className="px-3 py-2 min-h-[200px]">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}