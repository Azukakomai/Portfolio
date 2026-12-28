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
import styles from "./ChatWidget.module.css";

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
  const popupRef = useRef<HTMLElement | null>(null);
  const messagesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const popup = popupRef.current;
    if (!popup) return;

    // Keep wheel scrolling inside the chat from moving the page underneath it.
    const keepWheelInChat = (event: WheelEvent) => {
      const messages = messagesRef.current;
      if (!messages || !messages.contains(event.target as Node)) {
        event.preventDefault();
        return;
      }
      const canScroll = messages.scrollHeight > messages.clientHeight;
      const atTop = messages.scrollTop <= 0;
      const atBottom =
        messages.scrollTop + messages.clientHeight >= messages.scrollHeight - 1;
      if (
        !canScroll ||
        (event.deltaY < 0 && atTop) ||
        (event.deltaY > 0 && atBottom)
      ) {
        event.preventDefault();
      }
    };

    popup.addEventListener("wheel", keepWheelInChat, { passive: false });
    return () => popup.removeEventListener("wheel", keepWheelInChat);
  }, [isOpen]);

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
    <div className={styles.root}>
      {isOpen && (
        <section
          ref={popupRef}
          role="dialog"
          aria-label="Ask AI about Azka"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.stopPropagation();
              closeChat();
            }
          }}
          className={styles.popup}
        >
          <header className={styles.header}>
            <div className={styles.identity}>
              <div className={styles.avatar}>
                <Bot className={styles.avatarIcon} />
              </div>
              <div className={styles.identityText}>
                <h2 className={styles.title}>Ask about Azka</h2>
                <p className={styles.status}>
                  <span
                    className={`${styles.statusDot} ${
                      isStreaming ? styles.statusDotBusy : ""
                    }`}
                    aria-hidden="true"
                  />
                  {isStreaming ? "Thinking..." : "Portfolio assistant"}
                </p>
              </div>
            </div>

            <div className={styles.headerActions}>
              <button
                type="button"
                onClick={resetConversation}
                aria-label="Reset conversation"
                title="Reset conversation"
                className={styles.iconButton}
              >
                <RotateCcw className={styles.smallIcon} />
              </button>
              <button
                type="button"
                onClick={closeChat}
                aria-label="Close chat"
                title="Close chat"
                className={styles.iconButton}
              >
                <X className={styles.smallIcon} />
              </button>
            </div>
          </header>

          <div
            ref={messagesRef}
            className={styles.messages}
            aria-live="polite"
          >
            {messages.length === 0 && !error && (
              <div className={styles.empty}>
                <div className={styles.welcome}>
                  <p className={styles.welcomeTitle}>
                    Hi, I&apos;m Azka&apos;s AI assistant.
                  </p>
                  <p>
                    Ask me about his projects, experience, skills, or how to get
                    in touch.
                  </p>
                </div>

                <div className={styles.prompts}>
                  {starterPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      disabled={isStreaming}
                      className={styles.promptButton}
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
                  className={`${styles.messageRow} ${
                    isUser ? styles.messageRowUser : ""
                  }`}
                >
                  {!isUser && (
                    <span className={styles.messageAvatar}>
                      <Bot className={styles.tinyIcon} />
                    </span>
                  )}

                  <div
                    className={`${styles.bubble} ${
                      isUser ? styles.userBubble : styles.assistantBubble
                    }`}
                  >
                    {isUser ? (
                      <p className={styles.userText}>{message.content}</p>
                    ) : isEmptyAssistant ? (
                      <span
                        className={styles.typing}
                        aria-label="Assistant is typing"
                      >
                        <span className={styles.dot} />
                        <span className={`${styles.dot} ${styles.dotDelay1}`} />
                        <span className={`${styles.dot} ${styles.dotDelay2}`} />
                      </span>
                    ) : (
                      <div className={`chat-markdown ${styles.assistantText}`}>
                        <ReactMarkdown>{message.content}</ReactMarkdown>
                      </div>
                    )}
                  </div>

                  {isUser && (
                    <span className={`${styles.messageAvatar} ${styles.userAvatar}`}>
                      <User className={styles.tinyIcon} />
                    </span>
                  )}
                </div>
              );
            })}

            {error && (
              <div role="alert" className={styles.error}>
                <p className={styles.errorTitle}>
                  Assistant is offline right now.
                </p>
                <p className={styles.errorDetail}>{error}</p>
                <p className={styles.errorContact}>
                  You can still reach Azka at{" "}
                  <a href={`mailto:${site.email}`}>{site.email}</a>.
                </p>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputRow}>
              <label htmlFor="chat-input" className={styles.srOnly}>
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
                className={styles.textarea}
              />
              <button
                type="submit"
                disabled={!input.trim() || isStreaming}
                aria-label="Send message"
                className={styles.sendButton}
              >
                <Send className={styles.smallIcon} />
              </button>
            </div>
            <p className={styles.disclaimer}>
              Answers are generated from Azka&apos;s portfolio.
            </p>
          </form>
        </section>
      )}

      <div className={styles.fabWrap}>
        {!isOpen && (
          <span className={styles.tooltip} aria-hidden="true">
            Ask AI about Azka
          </span>
        )}
        <button
          ref={fabRef}
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-label={isOpen ? "Close AI chat" : "Ask AI about Azka"}
          aria-expanded={isOpen}
          className={styles.fab}
        >
          {isOpen ? (
            <X className={styles.fabIcon} />
          ) : (
            <Sparkles className={styles.fabIcon} />
          )}
        </button>
      </div>
    </div>
  );
}
