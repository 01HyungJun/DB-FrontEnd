import { useMemo } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import type { TiptapJSON } from '../types';

interface PostContentViewerProps {
  content: string | TiptapJSON;
}

// fallback: 문자열만 있을 때 단순 문단으로 감싸기
function createFallbackDoc(text: string): TiptapJSON {
  return {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: text ? [{ type: 'text', text }] : [],
      },
    ],
  };
}

export function PostContentViewer({ content }: PostContentViewerProps) {
  const initialDoc: TiptapJSON = useMemo(() => {
    // 이미 JSON 객체인 경우
    if (typeof content === 'object' && content !== null) {
      return content as TiptapJSON;
    }

    // 문자열인 경우: JSON으로 파싱 시도
    if (typeof content === 'string') {
      try {
        const parsed = JSON.parse(content);
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
        return createFallbackDoc(content);
      } catch {
        // JSON이 아니면 그냥 plain text로 처리
        return createFallbackDoc(content);
      }
    }

    // 그 외는 빈 문서
    return createFallbackDoc('');
  }, [content]);

  const editor = useEditor({
    extensions: [StarterKit],
    content: initialDoc,
    editable: false, // 🔴 읽기 전용
  });

  if (!editor) return null;

  return (
    <div className="prose max-w-none">
      <EditorContent editor={editor} />
    </div>
  );
}
