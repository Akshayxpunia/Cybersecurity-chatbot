import { Search, Mail, Lock, ChevronRight, MessageSquare, ShieldCheck, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";

interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

interface ChatSidebarProps {
  conversations: Conversation[];
  currentConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  isCreatingConversation: boolean;
}

export default function ChatSidebar({ 
  conversations, 
  currentConversationId, 
  onSelectConversation,
  onNewChat,
  isCreatingConversation 
}: ChatSidebarProps) {
  const formatTimeAgo = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return "Unknown";
    }
  };

  return (
    <aside className="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Conversations</h2>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {conversations.length === 0 ? (
            <div className="text-center py-8">
              <MessageSquare className="mx-auto h-12 w-12 text-gray-400 mb-3" />
              <p className="text-sm text-professional-gray">No conversations yet</p>
              <p className="text-xs text-professional-gray mt-1">Start a new chat to begin</p>
            </div>
          ) : (
            conversations.map((conversation) => (
              <div 
                key={conversation.id}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  conversation.id === currentConversationId 
                    ? "bg-blue-50 border border-blue-200" 
                    : "hover:bg-gray-100"
                }`}
                onClick={() => onSelectConversation(conversation.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {conversation.title}
                    </p>
                    <p className="text-xs text-professional-gray mt-1">
                      {formatTimeAgo(conversation.updatedAt)}
                    </p>
                  </div>
                  <ChevronRight className="text-gray-400 flex-shrink-0" size={12} />
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="p-4 border-b border-gray-200">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Actions</h3>
        <div className="space-y-2">
          <Button 
            variant="ghost"
            className="w-full justify-start text-left p-3 bg-blue-50 text-trust-blue hover:bg-blue-100"
          >
            <Search className="mr-3" size={16} />
            <span className="text-sm">Analyze Suspicious Link</span>
          </Button>
          <Button 
            variant="ghost"
            className="w-full justify-start text-left p-3 hover:bg-gray-100"
          >
            <Mail className="mr-3 text-professional-gray" size={16} />
            <span className="text-sm text-gray-700">Report Phishing</span>
          </Button>
          <Button 
            variant="ghost"
            className="w-full justify-start text-left p-3 hover:bg-gray-100"
          >
            <Lock className="mr-3 text-professional-gray" size={16} />
            <span className="text-sm text-gray-700">Password Check</span>
          </Button>
        </div>
      </div>

      <div className="flex-1 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Knowledge Base</h3>
        <div className="space-y-3">
          <div className="p-3 rounded-lg border border-gray-200 hover:border-trust-blue cursor-pointer transition-colors">
            <h4 className="text-sm font-medium text-gray-900 flex items-center">
              <ShieldCheck className="mr-2" size={14} />
              Common Scams
            </h4>
            <p className="text-xs text-professional-gray mt-1">Learn about prevalent online scams</p>
          </div>
          <div className="p-3 rounded-lg border border-gray-200 hover:border-trust-blue cursor-pointer transition-colors">
            <h4 className="text-sm font-medium text-gray-900 flex items-center">
              <BookOpen className="mr-2" size={14} />
              Security Best Practices
            </h4>
            <p className="text-xs text-professional-gray mt-1">Essential cybersecurity tips</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
