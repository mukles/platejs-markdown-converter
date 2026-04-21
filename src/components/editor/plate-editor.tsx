'use client';

import { Plate, usePlateEditor } from 'platejs/react';

import { EditorKit } from '@/components/editor/editor-kit';
import { SettingsDialog } from '@/components/editor/settings-dialog';
import { Editor, EditorContainer } from '@/components/ui/editor';
import { MarkdownPlugin } from '@platejs/markdown';
import { useRef } from 'react';


function debounce<T extends (...args: any[]) => void>(fn: T, delay: number) {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

export function PlateEditor({
  markdownString = '',
  setMarkdown,
}: {
  markdownString: string;
  setMarkdown: (markdown: string) => void;
}) {
  const editor = usePlateEditor({
    plugins: EditorKit,
    value: (editor) =>
      editor.getApi(MarkdownPlugin).markdown.deserialize(markdownString),
  });


   const debouncedSaveRef = useRef(
    debounce((markdown: string) => {
      fetch('/api/markdown', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ markdown }),
      });
    }, 500)
  );

  return (
    <Plate editor={editor} onChange={() => {
        const markdownOutput = editor.api.markdown.serialize();
        debouncedSaveRef.current(markdownOutput);
        debouncedSaveRef.current(markdownOutput);
        debounce(() => setMarkdown(markdownOutput), 500)();
      }}>
      <EditorContainer>
        <Editor variant="demo" />
      </EditorContainer>

      <SettingsDialog />
    </Plate>
  );
}
