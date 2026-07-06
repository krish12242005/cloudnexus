"use client";

import { MessageCircle } from "lucide-react";

export default function LiveChatWidget() {
  return (
    <button
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-purple-600 text-white shadow-premium transition-transform hover:scale-110"
      aria-label="Live chat - coming soon"
      title="Live Chat (Coming Soon)"
    >
      <MessageCircle className="h-6 w-6" />
    </button>
  );
}
