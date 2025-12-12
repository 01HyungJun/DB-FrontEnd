import { useCallback, useState, useEffect } from 'react';

interface PostFileUploaderProps {
  files: File[];
  onChange: (files: File[]) => void;
}

type PreviewItem = {
  file: File;
  previewUrl?: string;
};

export function PostFileUploader({ files, onChange }: PostFileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [previewItems, setPreviewItems] = useState<PreviewItem[]>([]);

  // files가 바뀔 때마다 previewUrl 생성
  useEffect(() => {
    const next: PreviewItem[] = files.map((file) => {
      if (file.type.startsWith('image/')) {
        return { file, previewUrl: URL.createObjectURL(file) };
      }
      return { file };
    });

    setPreviewItems(next);

    // cleanup: 메모리 누수 방지
    return () => {
      next.forEach((item) => {
        if (item.previewUrl) {
          URL.revokeObjectURL(item.previewUrl);
        }
      });
    };
  }, [files]);

  const handleFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) return;
      const arr = Array.from(fileList);
      onChange([...files, ...arr]);
    },
    [files, onChange],
  );

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
    e.target.value = '';
  };

  const handleRemove = (index: number) => {
    const next = files.filter((_, i) => i !== index);
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <div
        className={`border-2 border-dashed rounded-lg p-4 text-sm text-center cursor-pointer ${
          isDragging ? 'border-blue-400 bg-blue-50' : 'border-gray-300'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => {
          const input = document.getElementById('post-file-input');
          input?.click();
        }}
      >
        <p className="font-medium">파일을 이곳에 드래그 앤 드롭하거나, 클릭해서 선택하세요.</p>
        <p className="text-gray-500 mt-1">이미지 / 동영상 / 음성 파일 업로드 가능</p>
      </div>

      <input
        id="post-file-input"
        type="file"
        multiple
        className="hidden"
        onChange={handleInputChange}
      />

      {previewItems.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold">선택된 파일</p>
          <ul className="space-y-2">
            {previewItems.map((item, index) => (
              <li
                key={`${item.file.name}-${index}`}
                className="flex items-center gap-3 border rounded-lg px-3 py-2"
              >
                {item.previewUrl && (
                  <img
                    src={item.previewUrl}
                    alt={item.file.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                )}
                <div className="flex-1 text-sm">
                  <div className="font-medium">{item.file.name}</div>
                  <div className="text-xs text-gray-500">
                    {(item.file.size / 1024).toFixed(1)} KB · {item.file.type || '알 수 없는 타입'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemove(index)}
                  className="text-xs text-red-500 hover:underline"
                >
                  삭제
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
