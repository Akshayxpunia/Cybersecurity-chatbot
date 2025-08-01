import { useEffect, useRef } from "react";
import { Bot, User, AlertTriangle, Shield, CheckCircle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface Message {
  id: string;
  role: string;
  content: string;
  createdAt: string;
}

interface ChatMessagesProps {
  messages: Message[];
  loading: boolean;
  currentConversationId: string | null;
}

export default function ChatMessages({ messages, loading, currentConversationId }: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const formatTimeAgo = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return "Unknown";
    }
  };

  const getSuggestedActions = () => [
    "Analyze suspicious email",
    "Password security tips", 
    "Report phishing"
  ];

  if (!currentConversationId) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="text-center">
          <Bot className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Welcome to CyberGuard AI</h3>
          <p className="text-professional-gray max-w-md">
            Start a new conversation to get cybersecurity assistance, analyze suspicious content, 
            and learn about online safety.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {messages.length === 0 && !loading && (
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-trust-blue rounded-full flex items-center justify-center">
            <Bot className="text-white" size={16} />
          </div>
          <div className="flex-1">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <p className="text-gray-900">
                Hello! I'm your CyberGuard AI assistant. I'm here to help you with cybersecurity questions, 
                analyze suspicious content, and provide educational resources to keep you safe online.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {getSuggestedActions().map((action, index) => (
                  <button
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
            <span className="text-xs text-professional-gray mt-2 block">Just now</span>
          </div>
        </div>
      )}

      {messages.map((message) => (
        <div key={message.id} className={`flex items-start space-x-3 ${
          message.role === "user" ? "justify-end" : ""
        }`}>
          {message.role === "assistant" && (
            <div className="w-8 h-8 bg-trust-blue rounded-full flex items-center justify-center">
              <Bot className="text-white" size={16} />
            </div>
          )}
          
          <div className={`flex-1 ${message.role === "user" ? "max-w-2xl" : ""}`}>
            <div className={`rounded-xl p-4 ${
              message.role === "user" 
                ? "bg-trust-blue text-white ml-auto" 
                : "bg-white shadow-sm border border-gray-200"
            }`}>
              <div className="whitespace-pre-wrap">
                {message.content.includes("Red Flags") || message.content.includes("What to Do") ? (
                  <div>
                    {message.content.split('\n\n').map((paragraph, index) => {
                      if (paragraph.includes("Red Flags")) {
                        return (
                          <div key={index} className="bg-red-50 border border-red-200 rounded-lg p-3 mb-3">
                            <h4 className="font-semibold text-red-800 mb-2 flex items-center">
                              <AlertTriangle className="mr-2" size={16} />
                              Red Flags
                            </h4>
                            <div className="text-sm text-red-700">
                              {paragraph.replace(/Red Flags:?\n?/, '').split('\n').map((line, i) => (
                                <div key={i}>{line}</div>
                              ))}
                            </div>
                          </div>
                        );
                      } else if (paragraph.includes("What to Do")) {
                        return (
                          <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                            <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                              <Shield className="mr-2" size={16} />
                              What to Do
                            </h4>
                            <div className="text-sm text-green-700">
                              {paragraph.replace(/What to Do:?\n?/, '').split('\n').map((line, i) => (
                                <div key={i}>{line}</div>
                              ))}
                            </div>
                          </div>
                        );
                      } else {
                        return (
                          <p key={index} className={`${
                            message.role === "user" ? "text-white" : "text-gray-900"
                          } ${index > 0 ? "mt-4" : ""}`}>
                            {paragraph}
                          </p>
                        );
                      }
                    })}
                  </div>
                ) : (
                  <p className={message.role === "user" ? "text-white" : "text-gray-900"}>
                    {message.content}
                  </p>
                )}
              </div>
            </div>
            <span className={`text-xs text-professional-gray mt-2 block ${
              message.role === "user" ? "text-right" : ""
            }`}>
              {formatTimeAgo(message.createdAt)}
            </span>
          </div>

          {message.role === "user" && (
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="text-gray-600" size={16} />
            </div>
          )}
        </div>
      ))}

      {loading && (
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-trust-blue rounded-full flex items-center justify-center">
            <Bot className="text-white" size={16} />
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
            </div>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
}
