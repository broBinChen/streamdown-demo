"use client";

import { useState, useRef } from "react";
import { Streamdown } from "streamdown";
import { createCodePlugin } from "@streamdown/code";

const codePlugin = createCodePlugin({
  themes: ["github-light", "github-light"],
});

const DEMO_MARKDOWN = `# Streamdown Demo

Streamdown 是一个专为 **AI 流式输出** 设计的 Markdown 渲染器，能够优雅地处理不完整的 Markdown 片段。

## 特性

- 🚀 **流式渲染** — 逐字输出，实时渲染
- 🎨 **代码高亮** — 基于 Shiki，支持 200+ 语言
- 📦 **插件系统** — 可扩展的插件架构
- ⚡ **高性能** — 增量更新，token 缓存

## 代码示例

\`\`\`typescript
import { Streamdown } from "streamdown";
import { code } from "@streamdown/code";

export function Chat({ content }: { content: string }) {
  return (
    <Streamdown plugins={{ code }}>
      {content}
    </Streamdown>
  );
}
\`\`\`

\`\`\`python
def fibonacci(n: int) -> list[int]:
    """Generate Fibonacci sequence up to n numbers."""
    if n <= 0:
        return []
    sequence = [0, 1]
    while len(sequence) < n:
        sequence.append(sequence[-1] + sequence[-2])
    return sequence[:n]

print(fibonacci(10))
# [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
\`\`\`

## 表格

| 特性 | Streamdown | react-markdown |
|------|-----------|----------------|
| 流式支持 | ✅ 原生支持 | ❌ 需要 hack |
| 代码高亮 | ✅ Shiki | ⚠️ 需额外配置 |
| 不完整语法 | ✅ 优雅处理 | ❌ 报错 |

## 引用

> Streamdown is a drop-in replacement for react-markdown, specifically designed to handle AI-powered streaming content.

---

*感谢体验 Streamdown Demo！*
`;

export default function Home() {
  const [content, setContent] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [mode, setMode] = useState<"stream" | "static">("stream");
  const abortRef = useRef(false);

  const startStreaming = () => {
    abortRef.current = false;
    setContent("");
    setIsStreaming(true);

    let index = 0;
    const chars = [...DEMO_MARKDOWN];

    const tick = () => {
      if (abortRef.current || index >= chars.length) {
        setIsStreaming(false);
        return;
      }
      const chunkSize = Math.floor(Math.random() * 4) + 1;
      const nextIndex = Math.min(index + chunkSize, chars.length);
      setContent(chars.slice(0, nextIndex).join(""));
      index = nextIndex;
      setTimeout(tick, 15 + Math.random() * 25);
    };

    tick();
  };

  const stopStreaming = () => {
    abortRef.current = true;
    setIsStreaming(false);
  };

  const showStatic = () => {
    abortRef.current = true;
    setIsStreaming(false);
    setMode("static");
    setContent(DEMO_MARKDOWN);
  };

  const showStream = () => {
    setMode("stream");
    setContent("");
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-semibold tracking-tight text-zinc-900">
            Streamdown Demo
          </h1>
          <div className="flex items-center gap-3">
            <div className="flex rounded-lg border border-zinc-200 bg-zinc-100 p-0.5">
              <button
                onClick={showStream}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  mode === "stream"
                    ? "bg-white text-zinc-900 shadow-sm"
                    : "text-zinc-500 hover:text-zinc-700"
                }`}
              >
                流式模式
              </button>
              <button
                onClick={showStatic}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  mode === "static"
                    ? "bg-white text-zinc-900 shadow-sm"
                    : "text-zinc-500 hover:text-zinc-700"
                }`}
              >
                静态模式
              </button>
            </div>
            {mode === "stream" && (
              <button
                onClick={isStreaming ? stopStreaming : startStreaming}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isStreaming
                    ? "bg-red-50 text-red-600 hover:bg-red-100"
                    : "bg-zinc-900 text-white hover:bg-zinc-800"
                }`}
              >
                {isStreaming ? "停止" : "开始流式输出"}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        {!content && !isStreaming ? (
          <div className="flex flex-col items-center justify-center gap-4 py-32 text-center">
            <div className="text-5xl">📝</div>
            <h2 className="text-2xl font-semibold text-zinc-800">
              准备就绪
            </h2>
            <p className="max-w-md text-zinc-500">
              点击右上角的「开始流式输出」按钮查看 Streamdown 的流式 Markdown 渲染效果，
              或切换到「静态模式」查看完整渲染结果。
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">
            <Streamdown
              mode={mode === "static" ? "static" : undefined}
              plugins={{ code: codePlugin }}
              isAnimating={isStreaming}
              shikiTheme={["github-light", "github-light"]}
            >
              {content}
            </Streamdown>
          </div>
        )}
      </main>
    </div>
  );
}
