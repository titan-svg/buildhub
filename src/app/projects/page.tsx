'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { BuildingIcon, SearchIcon, FilterIcon, LocationIcon, CalendarIcon, CurrencyIcon, MenuIcon, XIcon } from '@/components/ui/Icons';
import { projects, categories } from '@/data/mockData';

export default function ProjectsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || project.category === selectedCategory;
    const matchesStatus = !selectedStatus || project.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortBy) {
      case 'budget-high': return b.budget.max - a.budget.max;
      case 'budget-low': return a.budget.min - b.budget.min;
      case 'bids': return b.bidsCount - a.bidsCount;
      default: return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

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
              <Link href="/projects" className="text-primary font-semibold">Projects</Link>
              <Link href="/suppliers" className="text-slate-600 hover:text-primary">Suppliers</Link>
              <Link href="/login"><Button variant="outline" size="sm">Sign In</Button></Link>
              <Link href="/login"><Button size="sm">Get Started</Button></Link>
            </div>
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">
            <Link href="/projects" className="block text-primary font-semibold">Projects</Link>
            <Link href="/suppliers" className="block text-slate-600">Suppliers</Link>
            <Link href="/login"><Button variant="outline" className="w-full">Sign In</Button></Link>
          </div>
        )}
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl lg:text-4xl font-bold mb-4">Browse Projects</h1>
          <p className="text-slate-200">Find your next construction opportunity</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search projects by title, description, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-12"
              />
            </div>
            <button onClick={() => setShowFilters(!showFilters)} className="flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
              <FilterIcon className="w-5 h-5" />
              Filters
              {(selectedCategory || selectedStatus) && (
                <span className="bg-primary text-white text-xs px-2 py-0.5 rounded-full">
                  {[selectedCategory, selectedStatus].filter(Boolean).length}
                </span>
              )}
            </button>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-3 border border-slate-200 rounded-xl focus:border-primary outline-none">
              <option value="newest">Most Recent</option>
              <option value="budget-high">Budget: High to Low</option>
              <option value="budget-low">Budget: Low to High</option>
              <option value="bids">Most Bids</option>
            </select>
          </div>

          {showFilters && (
            <div className="mt-6 pt-6 border-t border-slate-200 grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:border-primary outline-none">
                  <option value="">All Categories</option>
                  {categories.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
                <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:border-primary outline-none">
                  <option value="">All Status</option>
                  <option value="open">Open for Bids</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div className="flex items-end">
                <button onClick={() => { setSelectedCategory(''); setSelectedStatus(''); }} className="text-sm text-primary hover:underline">
                  Clear filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-slate-600"><span className="font-semibold text-slate-900">{sortedProjects.length}</span> projects found</p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProjects.map((project) => (
            <Link href={`/project/${project.id}`} key={project.id}>
              <div className="project-card group h-full">
                <div className="relative h-48 overflow-hidden">
                  <Image src={project.image} alt={project.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 badge badge-info">{project.category}</div>
                  <div className={`absolute top-4 right-4 badge ${project.status === 'open' ? 'badge-success' : project.status === 'in_progress' ? 'badge-warning' : 'badge-secondary'}`}>
                    {project.status === 'open' ? 'Open' : project.status === 'in_progress' ? 'In Progress' : 'Completed'}
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-slate-900 mb-2 line-clamp-1">{project.title}</h3>
                  <p className="text-slate-600 text-sm mb-4 line-clamp-2 flex-1">{project.description}</p>
                  <div className="space-y-2 text-sm text-slate-500 mb-4">
                    <div className="flex items-center gap-2"><LocationIcon className="w-4 h-4" />{project.location}</div>
                    <div className="flex items-center gap-2"><CalendarIcon className="w-4 h-4" />Deadline: {new Date(project.deadline).toLocaleDateString()}</div>
                    <div className="flex items-center gap-2"><CurrencyIcon className="w-4 h-4" />${project.budget.min.toLocaleString()} - ${project.budget.max.toLocaleString()}</div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <Image src={project.clientAvatar} alt={project.clientName} width={32} height={32} className="rounded-full" />
                      <span className="text-sm text-slate-600">{project.clientName}</span>
                    </div>
                    <span className="text-sm text-slate-500">{project.bidsCount} bids</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {sortedProjects.length === 0 && (
          <div className="text-center py-16">
            <SearchIcon className="w-16 h-16 mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No projects found</h3>
            <p className="text-slate-600 mb-6">Try adjusting your search or filters</p>
            <button onClick={() => { setSearchTerm(''); setSelectedCategory(''); setSelectedStatus(''); }} className="text-primary font-semibold hover:underline">
              Clear all filters
            </button>
          </div>
        )}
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
