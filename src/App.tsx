/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './components/AppContext';
// @ts-ignore
import kigaliHero from './assets/images/kigali_convention_centre_1783306122390.jpg';
import { LanguageProvider, useLanguage } from './components/LanguageContext';
import Logo from './components/Logo';
import AuthModal from './components/AuthModal';
import WorkersDirectory from './components/WorkersDirectory';
import Marketplace from './components/Marketplace';
import ConsultancySection from './components/ConsultancySection';
import Dashboard from './components/Dashboard';
import NotificationLogger from './components/NotificationLogger';
import { 
  Building2, HardHat, ShieldCheck, Mail, Phone, MapPin, 
  Menu, X, Landmark, Compass, Award, Users, ShoppingBag, 
  HelpCircle, MessageCircle, FileText, ChevronRight, Globe, Sparkles, Check, RefreshCw
} from 'lucide-react';

function AppContent() {
  const { currentUser, logout, jobs, isLoading, homepage, projects, isAuthOpen, setIsAuthOpen, addClientRequest } = useApp();
  const { language, setLanguage, t } = useLanguage();
  
  const [activeView, setActiveView] = useState<'home' | 'workers' | 'products' | 'consultancy' | 'projects' | 'about' | 'contact' | 'dashboard'>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [isContactSuccess, setIsContactSuccess] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMessage.trim()) return;

    await addClientRequest({
      type: 'contact',
      clientName: currentUser ? currentUser.name : 'Guest Visitor',
      clientEmail: currentUser ? currentUser.email : 'guest@manason.engineering',
      clientPhone: currentUser ? currentUser.phone : '+250 788 000 000',
      title: contactSubject || 'Direct Inquiry',
      details: contactMessage,
      budget: '',
      additionalInfo: {
        isRegisteredUser: !!currentUser,
        userId: currentUser?.id || 'guest'
      }
    });

    setIsContactSuccess(true);
    setTimeout(() => {
      setIsContactSuccess(false);
      setContactSubject('');
      setContactMessage('');
    }, 2500);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-center p-6 relative overflow-hidden">
        {/* Dynamic blueprint grid */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:30px_30px]" />
        
        <div className="relative z-10 space-y-6 max-w-sm">
          <div className="relative mx-auto w-16 h-16 rounded-2xl bg-blue-900/40 border border-blue-500/30 flex items-center justify-center animate-spin">
            <RefreshCw className="w-8 h-8 text-blue-400" />
          </div>
          <div className="space-y-2">
            <h1 className="text-lg font-bold tracking-widest text-white uppercase font-mono">MANASON ENGINEERING</h1>
            <p className="text-xs text-slate-400 font-medium">Loading Rwanda's Complete Construction Marketplace...</p>
          </div>
          <div className="w-48 h-1 bg-slate-900 rounded-full mx-auto overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full animate-pulse w-2/3" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col justify-between text-slate-800">
      
      {/* 1. TOP GLOBAL NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            
            {/* Logo Link to Home */}
            <div className="cursor-pointer flex-shrink-0" onClick={() => { setActiveView('home'); setIsMenuOpen(false); }}>
              <Logo height={44} />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex space-x-1 items-center">
              {[
                { id: 'home', label: t('home') },
                { id: 'workers', label: t('findWorkers') },
                { id: 'products', label: t('products') },
                { id: 'consultancy', label: t('consultancy') },
                { id: 'projects', label: t('projects') },
                { id: 'about', label: t('about') },
                { id: 'contact', label: t('contact') }
              ].map((view) => (
                <button
                  key={view.id}
                  onClick={() => setActiveView(view.id as any)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    activeView === view.id
                      ? 'text-blue-800 bg-blue-50'
                      : 'text-slate-600 hover:text-blue-800 hover:bg-slate-100'
                  }`}
                >
                  {view.label}
                </button>
              ))}

              {/* Dynamic Dashboard button */}
              {currentUser && (
                <button
                  onClick={() => setActiveView('dashboard')}
                  className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    activeView === 'dashboard'
                      ? 'text-emerald-800 bg-emerald-50'
                      : 'text-emerald-700 hover:text-emerald-900 hover:bg-emerald-50/50'
                  }`}
                >
                  {t('dashboard')}
                </button>
              )}
            </nav>

            {/* Language switch & Authentication Center */}
            <div className="hidden xl:flex items-center gap-3">
              
              {/* Language Switcher */}
              <div className="flex items-center gap-1 border border-slate-200 rounded-lg p-1 bg-slate-50">
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-1 rounded text-xxs font-bold uppercase transition-all ${
                    language === 'en' ? 'bg-blue-800 text-white shadow' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('rw')}
                  className={`px-2 py-1 rounded text-xxs font-bold uppercase transition-all ${
                    language === 'rw' ? 'bg-blue-800 text-white shadow' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  RW
                </button>
              </div>

              {/* Login / Profile logic */}
              {currentUser ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg border">
                    {currentUser.name}
                  </span>
                  <button
                    onClick={() => { logout(); setActiveView('home'); }}
                    className="px-3.5 py-1.5 border border-slate-300 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    {t('logout')}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthOpen(true)}
                  className="px-4 py-2.5 bg-blue-800 hover:bg-blue-900 text-white rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm transition-all"
                >
                  {t('login')} / {t('register')}
                </button>
              )}
            </div>

            {/* Mobile Hamburger menu trigger */}
            <div className="xl:hidden flex items-center gap-2">
              {/* Mobile Language switch */}
              <button
                onClick={() => setLanguage(language === 'en' ? 'rw' : 'en')}
                className="p-2 border rounded-lg bg-slate-100 text-xs font-bold flex items-center gap-1"
              >
                <Globe className="w-4 h-4 text-blue-800" />
                <span className="uppercase">{language}</span>
              </button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <div className="xl:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-inner">
            {[
              { id: 'home', label: t('home') },
              { id: 'workers', label: t('findWorkers') },
              { id: 'products', label: t('products') },
              { id: 'consultancy', label: t('consultancy') },
              { id: 'projects', label: t('projects') },
              { id: 'about', label: t('about') },
              { id: 'contact', label: t('contact') }
            ].map((view) => (
              <button
                key={view.id}
                onClick={() => { setActiveView(view.id as any); setIsMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wide text-slate-700 hover:bg-slate-100 block"
              >
                {view.label}
              </button>
            ))}

            {currentUser && (
              <button
                onClick={() => { setActiveView('dashboard'); setIsMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wide text-emerald-800 hover:bg-emerald-50 block"
              >
                {t('dashboard')}
              </button>
            )}

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
              {currentUser ? (
                <>
                  <div className="px-3 py-2 text-xs font-bold text-slate-700 bg-slate-50 rounded border">
                    {currentUser.name} ({currentUser.type})
                  </div>
                  <button
                    onClick={() => { logout(); setActiveView('home'); setIsMenuOpen(false); }}
                    className="w-full text-center py-2 border text-xs font-bold uppercase rounded-lg text-slate-600 hover:bg-slate-100"
                  >
                    {t('logout')}
                  </button>
                </>
              ) : (
                <button
                  onClick={() => { setIsAuthOpen(true); setIsMenuOpen(false); }}
                  className="w-full text-center py-2.5 bg-blue-800 text-white text-xs font-bold uppercase rounded-lg shadow"
                >
                  {t('login')} / {t('register')}
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* 2. MAIN ACTIVE VIEW RENDERER */}
      <main className="flex-grow">
        
        {/* VIEW: HOME LANDING */}
        {activeView === 'home' && (
          <div className="animate-in fade-in duration-500">
            
            {homepage?.announcement && (
              <div className="bg-slate-900 text-amber-400 px-4 py-2.5 text-center text-[10px] sm:text-xs font-bold uppercase tracking-widest border-b border-slate-800 flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0 animate-spin" />
                <span>{homepage.announcement}</span>
              </div>
            )}
            
            {/* HERO SECTION WITH OVERLAY */}
            <div 
              id="hero"
              className="relative min-h-[85vh] flex items-center justify-center bg-cover bg-center text-white overflow-hidden py-16"
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(15, 23, 42, 0.75), rgba(30, 41, 59, 0.85)), url('${kigaliHero}')`
              }}
            >
              {/* Construction Grid Overlay */}
              <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]" />
              
              <div className="max-w-5xl mx-auto px-4 text-center relative z-10 space-y-6">
                
                {/* Custom Welcome Ribbon */}
                <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-600/40 text-blue-300 text-xs font-bold uppercase tracking-widest animate-pulse">
                  <Landmark className="w-3.5 h-3.5 text-blue-400" />
                  {homepage?.announcement ? "Verified Construction Hub Kigali" : "Kigali Convention Centre Area Hub"}
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-white uppercase max-w-4xl mx-auto font-sans">
                  {homepage?.bannerTitle || t('heroTitle')}
                </h1>

                <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto font-medium">
                  {homepage?.bannerSubtitle || t('heroSubtitle')}
                </p>

                <p className="text-xs text-yellow-400 font-mono tracking-wider font-semibold">
                  ★ {t('welcomeMessage')} ★
                </p>

                <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
                  <button
                    onClick={() => setActiveView('products')}
                    className="px-6 py-3.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg transition-transform duration-200 hover:scale-105"
                  >
                    {t('exploreMarketplace')}
                  </button>
                  <button
                    onClick={() => setActiveView('workers')}
                    className="px-6 py-3.5 bg-white text-slate-900 hover:bg-slate-100 rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg transition-transform duration-200 hover:scale-105"
                  >
                    {t('hireProfessionals')}
                  </button>
                </div>
              </div>
            </div>

            {/* BENTO GRID SERVICES ADVANTAGE */}
            <section className="py-16 bg-white border-b border-slate-200 text-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-3xl mx-auto mb-12">
                  <h2 className="text-2xl font-bold text-slate-900 uppercase tracking-tight sm:text-3xl">
                    Rwanda’s Complete Construction Ecosystem
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    Eliminating builder mistrust with real audits, licensed engineers, and dual reviews.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Service 1 */}
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/60 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 bg-blue-100 text-blue-800 rounded-xl flex items-center justify-center mb-4">
                        <HardHat className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-slate-900 text-lg uppercase tracking-wide">Verified Labor Directories</h3>
                      <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                        Find bricklayers, helpers, plumbers, electrical technicians, specialized companies, and masonry cooperatives near Kigali, Rubavu, or Musanze.
                      </p>
                    </div>
                    <button onClick={() => setActiveView('workers')} className="text-blue-800 hover:text-blue-900 text-xs font-bold uppercase tracking-wide flex items-center mt-6">
                      Browse Workers <ChevronRight className="w-4 h-4 ml-0.5" />
                    </button>
                  </div>

                  {/* Service 2 */}
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/60 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 bg-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center mb-4">
                        <ShoppingBag className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-slate-900 text-lg uppercase tracking-wide">Rwandan Materials Shop</h3>
                      <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                        Purchase materials from Rwandan manufacturers like CIMERWA, Ruliba Clays, or Ameki Paints. Secure bulk factory discounts verified by Admin.
                      </p>
                    </div>
                    <button onClick={() => setActiveView('products')} className="text-emerald-700 hover:text-emerald-800 text-xs font-bold uppercase tracking-wide flex items-center mt-6">
                      Request Catalogues <ChevronRight className="w-4 h-4 ml-0.5" />
                    </button>
                  </div>

                  {/* Service 3 */}
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/60 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 bg-purple-100 text-purple-800 rounded-xl flex items-center justify-center mb-4">
                        <Landmark className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-slate-900 text-lg uppercase tracking-wide">Engineering Advisory</h3>
                      <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                        Planning houses or civil infrastructures? Get verified feasibility consultations, architectural blueprints, and detailed Bill of Quantities (BoQ) drafts.
                      </p>
                    </div>
                    <button onClick={() => setActiveView('consultancy')} className="text-purple-700 hover:text-purple-800 text-xs font-bold uppercase tracking-wide flex items-center mt-6">
                      Schedule Briefing <ChevronRight className="w-4 h-4 ml-0.5" />
                    </button>
                  </div>
                </div>

              </div>
            </section>

            {/* TRUSTED ESCROW PAYMENT OVERVIEW */}
            <section className="py-16 bg-slate-50 text-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 shadow-md flex flex-col lg:flex-row items-center justify-between gap-10">
                  
                  <div className="max-w-xl space-y-4">
                    <div className="inline-flex items-center gap-1 text-[10px] uppercase bg-blue-100 text-blue-800 font-bold px-3 py-1 rounded-full tracking-wider">
                      <ShieldCheck className="w-4 h-4 text-blue-700" />
                      Escrow Payment Safety
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 uppercase tracking-tight">
                      {t('escrowTitle')}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {t('escrowDesc')}
                    </p>
                    <div className="space-y-2 text-xs text-slate-600 font-semibold">
                      <p className="flex items-center gap-2">✓ Clients deposit 100% of contract funds securely inside the ledger.</p>
                      <p className="flex items-center gap-2">✓ Payments are protected and frozen until the client approves the completed work.</p>
                      <p className="flex items-center gap-2">✓ Disputes are investigated directly by Manason Engineering administrators.</p>
                    </div>
                  </div>

                  {/* Flow chart illustration */}
                  <div className="bg-slate-950 text-slate-300 p-6 rounded-2xl border border-slate-800 w-full lg:max-w-sm space-y-3 font-mono text-xxs leading-relaxed">
                    <p className="text-yellow-400 font-bold border-b border-slate-800 pb-1.5 uppercase text-[9px] tracking-wider">Secure Escrow Milestone Flow</p>
                    <div className="space-y-2">
                      <p className="text-slate-400">1. Client registers Contract → <span className="text-slate-200">Deposits funds</span></p>
                      <p className="text-slate-400">2. Admin monitors deposit → <span className="text-blue-400">Secures in Escrow</span></p>
                      <p className="text-slate-400">3. Specialist travels → <span className="text-amber-400">Arrives & actively builds</span></p>
                      <p className="text-slate-400">4. Specialist completes → <span className="text-emerald-400">Client approves & releases</span></p>
                      <p className="text-slate-500 mt-2 text-[8px]">★ 10% Platform fee is retained only on successful completions.</p>
                    </div>
                  </div>

                </div>
              </div>
            </section>

          </div>
        )}

        {/* VIEW: DIRECTORIES / WORKERS */}
        {activeView === 'workers' && (
          <WorkersDirectory />
        )}

        {/* VIEW: PRODUCTS MARKETPLACE */}
        {activeView === 'products' && (
          <Marketplace />
        )}

        {/* VIEW: CONSULTANCY BRIEF */}
        {activeView === 'consultancy' && (
          <ConsultancySection />
        )}

        {/* VIEW: PROJECTS (RWANDAN BUILDINGS PORTFOLIO) */}
        {activeView === 'projects' && (
          <section id="projects-section" className="py-12 bg-white text-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-3xl font-extrabold text-slate-900 uppercase">Modern Projects in Rwanda</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Explore exemplary structures constructed in collaboration with registered contractors and premium local manufacturers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((proj) => (
                  <div key={proj.id} className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
                    <img src={proj.imageUrl} className="h-48 w-full object-cover" />
                    <div className="p-5 text-slate-800">
                      <span className="text-xxs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded uppercase">{proj.category}</span>
                      <h3 className="font-bold text-sm uppercase text-slate-900 mt-2">{proj.title}</h3>
                      <p className="text-xxs text-slate-500">{proj.contractor}</p>
                      <p className="text-xs text-slate-600 mt-2">
                        {proj.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* VIEW: ABOUT (MISSION & VISION) */}
        {activeView === 'about' && (
          <section id="about-section" className="py-12 bg-white text-slate-800">
            <div className="max-w-4xl mx-auto px-4 space-y-8">
              
              <div className="text-center">
                <h2 className="text-3xl font-extrabold text-slate-900 uppercase">Turi Bande / About Us</h2>
                <p className="mt-2 text-sm text-slate-500">Manason Engineering Ltd. building Rwanda with trust, expertise, and digital accountability.</p>
              </div>

              <div className="space-y-4 text-xs text-slate-600 leading-relaxed text-justify">
                <p>
                  <strong>MANASON ENGINEERING</strong> is Rwanda’s leading complete digital marketplace for construction procurement. Our core platform was created to unite clients, masonry specialists, helpers, engineering firms, suppliers, and manufacturers into a single, fully-verified workspace.
                </p>
                <p>
                  By addressing trust deficits, we introduced a <strong>Government ID and Passport verification process</strong> paired with a <strong>100% Secure Escrow Payment protection engine</strong>. Money remains safe with Manason Engineering and is only released to contractors when clients inspect and approve the final work quality.
                </p>
                <p>
                  In partnership with Rwanda’s leading manufacturers such as <strong>CIMERWA Cement Plc</strong>, <strong>Ameki Color Paints</strong>, and <strong>Ruliba Clays Ltd</strong>, we guarantee bulk factory-direct pricing to homeowners and civil developers. Every project is monitored via real-time GPS tracking and instant WhatsApp and SMS alerts to maximize accountability.
                </p>
              </div>

              {/* Core Values Bento */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <h4 className="font-bold text-slate-900 text-xs uppercase mb-1">Our Mission</h4>
                  <p className="text-xxs text-slate-500 leading-relaxed">
                    To digitize Rwanda’s construction ecosystem, facilitating secure labor employment, materials sourcing, and certified advisory.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <h4 className="font-bold text-slate-900 text-xs uppercase mb-1">Our Vision</h4>
                  <p className="text-xxs text-slate-500 leading-relaxed">
                    Aligning with Rwanda Vision 2050 to build resilient, smart city infrastructures and premium urban settings across East Africa.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <h4 className="font-bold text-slate-900 text-xs uppercase mb-1">Our Values</h4>
                  <p className="text-xxs text-slate-500 leading-relaxed">
                    Honesty in escrow banking, trade excellence among artisans, and 100% verified review tracking.
                  </p>
                </div>
              </div>

            </div>
          </section>
        )}

        {/* VIEW: CONTACT INFO & FORMS */}
        {activeView === 'contact' && (
          <section id="contact-section" className="py-12 bg-white text-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-3xl font-extrabold text-slate-900 uppercase">Twandikire / Contact Us</h2>
                <p className="mt-2 text-sm text-slate-500">Reach the administrative help desk in Kigali. We resolve disputes and assist with bulk order queries immediately.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Contact information (5 cols) */}
                <div className="lg:col-span-5 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-6">
                  
                  <div>
                    <h3 className="font-bold text-slate-950 text-sm uppercase">Main Office</h3>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-rose-600" /> KN 4 Rd, Remera Sector, Gasabo District, Kigali, Rwanda
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-950 text-sm uppercase">General Inquiries</h3>
                    <a href="mailto:manasonengineering@gmail.com" className="text-xs text-blue-700 hover:underline block mt-1 flex items-center gap-1.5">
                      <Mail className="w-4 h-4 text-blue-600" /> manasonengineering@gmail.com
                    </a>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-950 text-sm uppercase">Phone Help Desk</h3>
                    <a href="tel:+250790009922" className="text-xs text-blue-700 hover:underline block mt-1 flex items-center gap-1.5 font-mono">
                      <Phone className="w-4 h-4 text-blue-600" /> +250790009922
                    </a>
                  </div>

                  <div className="p-4 bg-blue-50 text-blue-900 rounded-xl text-xxs font-semibold">
                    Note: Our phone support lines are active Monday to Saturday from 07:00 AM to 08:00 PM (Kigali Time). Escrow dispute audits run 24/7.
                  </div>

                </div>

                {/* Contact submit form (7 cols) */}
                <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200">
                  {isContactSuccess ? (
                    <div className="text-center py-12 text-slate-800">
                      <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto mb-3 border border-emerald-200">
                        <Check className="w-6 h-6" />
                      </div>
                      <h4 className="font-bold">Message Dispatched Successfully!</h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                        Your help desk ticket is created. A member of our Kigali escrow mediation team will call or email you shortly.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <h3 className="font-bold text-sm text-slate-950 uppercase border-b pb-1">Email the Escrow Mediation Desk</h3>
                      
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 uppercase mb-1">Subject / Project ID</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Escrow Dispute on Contract j-123456"
                          value={contactSubject}
                          onChange={(e) => setContactSubject(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 uppercase mb-1">Message Details</label>
                        <textarea
                          required
                          rows={4}
                          placeholder="State your dispute parameters or general assistance parameters. A mediation agent will call your registered phone."
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none leading-relaxed"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-blue-800 hover:bg-blue-900 text-white rounded-lg text-xs font-bold uppercase shadow tracking-wider"
                      >
                        Send Secure Message
                      </button>
                    </form>
                  )}
                </div>

              </div>

            </div>
          </section>
        )}

        {/* VIEW: USER DASHBOARD */}
        {activeView === 'dashboard' && (
          <Dashboard />
        )}

      </main>

      {/* 3. PLATFORM GLOBAL FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-900">
            
            {/* Logo and short bio */}
            <div className="md:col-span-4 space-y-4">
              <Logo height={48} className="brightness-110" />
              <p className="text-xxs text-slate-500 leading-relaxed max-w-sm">
                Rwanda’s premiere integrated construction logistics directory and materials shop. Certified by Board of Engineers Rwanda. Trusted escrow protection.
              </p>
            </div>

            {/* Quick links */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="text-white font-bold text-xs uppercase tracking-wider">Marketplace</h4>
              <div className="grid grid-cols-2 gap-2 text-xxs font-medium">
                <button onClick={() => setActiveView('workers')} className="text-left hover:text-white transition-colors uppercase">Artisans</button>
                <button onClick={() => setActiveView('products')} className="text-left hover:text-white transition-colors uppercase">Materials</button>
                <button onClick={() => setActiveView('consultancy')} className="text-left hover:text-white transition-colors uppercase">Advisory</button>
                <button onClick={() => setActiveView('projects')} className="text-left hover:text-white transition-colors uppercase">Projects</button>
                <button onClick={() => setActiveView('about')} className="text-left hover:text-white transition-colors uppercase">Turi Bande</button>
                <button onClick={() => setActiveView('contact')} className="text-left hover:text-white transition-colors uppercase">Disputes</button>
              </div>
            </div>

            {/* Contact info card */}
            <div className="md:col-span-4 space-y-3 text-xxs">
              <h4 className="text-white font-bold text-xs uppercase tracking-wider">Help Desk & Escrow</h4>
              <p className="text-slate-500 font-medium">Gasabo District, Remera, Kigali, Rwanda</p>
              <p className="text-slate-300 font-semibold font-mono">Phone: +250790009922</p>
              <p className="text-slate-300 font-semibold">Email: manasonengineering@gmail.com</p>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-600 font-mono">
            <span>© 2026 MANASON ENGINEERING LTD. ALL RIGHTS RESERVED.</span>
            <span className="mt-2 sm:mt-0 uppercase tracking-widest text-slate-700"> Kigali, Rwanda 🇷🇼 </span>
          </div>

        </div>
      </footer>

      {/* 4. FLOATING COMMS HUB DRAWER */}
      <NotificationLogger />

      {/* 5. SECURE AUTHENTICATION MODAL */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </AppProvider>
  );
}
