'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import { BuildingIcon, LocationIcon, PhoneIcon, EmailIcon, StarIcon, CheckCircleIcon, CalendarIcon, BriefcaseIcon, ChatIcon, XIcon, MenuIcon } from '@/components/ui/Icons';
import { users, reviews } from '@/data/mockData';

export default function ProfilePage() {
  const params = useParams();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('portfolio');

  const user = users.find((u) => u.id === params.id);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Profile not found</h1>
          <Link href="/projects"><Button>Browse Projects</Button></Link>
        </div>
      </div>
    );
  }

  const roleColors: Record<string, string> = {
    client: 'bg-primary/10 text-primary',
    architect: 'bg-secondary/10 text-secondary',
    contractor: 'bg-green-100 text-green-600',
    supplier: 'bg-purple-100 text-purple-600',
  };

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
            </div>
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </nav>

      {/* Profile Header */}
      <div className="bg-gradient-to-r from-primary to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative">
              <Image src={user.avatar} alt={user.name} width={120} height={120} className="rounded-full border-4 border-white shadow-lg" />
              {user.verified && (
                <div className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
                  <CheckCircleIcon className="w-5 h-5 text-white" />
                </div>
              )}
            </div>
            <div className="text-center md:text-left text-white">
              <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
              {user.company && <p className="text-lg text-white/80 mb-2">{user.company}</p>}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm">
                <span className={`role-badge ${roleColors[user.role]}`}>{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</span>
                <span className="flex items-center gap-1"><LocationIcon className="w-4 h-4" />{user.location}</span>
                <span className="flex items-center gap-1"><StarIcon className="w-4 h-4 text-yellow-400" />{user.rating} ({user.reviewCount} reviews)</span>
              </div>
            </div>
            <div className="md:ml-auto flex gap-3">
              <Button variant="secondary"><ChatIcon className="w-5 h-5" /> Message</Button>
              <Button className="bg-white text-primary hover:bg-slate-100">Hire</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-sm">
              <div className="border-b border-slate-100 flex">
                <button onClick={() => setActiveTab('portfolio')} className={activeTab === 'portfolio' ? 'tab-button-active' : 'tab-button'}>Portfolio</button>
                <button onClick={() => setActiveTab('reviews')} className={activeTab === 'reviews' ? 'tab-button-active' : 'tab-button'}>Reviews ({user.reviewCount})</button>
                <button onClick={() => setActiveTab('about')} className={activeTab === 'about' ? 'tab-button-active' : 'tab-button'}>About</button>
              </div>

              <div className="p-6">
                {activeTab === 'portfolio' && user.portfolio && (
                  <div className="grid md:grid-cols-2 gap-4">
                    {user.portfolio.map((item) => (
                      <div key={item.id} className="group relative rounded-xl overflow-hidden">
                        <div className="relative h-48">
                          <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                          <div className="absolute bottom-4 left-4 text-white">
                            <h3 className="font-bold">{item.title}</h3>
                            <p className="text-sm text-white/80">{item.category} - {item.year}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'portfolio' && !user.portfolio && (
                  <div className="text-center py-12">
                    <BriefcaseIcon className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                    <p className="text-slate-600">No portfolio items yet</p>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    {reviews.map((review) => (
                      <div key={review.id} className="border-b border-slate-100 pb-6 last:border-0 last:pb-0">
                        <div className="flex items-start gap-4">
                          <Image src={review.authorAvatar} alt={review.authorName} width={48} height={48} className="rounded-full" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <span className="font-semibold text-slate-900">{review.authorName}</span>
                                <p className="text-sm text-slate-500">{review.projectTitle}</p>
                              </div>
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <StarIcon key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400' : 'text-slate-200'}`} />
                                ))}
                              </div>
                            </div>
                            <p className="text-slate-600">{review.comment}</p>
                            <p className="text-sm text-slate-400 mt-2">{new Date(review.date).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'about' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-3">Bio</h3>
                      <p className="text-slate-600">{user.bio}</p>
                    </div>
                    {user.specializations && (
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 mb-3">Specializations</h3>
                        <div className="flex flex-wrap gap-2">
                          {user.specializations.map((spec) => (
                            <span key={spec} className="px-3 py-1 bg-primary/10 text-primary rounded-lg text-sm font-medium">{spec}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-slate-900 mb-4">Statistics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Completed Projects</span>
                  <span className="font-bold text-slate-900">{user.completedProjects}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Rating</span>
                  <span className="flex items-center gap-1 font-bold text-slate-900">
                    <StarIcon className="w-4 h-4 text-yellow-400" />{user.rating}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Reviews</span>
                  <span className="font-bold text-slate-900">{user.reviewCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Member Since</span>
                  <span className="font-bold text-slate-900">{new Date(user.memberSince).getFullYear()}</span>
                </div>
              </div>
            </div>

            {/* Contact Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-slate-900 mb-4">Contact Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-slate-600">
                  <EmailIcon className="w-5 h-5 text-primary" />
                  {user.email}
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <PhoneIcon className="w-5 h-5 text-primary" />
                  {user.phone}
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <LocationIcon className="w-5 h-5 text-primary" />
                  {user.location}
                </div>
              </div>
            </div>

            {/* Verification */}
            {user.verified && (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                <div className="flex items-center gap-3 text-green-700">
                  <CheckCircleIcon className="w-6 h-6" />
                  <div>
                    <div className="font-semibold">Verified Professional</div>
                    <div className="text-sm text-green-600">Identity and credentials verified</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400 text-sm">&copy; 2026 BuildHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
