'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { BuildingIcon, SearchIcon, SendIcon, ImageIcon, XIcon } from '@/components/ui/Icons';
import { conversations, messages, users } from '@/data/mockData';

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState('');
  const currentUser = users[0];

  const conversationMessages = messages.filter(
    (m) => (m.senderId === currentUser.id && m.receiverId === selectedConversation.participantId) ||
           (m.senderId === selectedConversation.participantId && m.receiverId === currentUser.id)
  );

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg z-40 hidden lg:block">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-600 rounded-xl flex items-center justify-center">
              <BuildingIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold"><span className="text-primary">Build</span><span className="text-secondary">Hub</span></span>
          </Link>
        </div>

        <div className="px-4 mb-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Search messages..." className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:border-primary outline-none" />
          </div>
        </div>

        <div className="overflow-y-auto" style={{ height: 'calc(100vh - 160px)' }}>
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setSelectedConversation(conv)}
              className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                selectedConversation.id === conv.id ? 'bg-primary/5 border-r-2 border-primary' : 'hover:bg-slate-50'
              }`}
            >
              <div className="relative">
                <Image src={conv.participantAvatar} alt={conv.participantName} width={44} height={44} className="rounded-full" />
                {conv.unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center">
                    {conv.unreadCount}
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <div className="font-semibold text-slate-900 truncate">{conv.participantName}</div>
                <div className="text-sm text-slate-500 truncate">{conv.lastMessage}</div>
              </div>
              <div className="text-xs text-slate-400">
                {new Date(conv.lastMessageTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:pl-64 min-h-screen flex flex-col">
        {/* Chat Header */}
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="px-6 py-4 flex items-center gap-4">
            <Link href="/dashboard" className="lg:hidden p-2 hover:bg-slate-100 rounded-lg">
              <XIcon className="w-5 h-5" />
            </Link>
            <Image src={selectedConversation.participantAvatar} alt={selectedConversation.participantName} width={44} height={44} className="rounded-full" />
            <div className="flex-1">
              <Link href={`/profile/${selectedConversation.participantId}`} className="font-semibold text-slate-900 hover:text-primary">
                {selectedConversation.participantName}
              </Link>
              <div className="text-sm text-slate-500 capitalize">{selectedConversation.participantRole}</div>
            </div>
            <Button variant="outline" size="sm">View Profile</Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {conversationMessages.map((message) => {
            const isSent = message.senderId === currentUser.id;
            return (
              <div key={message.id} className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}>
                <div className={`message-bubble ${isSent ? 'message-sent' : 'message-received'}`}>
                  <p>{message.content}</p>
                  <div className={`text-xs mt-1 ${isSent ? 'text-white/70' : 'text-slate-400'}`}>
                    {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Message Input */}
        <div className="bg-white border-t border-slate-200 p-4">
          <form className="flex items-center gap-3" onSubmit={(e) => { e.preventDefault(); setNewMessage(''); }}>
            <button type="button" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg">
              <ImageIcon className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
            <Button type="submit" disabled={!newMessage.trim()}>
              <SendIcon className="w-5 h-5" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
