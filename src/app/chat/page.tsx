"use client";

import {
  Conversation,
  ConversationContent,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { UserButton } from "@clerk/nextjs";
import { useChat } from "@ai-sdk/react";
import { useMutation } from "convex/react";
import { api } from "@/../convex/_generated/api";
import { DefaultChatTransport } from "ai";
import { ArrowUpIcon, SparklesIcon } from "lucide-react";
import { type FormEvent, useRef, useState } from "react";
import type { Id } from "@/../convex/_generated/dataModel";

const transport = new DefaultChatTransport({ api: "/api/chat" });

export default function ChatPage() {
  const createConversation = useMutation(api.conversations.create);
  const sendConvexMessage = useMutation(api.messages.send);
  const conversationId = useRef<Id<"conversations"> | null>(null);

  const { messages, sendMessage, status } = useChat({
    transport,
    onFinish: async ({ message }) => {
      if (!conversationId.current) return;
      const text = message.parts
        .filter((p): p is { type: "text"; text: string } => p.type === "text")
        .map((p) => p.text)
        .join("");
      if (text) {
        await sendConvexMessage({
          conversationId: conversationId.current,
          role: "assistant",
          content: text,
        });
      }
    },
  });

  const [input, setInput] = useState("");
  const isLoading = status === "streaming" || status === "submitted";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const text = input;
    setInput("");

    // Create conversation on first message
    if (!conversationId.current) {
      const id = await createConversation({
        userId: "pending",
        title: text.slice(0, 100),
      });
      conversationId.current = id;
    }

    // Persist user message
    await sendConvexMessage({
      conversationId: conversationId.current,
      role: "user",
      content: text,
    });

    sendMessage({ text });
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <div className="flex items-center gap-3">
            <SparklesIcon className="h-6 w-6 text-primary" />
            <div>
              <h1 className="text-lg font-semibold tracking-tight">NIVA</h1>
              <p className="text-xs text-muted-foreground">
                Smart AI solutions for business
              </p>
            </div>
          </div>
          <UserButton />
        </div>
      </header>

      {/* Chat area */}
      <Conversation className="mx-auto w-full max-w-3xl flex-1">
        <ConversationContent className="gap-6 px-6 py-8">
          {messages.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 py-24 text-center">
              <SparklesIcon className="h-10 w-10 text-muted-foreground/50" />
              <div>
                <h2 className="text-xl font-semibold">
                  Ask NIVA anything about business
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Strategy, market analysis, operations, decision-making
                </p>
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <Message key={message.id} from={message.role}>
                <MessageContent>
                  {message.parts.map((part, i) => {
                    if (part.type === "text") {
                      return message.role === "assistant" ? (
                        <MessageResponse
                          key={i}
                          isAnimating={
                            isLoading &&
                            i === message.parts.length - 1 &&
                            message.id ===
                              messages[messages.length - 1]?.id
                          }
                        >
                          {part.text}
                        </MessageResponse>
                      ) : (
                        <p key={i}>{part.text}</p>
                      );
                    }
                    return null;
                  })}
                </MessageContent>
              </Message>
            ))
          )}
        </ConversationContent>
      </Conversation>

      {/* Input */}
      <div className="border-t border-border bg-background px-6 py-4">
        <form
          className="mx-auto flex max-w-3xl items-end gap-2"
          onSubmit={handleSubmit}
        >
          <Textarea
            className="min-h-[44px] resize-none"
            disabled={isLoading}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder="Ask a business question..."
            rows={1}
            value={input}
          />
          <Button
            className="shrink-0"
            disabled={!input.trim() || isLoading}
            size="icon"
            type="submit"
          >
            <ArrowUpIcon className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
        <p className="mx-auto mt-2 max-w-3xl text-center text-xs text-muted-foreground">
          NIVA may produce inaccurate information. Verify important business
          decisions independently.
        </p>
      </div>
    </div>
  );
}
