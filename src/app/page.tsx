'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import {
  SearchIcon,
  BuildingIcon,
  UserIcon,
  BriefcaseIcon,
  BoxIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  StarIcon,
  ShieldIcon,
  ChartIcon,
  MenuIcon,
  XIcon,
  UsersIcon,
} from '@/components/ui/Icons';
import { projects, stats, categories } from '@/data/mockData';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const featuredProjects = projects.slice(0, 3);

  const roles = [
    { icon: UserIcon, title: 'Clients', desc: 'Post projects and find the best professionals', color: 'bg-primary/10 text-primary' },
    { icon: BriefcaseIcon, title: 'Architects', desc: 'Showcase your portfolio and win projects', color: 'bg-secondary/10 text-secondary' },
    { icon: BuildingIcon, title: 'Contractors', desc: 'Bid on projects and grow your business', color: 'bg-green-100 text-green-600' },
    { icon: BoxIcon, title: 'Suppliers', desc: 'Connect with buyers and expand your reach', color: 'bg-purple-100 text-purple-600' },
  ];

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
              <span className="text-xl font-bold">
                <span className="text-primary">Build</span>
                <span className="text-secondary">Hub</span>
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link href="/projects" className="text-slate-600 hover:text-primary transition-colors">
                Projects
              </Link>
              <Link href="/suppliers" className="text-slate-600 hover:text-primary transition-colors">
                Suppliers
              </Link>
              <Link href="/login">
                <Button variant="outline" size="sm">Sign In</Button>
              </Link>
              <Link href="/login">
                <Button size="sm">Get Started</Button>
              </Link>
            </div>

            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">
            <Link href="/projects" className="block text-slate-600">Projects</Link>
            <Link href="/suppliers" className="block text-slate-600">Suppliers</Link>
            <Link href="/login"><Button variant="outline" className="w-full">Sign In</Button></Link>
            <Link href="/login"><Button className="w-full">Get Started</Button></Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-primary-900 to-primary-800 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920" alt="Construction" fill className="object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Build Better <span className="text-secondary">Together</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8">
              The construction industry marketplace connecting clients, architects, contractors, and suppliers.
              Post projects, find professionals, and manage construction efficiently.
            </p>

            {/* Search Box */}
            <div className="bg-white rounded-2xl p-4 shadow-2xl">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search projects, contractors, or services..."
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-slate-800"
                  />
                </div>
                <Link href="/projects">
                  <Button className="w-full md:w-auto whitespace-nowrap">Find Projects</Button>
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-secondary">{(stats.totalProjects / 1000).toFixed(1)}K+</div>
                <div className="text-slate-300 text-sm">Active Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-secondary">{(stats.activeContractors / 1000).toFixed(1)}K+</div>
                <div className="text-slate-300 text-sm">Professionals</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-secondary">${(stats.totalValue / 1000000000).toFixed(1)}B+</div>
                <div className="text-slate-300 text-sm">Project Value</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-secondary">{stats.averageRating}</div>
                <div className="text-slate-300 text-sm">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              One Platform, <span className="gradient-text">All Stakeholders</span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Whether you are a client, architect, contractor, or supplier - BuildHub connects you with the right people
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <div key={role.title} className="card p-6 text-center hover:shadow-xl transition-all group cursor-pointer">
                  <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 ${role.color}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{role.title}</h3>
                  <p className="text-slate-600 text-sm">{role.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                Featured <span className="gradient-text-orange">Projects</span>
              </h2>
              <p className="text-slate-600">Discover the latest opportunities in construction</p>
            </div>
            <Link href="/projects" className="hidden md:flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              View all <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <Link href={`/project/${project.id}`} key={project.id}>
                <div className="project-card group">
                  <div className="relative h-48 overflow-hidden">
                    <Image src={project.image} alt={project.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-4 left-4 badge badge-info">{project.category}</div>
                    <div className={`absolute top-4 right-4 badge ${project.status === 'open' ? 'badge-success' : 'badge-warning'}`}>
                      {project.status === 'open' ? 'Open' : 'In Progress'}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-slate-900 mb-2 line-clamp-1">{project.title}</h3>
                    <p className="text-slate-600 text-sm mb-4 line-clamp-2">{project.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold text-primary">${project.budget.min.toLocaleString()} - ${project.budget.max.toLocaleString()}</span>
                      <span className="text-slate-500">{project.bidsCount} bids</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/projects"><Button>View all projects</Button></Link>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              How <span className="gradient-text">It Works</span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Simple steps to connect and collaborate</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Create Profile', desc: 'Sign up and complete your professional profile' },
              { step: 2, title: 'Post or Browse', desc: 'Post projects or browse available opportunities' },
              { step: 3, title: 'Connect', desc: 'Review bids, communicate, and select partners' },
              { step: 4, title: 'Collaborate', desc: 'Manage projects and track progress together' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary to-primary-600 text-white flex items-center justify-center text-2xl font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Browse by <span className="gradient-text-orange">Category</span>
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Link href={`/projects?category=${category}`} key={category}>
                <div className="px-6 py-3 bg-white rounded-xl border border-slate-200 hover:border-primary hover:bg-primary/5 transition-all cursor-pointer">
                  <span className="font-medium text-slate-700">{category}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary via-primary-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Trusted by <span className="text-secondary">Industry Leaders</span>
              </h2>
              <p className="text-slate-300 mb-8">
                Join thousands of construction professionals who trust BuildHub to connect, collaborate, and complete projects successfully.
              </p>
              <div className="space-y-4">
                {[
                  'Verified professional profiles',
                  'Secure communication channels',
                  'Transparent bidding process',
                  'Project management tools',
                  'Reviews and ratings system',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircleIcon className="w-6 h-6 text-secondary flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <ShieldIcon className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="font-bold text-lg mb-1">Secure Platform</h3>
                <p className="text-slate-300 text-sm">Protected transactions</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <StarIcon className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="font-bold text-lg mb-1">Top Rated</h3>
                <p className="text-slate-300 text-sm">4.9/5 satisfaction</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <ChartIcon className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="font-bold text-lg mb-1">Growing Fast</h3>
                <p className="text-slate-300 text-sm">200% YoY growth</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <UsersIcon className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="font-bold text-lg mb-1">15K+ Users</h3>
                <p className="text-slate-300 text-sm">Active community</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Ready to Build Something Great?</h2>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            Join the fastest-growing construction marketplace. Whether you are looking to post a project or find your next opportunity, BuildHub has you covered.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login"><Button size="lg">Get Started Free <ArrowRightIcon className="w-5 h-5" /></Button></Link>
            <Link href="/projects"><Button variant="outline" size="lg">Browse Projects</Button></Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-600 rounded-xl flex items-center justify-center">
                  <BuildingIcon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">Build<span className="text-secondary">Hub</span></span>
              </div>
              <p className="text-slate-400 text-sm">The construction industry marketplace connecting all stakeholders.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Professionals</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/projects" className="hover:text-white">Find Projects</Link></li>
                <li><Link href="/login" className="hover:text-white">Create Profile</Link></li>
                <li><Link href="#" className="hover:text-white">How to Bid</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Clients</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/login" className="hover:text-white">Post a Project</Link></li>
                <li><Link href="/suppliers" className="hover:text-white">Find Suppliers</Link></li>
                <li><Link href="#" className="hover:text-white">How it Works</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="#" className="hover:text-white">About Us</Link></li>
                <li><Link href="#" className="hover:text-white">Contact</Link></li>
                <li><Link href="#" className="hover:text-white">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2026 BuildHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
