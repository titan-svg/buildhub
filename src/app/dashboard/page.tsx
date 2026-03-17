'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { BuildingIcon, BriefcaseIcon, ChatIcon, DocumentIcon, ChartIcon, SettingsIcon, PlusIcon, EyeIcon, ClockIcon, CurrencyIcon, StarIcon, BellIcon, XIcon } from '@/components/ui/Icons';
import { users, projects, conversations, stats } from '@/data/mockData';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const user = users[0]; // Mock logged-in user
  const userProjects = projects.slice(0, 3);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: ChartIcon },
    { id: 'projects', label: 'My Projects', icon: BriefcaseIcon },
    { id: 'messages', label: 'Messages', icon: ChatIcon, count: 3 },
    { id: 'documents', label: 'Documents', icon: DocumentIcon },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  const dashboardStats = [
    { label: 'Active Projects', value: '3', icon: BriefcaseIcon, color: 'bg-primary/10 text-primary' },
    { label: 'Total Spent', value: '$1.2M', icon: CurrencyIcon, color: 'bg-green-100 text-green-600' },
    { label: 'Unread Messages', value: '12', icon: ChatIcon, color: 'bg-secondary/10 text-secondary' },
    { label: 'Pending Bids', value: '8', icon: ClockIcon, color: 'bg-purple-100 text-purple-600' },
  ];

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

        <nav className="px-4 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-colors ${
                  activeTab === tab.id ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </div>
                {tab.count && (
                  <span className={`text-xs px-2 py-0.5 rounded-full ${activeTab === tab.id ? 'bg-white/20' : 'bg-primary text-white'}`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
            <Image src={user.avatar} alt={user.name} width={40} height={40} className="rounded-full" />
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-slate-900 truncate">{user.name}</div>
              <div className="text-xs text-slate-500 capitalize">{user.role}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Bar */}
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="lg:hidden">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <BuildingIcon className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-primary">BuildHub</span>
              </Link>
            </div>
            <h1 className="text-xl font-bold text-slate-900 hidden lg:block">
              {tabs.find(t => t.id === activeTab)?.label}
            </h1>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-slate-500 hover:text-slate-700">
                <BellIcon className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <Link href="/projects"><Button size="sm"><PlusIcon className="w-4 h-4" /> New Project</Button></Link>
            </div>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {dashboardStats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="bg-white rounded-2xl shadow-sm p-6">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                          <div className="text-sm text-slate-500">{stat.label}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Recent Activity */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent Projects */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900">Recent Projects</h2>
                    <Link href="/projects" className="text-primary text-sm font-medium hover:underline">View all</Link>
                  </div>
                  <div className="space-y-4">
                    {userProjects.map((project) => (
                      <Link href={`/project/${project.id}`} key={project.id} className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors">
                        <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                          <Image src={project.image} alt={project.title} width={64} height={48} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-slate-900 truncate">{project.title}</div>
                          <div className="text-sm text-slate-500">{project.bidsCount} bids</div>
                        </div>
                        <span className={`badge ${project.status === 'open' ? 'badge-success' : 'badge-warning'}`}>
                          {project.status === 'open' ? 'Open' : 'In Progress'}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Recent Messages */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900">Recent Messages</h2>
                    <Link href="/messages" className="text-primary text-sm font-medium hover:underline">View all</Link>
                  </div>
                  <div className="space-y-4">
                    {conversations.map((conv) => (
                      <Link href="/messages" key={conv.id} className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors">
                        <div className="relative">
                          <Image src={conv.participantAvatar} alt={conv.participantName} width={48} height={48} className="rounded-full" />
                          {conv.unreadCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center">
                              {conv.unreadCount}
                            </span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-slate-900">{conv.participantName}</div>
                          <div className="text-sm text-slate-500 truncate">{conv.lastMessage}</div>
                        </div>
                        <div className="text-xs text-slate-400">
                          {new Date(conv.lastMessageTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">My Projects</h2>
                <Button size="sm"><PlusIcon className="w-4 h-4" /> Post New Project</Button>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <Link href={`/project/${project.id}`} key={project.id}>
                    <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative h-40">
                        <Image src={project.image} alt={project.title} fill className="object-cover" />
                        <span className={`absolute top-3 right-3 badge ${project.status === 'open' ? 'badge-success' : 'badge-warning'}`}>
                          {project.status === 'open' ? 'Open' : 'In Progress'}
                        </span>
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-slate-900 mb-2 truncate">{project.title}</h3>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-primary font-semibold">${project.budget.min.toLocaleString()}</span>
                          <span className="text-slate-500">{project.bidsCount} bids</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">Messages</h2>
              </div>
              <div className="divide-y divide-slate-100">
                {conversations.map((conv) => (
                  <Link href="/messages" key={conv.id} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors">
                    <div className="relative">
                      <Image src={conv.participantAvatar} alt={conv.participantName} width={48} height={48} className="rounded-full" />
                      {conv.unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-900">{conv.participantName}</span>
                        <span className="text-xs text-slate-400">{new Date(conv.lastMessageTime).toLocaleDateString()}</span>
                      </div>
                      <div className="text-sm text-slate-500 truncate">{conv.lastMessage}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-6">Account Settings</h2>
              <form className="space-y-6 max-w-2xl">
                <div className="flex items-center gap-6">
                  <Image src={user.avatar} alt={user.name} width={80} height={80} className="rounded-full" />
                  <Button variant="outline" size="sm">Change Photo</Button>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                    <input type="text" className="input-field" defaultValue={user.name} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                    <input type="email" className="input-field" defaultValue={user.email} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                    <input type="tel" className="input-field" defaultValue={user.phone} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
                    <input type="text" className="input-field" defaultValue={user.location} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Bio</label>
                  <textarea className="input-field h-24 resize-none" defaultValue={user.bio} />
                </div>
                <div className="flex gap-4">
                  <Button>Save Changes</Button>
                  <Button variant="outline">Cancel</Button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
