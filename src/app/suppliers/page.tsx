'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { BuildingIcon, SearchIcon, FilterIcon, LocationIcon, StarIcon, CheckCircleIcon, MenuIcon, XIcon, ClockIcon, BoxIcon } from '@/components/ui/Icons';
import { suppliers } from '@/data/mockData';

export default function SuppliersPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = ['Building Materials', 'Electrical', 'Plumbing', 'Sustainable Materials', 'HVAC', 'Tools'];

  const filteredSuppliers = suppliers.filter((supplier) => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || supplier.category === selectedCategory;
    return matchesSearch && matchesCategory;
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
              <Link href="/projects" className="text-slate-600 hover:text-primary">Projects</Link>
              <Link href="/suppliers" className="text-primary font-semibold">Suppliers</Link>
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
            <Link href="/projects" className="block text-slate-600">Projects</Link>
            <Link href="/suppliers" className="block text-primary font-semibold">Suppliers</Link>
            <Link href="/login"><Button variant="outline" className="w-full">Sign In</Button></Link>
          </div>
        )}
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-secondary to-secondary-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl lg:text-4xl font-bold mb-4">Supplier Directory</h1>
          <p className="text-white/80">Find trusted suppliers for your construction materials</p>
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
                placeholder="Search suppliers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-12"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-slate-200 rounded-xl focus:border-primary outline-none"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
            </select>
          </div>
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-slate-600"><span className="font-semibold text-slate-900">{filteredSuppliers.length}</span> suppliers found</p>
        </div>

        {/* Suppliers Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredSuppliers.map((supplier) => (
            <div key={supplier.id} className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100">
                  <Image src={supplier.logo} alt={supplier.name} width={80} height={80} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-slate-900 flex items-center gap-2">
                        {supplier.name}
                        {supplier.verified && <CheckCircleIcon className="w-5 h-5 text-green-500" />}
                      </h3>
                      <span className="badge badge-info">{supplier.category}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      <StarIcon className="w-4 h-4 text-yellow-400" />
                      <span className="font-semibold">{supplier.rating}</span>
                      <span className="text-slate-400">({supplier.reviewCount})</span>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm mb-4 line-clamp-2">{supplier.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {supplier.products.slice(0, 3).map((product) => (
                      <span key={product} className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs">{product}</span>
                    ))}
                    {supplier.products.length > 3 && (
                      <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs">+{supplier.products.length - 3} more</span>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-500">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1"><LocationIcon className="w-4 h-4" />{supplier.location}</span>
                      <span className="flex items-center gap-1"><ClockIcon className="w-4 h-4" />{supplier.deliveryTime}</span>
                    </div>
                    <span className="text-xs">Min: {supplier.minOrder}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 flex gap-3">
                <Button size="sm" className="flex-1">Request Quote</Button>
                <Button size="sm" variant="outline" className="flex-1">View Products</Button>
              </div>
            </div>
          ))}
        </div>

        {filteredSuppliers.length === 0 && (
          <div className="text-center py-16">
            <BoxIcon className="w-16 h-16 mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No suppliers found</h3>
            <p className="text-slate-600 mb-6">Try adjusting your search or filters</p>
            <button onClick={() => { setSearchTerm(''); setSelectedCategory(''); }} className="text-primary font-semibold hover:underline">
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
