'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import { BuildingIcon, LocationIcon, CalendarIcon, CurrencyIcon, ClockIcon, EyeIcon, StarIcon, CheckCircleIcon, ChatIcon, DocumentIcon, XIcon, MenuIcon } from '@/components/ui/Icons';
import { projects, bids, users } from '@/data/mockData';

export default function ProjectDetailPage() {
  const params = useParams();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBidModal, setShowBidModal] = useState(false);
  const [activeTab, setActiveTab] = useState('details');

  const project = projects.find((p) => p.id === params.id);
  const projectBids = bids.filter((b) => b.projectId === params.id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Project not found</h1>
          <Link href="/projects"><Button>Browse Projects</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-600 rounded-xl flex items-center justify-center">
                <BuildingIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold"><span className="text-primary">Build</span><span className="text-secondary">Hub</span></span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/projects" className="text-slate-600 hover:text-primary">Projects</Link>
              <Link href="/suppliers" className="text-slate-600 hover:text-primary">Suppliers</Link>
              <Link href="/login"><Button variant="outline" size="sm">Sign In</Button></Link>
              <Link href="/login"><Button size="sm">Get Started</Button></Link>
            </div>
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-slate-500 hover:text-primary">Home</Link>
            <span className="text-slate-300">/</span>
            <Link href="/projects" className="text-slate-500 hover:text-primary">Projects</Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-900 font-medium truncate">{project.title}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Project Image */}
            <div className="relative h-72 lg:h-96 rounded-2xl overflow-hidden">
              <Image src={project.image} alt={project.title} fill className="object-cover" />
              <div className="absolute top-4 left-4 badge badge-info">{project.category}</div>
              <div className={`absolute top-4 right-4 badge ${project.status === 'open' ? 'badge-success' : 'badge-warning'}`}>
                {project.status === 'open' ? 'Open for Bids' : 'In Progress'}
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-sm">
              <div className="border-b border-slate-100 flex">
                <button onClick={() => setActiveTab('details')} className={activeTab === 'details' ? 'tab-button-active' : 'tab-button'}>Details</button>
                <button onClick={() => setActiveTab('bids')} className={activeTab === 'bids' ? 'tab-button-active' : 'tab-button'}>Bids ({projectBids.length})</button>
              </div>

              <div className="p-6">
                {activeTab === 'details' && (
                  <div className="space-y-6">
                    <div>
                      <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-4">{project.title}</h1>
                      <p className="text-slate-600 leading-relaxed">{project.description}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-3">Required Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {project.skills.map((skill) => (
                          <span key={skill} className="px-3 py-1 bg-primary/10 text-primary rounded-lg text-sm font-medium">{skill}</span>
                        ))}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                        <LocationIcon className="w-6 h-6 text-primary" />
                        <div>
                          <div className="text-sm text-slate-500">Location</div>
                          <div className="font-semibold text-slate-900">{project.location}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                        <CalendarIcon className="w-6 h-6 text-primary" />
                        <div>
                          <div className="text-sm text-slate-500">Deadline</div>
                          <div className="font-semibold text-slate-900">{new Date(project.deadline).toLocaleDateString()}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                        <EyeIcon className="w-6 h-6 text-primary" />
                        <div>
                          <div className="text-sm text-slate-500">Views</div>
                          <div className="font-semibold text-slate-900">{project.views}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                        <ClockIcon className="w-6 h-6 text-primary" />
                        <div>
                          <div className="text-sm text-slate-500">Posted</div>
                          <div className="font-semibold text-slate-900">{new Date(project.createdAt).toLocaleDateString()}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'bids' && (
                  <div className="space-y-4">
                    {projectBids.length > 0 ? projectBids.map((bid) => (
                      <div key={bid.id} className="border border-slate-200 rounded-xl p-4">
                        <div className="flex items-start gap-4">
                          <Image src={bid.userAvatar} alt={bid.userName} width={48} height={48} className="rounded-full" />
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <Link href={`/profile/${bid.userId}`} className="font-bold text-slate-900 hover:text-primary">{bid.userName}</Link>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                  <span className="capitalize">{bid.userRole}</span>
                                  <span className="flex items-center gap-1"><StarIcon className="w-4 h-4 text-yellow-400" />{bid.userRating}</span>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-xl font-bold text-primary">${bid.amount.toLocaleString()}</div>
                                <div className="text-sm text-slate-500">{bid.duration}</div>
                              </div>
                            </div>
                            <p className="mt-3 text-slate-600 text-sm">{bid.proposal}</p>
                            <div className="mt-4 flex gap-2">
                              <Button size="sm">Accept Bid</Button>
                              <Button size="sm" variant="outline">Message</Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )) : (
                      <div className="text-center py-8">
                        <DocumentIcon className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                        <p className="text-slate-600">No bids yet. Be the first to submit a proposal!</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Budget Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <div className="mb-6">
                <div className="text-sm text-slate-500 mb-1">Project Budget</div>
                <div className="text-3xl font-bold text-primary">${project.budget.min.toLocaleString()} - ${project.budget.max.toLocaleString()}</div>
              </div>

              <div className="space-y-3 mb-6">
                <Button className="w-full" onClick={() => setShowBidModal(true)}>Submit a Bid</Button>
                <Button variant="outline" className="w-full"><ChatIcon className="w-5 h-5" /> Contact Client</Button>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <h3 className="font-semibold text-slate-900 mb-4">About the Client</h3>
                <div className="flex items-center gap-3 mb-4">
                  <Image src={project.clientAvatar} alt={project.clientName} width={48} height={48} className="rounded-full" />
                  <div>
                    <Link href={`/profile/1`} className="font-semibold text-slate-900 hover:text-primary">{project.clientName}</Link>
                    <div className="flex items-center gap-1 text-sm text-slate-500">
                      <StarIcon className="w-4 h-4 text-yellow-400" />4.8 (24 reviews)
                    </div>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex items-center gap-2"><CheckCircleIcon className="w-4 h-4 text-green-500" />Verified Client</div>
                  <div className="flex items-center gap-2"><CheckCircleIcon className="w-4 h-4 text-green-500" />18 projects completed</div>
                  <div className="flex items-center gap-2"><CheckCircleIcon className="w-4 h-4 text-green-500" />Member since 2022</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bid Modal */}
      {showBidModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-900">Submit Your Bid</h2>
              <button onClick={() => setShowBidModal(false)} className="p-2 hover:bg-slate-100 rounded-lg"><XIcon className="w-5 h-5" /></button>
            </div>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Bid Amount ($)</label>
                <input type="number" className="input-field" placeholder="Enter your bid amount" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Timeline</label>
                <input type="text" className="input-field" placeholder="e.g., 3 months" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Proposal</label>
                <textarea className="input-field h-32 resize-none" placeholder="Describe your approach and why you're the best fit..." />
              </div>
              <Button type="submit" className="w-full">Submit Bid</Button>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400 text-sm">&copy; 2026 BuildHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
