"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import {
  Bot,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { site, starterPrompts } from "@/lib/content";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
).replace(/\/$/, "");

type ChatRole = "user" | "assistant";

type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
};

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const requestIdRef = useRef(0);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const fabRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timeout = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => window.clearTimeout(timeout);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }, [messages, isStreaming, error, isOpen]);

  const resetConversation = () => {
    requestIdRef.current += 1;
    abortRef.current?.abort();
    abortRef.current = null;
    setMessages([]);
    setInput("");
    setError(null);
    setIsStreaming(false);
  };

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isStreaming) return;

    const requestId = ++requestIdRef.current;
    const isCurrent = () => requestIdRef.current === requestId;

    setError(null);
    setInput("");

    const userMessage: ChatMessage = {
      id: createId(),
      role: "user",
      content: text,
    };
    const assistantId = createId();
    // Send only the recent turns the backend replays to the model.
    const history = [...messages, userMessage]
      .slice(-8)
      .map(({ role, content }) => ({ role, content }));

    setMessages((previous) => [
      ...previous,
      userMessage,
      { id: assistantId, role: "assistant", content: "" },
    ]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let detail = `Request failed (${response.status})`;
        try {
          const data = (await response.json()) as { detail?: unknown };
          if (typeof data.detail === "string") detail = data.detail;
        } catch {
          // Response was not JSON; keep the status-based message.
        }
        throw new Error(detail);
      }

      if (!response.body) {
        throw new Error("Streaming is not supported by this browser.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let received = "";
      let done = false;

      while (!done) {
        const result = await reader.read();
        done = result.done;
        if (result.value) {
          const chunk = decoder.decode(result.value, { stream: true });
          received += chunk;
          if (chunk && isCurrent()) {
            setMessages((previous) =>
              previous.map((message) =>
                message.id === assistantId
                  ? { ...message, content: message.content + chunk }
                  : message,
              ),
            );
          }
        }
      }

      const tail = decoder.decode();
      if (tail) {
        received += tail;
        if (isCurrent()) {
          setMessages((previous) =>
            previous.map((message) =>
              message.id === assistantId
                ? { ...message, content: message.content + tail }
                : message,
            ),
          );
        }
      }

      if (!received.trim()) {
        throw new Error("The assistant returned an empty response.");
      }
    } catch (caught) {
      if ((caught as { name?: string })?.name === "AbortError") return;
      if (!isCurrent()) return;

      setMessages((previous) =>
        previous.filter(
          (message) => !(message.id === assistantId && message.content === ""),
        ),
      );
      setError(
        caught instanceof Error
          ? caught.message
          : "Something went wrong while contacting the assistant.",
      );
    } finally {
      if (isCurrent()) {
        setIsStreaming(false);
        abortRef.current = null;
      }
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleTextareaKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  };

  const closeChat = () => {
    setIsOpen(false);
    fabRef.current?.focus();
  };

  return (
    <div className="fixed bottom-5 right-5 z-[200] flex max-w-[calc(100vw-2.5rem)] flex-col items-end gap-3">
      {isOpen && (
        <section
          role="dialog"
          aria-label="Ask AI about Azka"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.stopPropagation();
              closeChat();
            }
          }}
          className="hero-rise flex h-[min(600px,75dvh)] max-h-[75dvh] w-[360px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-container shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:w-[400px]"
        >
          <header className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-first/15 text-first">
                <Bot className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h2 className="truncate font-display text-sm font-semibold text-title">
                  Ask about Azka
                </h2>
                <p className="flex items-center gap-1.5 text-[11px] text-muted">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      isStreaming
                        ? "animate-pulse bg-amber-400"
                        : "bg-emerald-400"
                    }`}
                    aria-hidden="true"
                  />
                  {isStreaming ? "Thinking..." : "Portfolio assistant"}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={resetConversation}
                aria-label="Reset conversation"
                title="Reset conversation"
                className="focus-ring grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-title"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={closeChat}
                aria-label="Close chat"
                title="Close chat"
                className="focus-ring grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-title"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          <div
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            aria-live="polite"
          >
            {messages.length === 0 && !error && (
              <div className="space-y-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-sm leading-relaxed text-muted">
                  <p className="mb-1 font-medium text-title">
                    Hi, I&apos;m Azka&apos;s AI assistant.
                  </p>
                  Ask me about his projects, experience, skills, or how to get
                  in touch.
                </div>

                <div className="flex flex-wrap gap-2">
                  {starterPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      disabled={isStreaming}
                      className="focus-ring rounded-full border border-first/30 bg-first/10 px-3 py-1.5 text-left text-xs leading-snug text-title transition-colors hover:border-first hover:bg-first/15 disabled:opacity-50"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message) => {
              const isUser = message.role === "user";
              const isEmptyAssistant =
                !isUser && message.content === "" && isStreaming;

              return (
                <div
                  key={message.id}
                  className={`flex items-end gap-2 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <span className="mb-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-first/15 text-first">
                      <Bot className="h-4 w-4" />
                    </span>
                  )}

                  <div
                    className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      isUser
                        ? "rounded-br-md bg-first text-body"
                        : "rounded-bl-md border border-white/10 bg-white/[0.04] text-muted"
                    }`}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap break-words">
                        {message.content}
                      </p>
                    ) : isEmptyAssistant ? (
                      <span
                        className="inline-flex items-center gap-1 py-1"
                        aria-label="Assistant is typing"
                      >
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-first [animation-delay:-0.2s]" />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-first [animation-delay:-0.1s]" />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-first" />
                      </span>
                    ) : (
                      <div className="chat-markdown text-title">
                        <ReactMarkdown>{message.content}</ReactMarkdown>
                      </div>
                    )}
                  </div>

                  {isUser && (
                    <span className="mb-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-first text-body">
                      <User className="h-4 w-4" />
                    </span>
                  )}
                </div>
              );
            })}

            {error && (
              <div
                role="alert"
                className="rounded-2xl border border-red-400/30 bg-red-500/10 p-3 text-xs leading-relaxed text-red-200"
              >
                <p className="font-medium">Assistant is offline right now.</p>
                <p className="mt-1 text-red-200/80">{error}</p>
                <p className="mt-2">
                  You can still reach Azka at{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="underline decoration-red-200/50 underline-offset-2"
                  >
                    {site.email}
                  </a>
                  .
                </p>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-white/10 bg-body/40 px-3 pb-3 pt-3"
          >
            <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-body/70 p-2 focus-within:border-first/60">
              <label htmlFor="chat-input" className="sr-only">
                Ask a question about Azka
              </label>
              <textarea
                ref={inputRef}
                id="chat-input"
                rows={1}
                maxLength={1000}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleTextareaKeyDown}
                placeholder="Ask about Azka..."
                disabled={isStreaming}
                className="max-h-24 min-h-[40px] flex-1 resize-none bg-transparent px-2 py-2 text-sm text-title outline-none placeholder:text-muted-light disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={!input.trim() || isStreaming}
                aria-label="Send message"
                className="focus-ring grid h-10 w-10 shrink-0 place-items-center rounded-full bg-first text-body transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-muted-light">
              Answers are generated from Azka&apos;s portfolio.
            </p>
          </form>
        </section>
      )}

      <div className="group relative flex items-center">
        {!isOpen && (
          <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full border border-first/30 bg-container px-3 py-1.5 font-display text-[11px] text-title opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 sm:block">
            Ask AI about Azka
          </span>
        )}
        <button
          ref={fabRef}
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-label={isOpen ? "Close AI chat" : "Ask AI about Azka"}
          aria-expanded={isOpen}
          className="focus-ring relative grid h-14 w-14 place-items-center rounded-full border-[3px] border-first bg-body text-title shadow-[0_8px_32px_hsla(255,60%,64%,0.55)] transition-all hover:scale-105 hover:shadow-[0_8px_44px_hsla(255,60%,64%,0.75)]"
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Sparkles className="h-6 w-6 text-first" />
          )}
        </button>
      </div>
    </div>
  );
}
