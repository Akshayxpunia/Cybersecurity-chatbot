import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import ChatSidebar from "@/components/chat/chat-sidebar";
import ChatMessages from "@/components/chat/chat-messages";
import ChatInput from "@/components/chat/chat-input";
import SecuritySidebar from "@/components/chat/security-sidebar";
import { Shield, Settings, Plus, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

interface Message {
  id: string;
  conversationId: string;
  role: string;
  content: string;
  createdAt: string;
}

export default function Chat() {
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Fetch conversations
  const { data: conversations = [] } = useQuery<Conversation[]>({
    queryKey: ["/api/conversations"],
  });

  // Fetch messages for current conversation
  const { data: messages = [], isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["/api/conversations", currentConversationId, "messages"],
    enabled: !!currentConversationId,
  });

  // Create new conversation
  const createConversationMutation = useMutation({
    mutationFn: async (title: string) => {
      const response = await apiRequest("POST", "/api/conversations", { title });
      return response.json();
    },
    onSuccess: (newConversation) => {
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      setCurrentConversationId(newConversation.id);
    },
  });

  // Send message
  const sendMessageMutation = useMutation({
    mutationFn: async ({ conversationId, content }: { conversationId: string; content: string }) => {
      const response = await apiRequest("POST", `/api/conversations/${conversationId}/messages`, {
        role: "user",
        content,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ 
        queryKey: ["/api/conversations", currentConversationId, "messages"] 
      });
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
    },
  });

  // Auto-select first conversation if none selected
  useEffect(() => {
    if (conversations.length > 0 && !currentConversationId) {
      setCurrentConversationId(conversations[0].id);
    }
  }, [conversations, currentConversationId]);

  const handleNewChat = () => {
    const title = `New Conversation ${new Date().toLocaleDateString()}`;
    createConversationMutation.mutate(title);
  };

  const handleSendMessage = (content: string) => {
    if (!currentConversationId) {
      // Create new conversation if none exists
      const title = content.length > 50 ? content.substring(0, 50) + "..." : content;
      createConversationMutation.mutate(title);
      // Store the message to send after conversation is created
      setTimeout(() => {
        if (currentConversationId) {
          sendMessageMutation.mutate({ conversationId: currentConversationId, content });
        }
      }, 100);
    } else {
      sendMessageMutation.mutate({ conversationId: currentConversationId, content });
    }
  };

  return (
    <div className="h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <Shield className="text-trust-blue text-2xl mr-3" size={28} />
                <h1 className="text-xl font-bold text-gray-900">CyberGuard AI</h1>
              </div>
              <nav className="hidden md:ml-10 md:flex space-x-8">
                <a href="#" className="text-trust-blue font-medium">Chat</a>
                <a href="#" className="text-professional-gray hover:text-trust-blue transition-colors">Knowledge Base</a>
                <a href="#" className="text-professional-gray hover:text-trust-blue transition-colors">Reports</a>
                <a href="#" className="text-professional-gray hover:text-trust-blue transition-colors">Settings</a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                onClick={handleNewChat}
                className="bg-trust-blue text-white hover:bg-trust-blue-dark"
                disabled={createConversationMutation.isPending}
              >
                <Plus className="mr-2" size={16} />
                New Chat
              </Button>
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="text-gray-600" size={16} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <ChatSidebar 
          conversations={conversations}
          currentConversationId={currentConversationId}
          onSelectConversation={setCurrentConversationId}
          onNewChat={handleNewChat}
          isCreatingConversation={createConversationMutation.isPending}
        />

        {/* Main Chat Area */}
        <main className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">CyberGuard Assistant</h2>
                <p className="text-sm text-professional-gray">Ask me anything about cybersecurity</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-success-green">
                  <div className="w-2 h-2 bg-success-green rounded-full mr-1"></div>
                  Online
                </span>
                <Button variant="ghost" size="sm">
                  <Settings size={16} />
                </Button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <ChatMessages 
            messages={messages}
            loading={messagesLoading || sendMessageMutation.isPending}
            currentConversationId={currentConversationId}
          />

          {/* Input */}
          <ChatInput 
            onSendMessage={handleSendMessage}
            disabled={sendMessageMutation.isPending}
            loading={sendMessageMutation.isPending}
          />
        </main>

        {/* Right Sidebar */}
        <SecuritySidebar />
      </div>
    </div>
  );
}
