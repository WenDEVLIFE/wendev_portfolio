"use client";

import { LoaderIcon } from "@solar-icons/react/linear/loader";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";
import { RestartIcon } from "@solar-icons/react/linear/restart";
import { useCallback, useState, type ComponentType } from "react";

type ChatBotComponent = ComponentType<{ initiallyOpen?: boolean }>;

export function ChatBotLauncher() {
    const [ChatBot, setChatBot] = useState<ChatBotComponent | null>(null);
    const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

    const loadChatBot = useCallback(async () => {
        setStatus("loading");
        try {
            const chatModule = await import("@/components/ui/ChatBot");
            setChatBot(() => chatModule.ChatBot);
        } catch {
            setStatus("error");
        }
    }, []);

    if (ChatBot) return <ChatBot initiallyOpen />;

    const isLoading = status === "loading";
    const hasError = status === "error";

    return (
        <button
            type="button"
            onClick={loadChatBot}
            disabled={isLoading}
            aria-label={hasError ? "Retry opening AI assistant" : "Open AI assistant"}
            aria-haspopup="dialog"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-[90] flex items-center gap-2 rounded-full bg-accent p-4 text-accent-foreground shadow-2xl transition-transform hover:scale-105 active:scale-95 disabled:cursor-wait"
        >
            {isLoading ? <LoaderIcon className="h-6 w-6 animate-spin" /> : hasError ? <RestartIcon className="h-6 w-6" /> : <ChatRoundIcon className="h-6 w-6" />}
            {(isLoading || hasError) && <span className="text-xs font-semibold">{isLoading ? "Loading" : "Retry"}</span>}
            {!hasError && <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-background bg-green-500" aria-hidden="true" />}
        </button>
    );
}
