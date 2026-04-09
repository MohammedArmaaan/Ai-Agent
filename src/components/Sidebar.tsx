import React from 'react';
import { ChatSession } from '../types';
import { cn } from '../lib/utils';
import { MessageSquare, Plus, Trash2, Settings, LogOut } from 'lucide-react';

interface SidebarProps {
  sessions: ChatSession[];
  currentSessionId: string;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  sessions,
  currentSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession
}) => {
  return (
    <div className="w-72 h-full bg-white border-r border-gray-200 flex flex-col shrink-0">
      <div className="p-4">
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-4 rounded-xl transition-colors font-medium shadow-sm"
        >
          <Plus size={18} />
          New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 space-y-1">
        <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Recent Chats
        </div>
        {sessions.length === 0 ? (
          <div className="px-3 py-4 text-sm text-gray-400 text-center italic">
            No history yet
          </div>
        ) : (
          sessions.map((session) => (
            <div
              key={session.id}
              className={cn(
                "group flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all",
                currentSessionId === session.id
                  ? "bg-blue-50 text-blue-700"
                  : "hover:bg-gray-50 text-gray-600 hover:text-gray-900"
              )}
              onClick={() => onSelectSession(session.id)}
            >
              <MessageSquare size={18} className={currentSessionId === session.id ? "text-blue-600" : "text-gray-400"} />
              <span className="flex-1 truncate text-sm font-medium">
                {session.title || "Untitled Chat"}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteSession(session.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-500 transition-all"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))
        )}
      </div>

      <div className="p-4 border-t border-gray-100 space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors text-sm">
          <Settings size={18} />
          Settings
        </button>
        <div className="flex items-center gap-3 px-3 py-4 mt-2 border-t border-gray-50">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
            MD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">Mohammed Armaan</p>
            <p className="text-xs text-gray-500 truncate">dhakkanjis@gmail.com</p>
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
