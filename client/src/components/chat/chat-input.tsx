import { useState, useRef, useEffect } from "react";
import { Paperclip, Send, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface ChatInputProps {
  onSendMessage: (content: string) => void;
  disabled: boolean;
  loading: boolean;
}

export default function ChatInput({ onSendMessage, disabled, loading }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  }, [message]);

  return (
    <div className="bg-white border-t border-gray-200 p-6">
      <form onSubmit={handleSubmit} className="flex items-end space-x-4">
        <div className="flex-1">
          <div className="relative">
            <Textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me about cybersecurity, report suspicious activity, or get safety tips..."
              className="resize-none border border-gray-300 rounded-xl px-4 py-3 pr-20 focus:ring-2 focus:ring-trust-blue focus:border-transparent min-h-[44px]"
              rows={1}
              disabled={disabled}
            />
            <div className="absolute right-3 bottom-3 flex items-center space-x-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="p-1.5 text-professional-gray hover:text-trust-blue"
                title="Attach file"
              >
                <Paperclip size={16} />
              </Button>
              <Button
                type="submit"
                size="sm"
                className="p-1.5 bg-trust-blue text-white rounded-lg hover:bg-trust-blue-dark"
                disabled={disabled || !message.trim()}
              >
                <Send size={16} />
              </Button>
            </div>
          </div>
          <div className="flex items-center mt-2 text-xs text-professional-gray">
            <Info className="mr-1" size={12} />
            Never share passwords, SSNs, or other sensitive information in chat
          </div>
        </div>
      </form>
    </div>
  );
}
