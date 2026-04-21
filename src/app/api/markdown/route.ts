import { writeFile } from 'fs/promises';
import { NextRequest, NextResponse } from 'next/server';
import path from 'path';

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "src", "content", "markdown.md");
    const markdown = await import('fs').then((fs) =>
      fs.promises.readFile(filePath, 'utf8')
    );
    return NextResponse.json({ markdown });
  } catch (error) {
    console.error('Error reading markdown:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const { markdown } = await req.json();
    if (typeof markdown !== 'string') {
      return NextResponse.json({ error: 'Invalid markdown' }, { status: 400 });
    }
    const filePath = path.join(process.cwd(), 'content', 'markdown.md');
    await writeFile(filePath, markdown, 'utf8');
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving markdown:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
