'use client';

import { PlateEditor } from '@/components/editor/plate-editor';
import { MarkdownRenderer } from '@/components/markdown-render';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useEffect, useState } from 'react';
import { Toaster } from 'sonner';

export default function Page() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [markdown, setMarkdown] = useState('');

  console.log('Markdown state:', markdown);
  useEffect(() => {
    fetch('/api/markdown')
      .then((res) => res.json())
      .then((data) => setMarkdown(data.markdown || ''))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="h-screen w-full">
      <div className="grid h-full grid-cols-2">
        <div className="p-2">
          {!isLoading && (
            <PlateEditor markdownString={markdown} setMarkdown={setMarkdown} />
          )}
        </div>
        <div className="relative p-2">
          <Separator
            orientation="vertical"
            className="absolute top-0 left-0 h-full"
          />

          <Tabs defaultValue="html">
            <TabsList>
              <TabsTrigger value="html">Preview Html</TabsTrigger>
              <TabsTrigger value="markdown">Preview Markdown</TabsTrigger>
            </TabsList>
            <TabsContent value="markdown">
              <pre>{markdown}</pre>
            </TabsContent>
            <TabsContent value="html">
              <MarkdownRenderer markdown={markdown} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
      <Toaster />
    </div>
  );
}
