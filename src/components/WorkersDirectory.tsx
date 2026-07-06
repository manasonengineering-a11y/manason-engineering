/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from './AppContext';
import { useLanguage } from './LanguageContext';
import { User, UserType } from '../types';
import { Search, MapPin, CheckCircle, Clock, Award, Shield, UserCheck, Star, Sparkles } from 'lucide-react';

export default function WorkersDirectory() {
  const { users, currentUser, addJob, updateUserProfile, setIsAuthOpen } = useApp();
  const { t } = useLanguage();
  
  // Search state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('All');
  
  // Hiring Modal state
  const [hiringTarget, setHiringTarget] = useState<User | null>(null);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [jobPrice, setJobPrice] = useState('');

  const toggleFavorite = async (workerId: string) => {
    if (!currentUser) {
      setIsAuthOpen(true);
      return;
    }
    const currentFavorites = currentUser.favorites || [];
    const isFav = currentFavorites.includes(workerId);
    let nextFavorites;
    if (isFav) {
      nextFavorites = currentFavorites.filter(id => id !== workerId);
    } else {
      nextFavorites = [...currentFavorites, workerId];
    }
    await updateUserProfile(currentUser.id, { favorites: nextFavorites });
  };
  const [mapLocationText, setMapLocationText] = useState('KG 12 Ave, Remera, Kigali');
  const [mapCoordinates, setMapCoordinates] = useState({ lat: -1.9547, lng: 30.0824 });
  const [isHiredSuccess, setIsHiredSuccess] = useState(false);

  // Filter list to only show Workers, Technicals, Helpers, Companies, and Groups
  const allowedTypes = [
    UserType.TECHNICAL,
    UserType.HELPER,
    UserType.COMPANY,
    UserType.GROUP
  ];

  const workers = users.filter(u => {
    // Correct type
    if (!allowedTypes.includes(u.type)) return false;
    
    // Role filter
    if (selectedRole !== 'All' && u.type !== selectedRole) return false;

    // Search filter
    const lowerSearch = searchTerm.toLowerCase();
    const matchesName = u.name.toLowerCase().includes(lowerSearch);
    const matchesSpecialty = u.specialty?.toLowerCase().includes(lowerSearch);
    const matchesSkills = u.skills?.some(skill => skill.toLowerCase().includes(lowerSearch));
    const matchesAddress = u.address?.toLowerCase().includes(lowerSearch);

    return matchesName || matchesSpecialty || matchesSkills || matchesAddress;
  });

  const handleHireSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !hiringTarget) return;

    addJob({
      clientId: currentUser.id,
      clientName: currentUser.name,
      workerId: hiringTarget.id,
      workerName: hiringTarget.name,
      workerType: hiringTarget.type,
      title: jobTitle,
      description: jobDesc,
      price: Number(jobPrice),
      location: {
        lat: mapCoordinates.lat,
        lng: mapCoordinates.lng,
        address: mapLocationText
      }
    });

    setIsHiredSuccess(true);
    setTimeout(() => {
      setIsHiredSuccess(false);
      setHiringTarget(null);
      setJobTitle('');
      setJobDesc('');
      setJobPrice('');
    }, 2500);
  };

  const selectRandomKigaliCoords = (sector: string) => {
    let coords = { lat: -1.9547, lng: 30.0824 }; // Remera
    if (sector.includes('Kicukiro')) coords = { lat: -1.9705, lng: 30.1044 };
    if (sector.includes('Nyarugenge')) coords = { lat: -1.9441, lng: 30.0619 };
    if (sector.includes('Gasabo') || sector.includes('Kacyiru')) coords = { lat: -1.9352, lng: 30.0812 };
    if (sector.includes('Musanze')) coords = { lat: -1.5039, lng: 29.6341 };
    
    setMapCoordinates(coords);
  };

  return (
    <section id="workers-directory" className="py-12 bg-slate-50 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold mb-3 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Verified Rwanda Talent Directory
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            {t('findWorkers')} / {t('companies')} / {t('groups')}
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Search our audited directory of local bricklayers, plumbers, structural engineers, construction cooperatives, and companies in Kigali, Musanze, Rubavu, and more.
          </p>
        </div>

        {/* Filters Panel */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-200 mb-8 flex flex-col md:flex-row gap-4 items-center">
          
          {/* Search bar */}
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>

          {/* Role selector buttons */}
          <div className="flex flex-wrap gap-2 justify-center w-full md:w-auto">
            {['All', UserType.TECHNICAL, UserType.HELPER, UserType.COMPANY, UserType.GROUP].map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border ${
                  selectedRole === role
                    ? 'bg-blue-800 text-white border-blue-800 shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200'
                }`}
              >
                {role === 'All' ? t('all') : role}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 flex justify-between items-center px-2 text-sm text-slate-500 font-medium">
          <span>Found {workers.length} professionals matching filters</span>
          <span className="flex items-center gap-1 text-emerald-600 text-xs bg-emerald-50 px-2.5 py-1 rounded-full font-bold border border-emerald-200">
            <Shield className="w-3.5 h-3.5" /> 100% Escrow Insured Contracts
          </span>
        </div>

        {/* Directory Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workers.map((worker) => (
            <div
              key={worker.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg border border-slate-200 overflow-hidden flex flex-col transition-all duration-300 group hover:-translate-y-1"
            >
              
              {/* Card top banner/color depending on type */}
              <div className={`h-2 w-full ${
                worker.type === UserType.COMPANY ? 'bg-emerald-600' :
                worker.type === UserType.GROUP ? 'bg-purple-600' :
                worker.type === UserType.TECHNICAL ? 'bg-blue-600' : 'bg-amber-500'
              }`} />

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Avatar / Name / Title */}
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={worker.avatarUrl}
                      alt={worker.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-xl object-cover shadow-sm bg-slate-100 border border-slate-200"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          worker.type === UserType.COMPANY ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' :
                          worker.type === UserType.GROUP ? 'bg-purple-50 text-purple-800 border border-purple-200' :
                          worker.type === UserType.TECHNICAL ? 'bg-blue-50 text-blue-800 border border-blue-200' :
                          'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}>
                          {worker.type}
                        </span>
                        
                        {worker.isVerified && (
                          <span className="flex items-center gap-0.5 text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full border border-blue-200">
                            <UserCheck className="w-3 h-3 text-blue-700" /> {t('verifiedBadge')}
                          </span>
                        )}
                      </div>
                      
                      <h3 className="font-bold text-slate-900 text-base mt-1.5 group-hover:text-blue-800 transition-colors">
                        {worker.name}
                      </h3>

                      {worker.specialty && (
                        <p className="text-xs text-blue-800 font-semibold mt-1">
                          {worker.specialty}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Skills tags */}
                  {worker.skills && worker.skills.length > 0 && (
                    <div className="mb-4">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        {t('skills')}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {worker.skills.slice(0, 4).map((skill) => (
                          <span
                            key={skill}
                            className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md text-[10px] font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                        {worker.skills.length > 4 && (
                          <span className="text-[10px] text-slate-400 font-semibold px-1 py-0.5">
                            +{worker.skills.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Credentials / Details */}
                  <div className="grid grid-cols-2 gap-3 mb-4 pt-3 border-t border-slate-100 text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wide">
                        {t('experience')}
                      </span>
                      <span className="font-bold text-slate-800 flex items-center gap-1 mt-0.5">
                        <Award className="w-3.5 h-3.5 text-blue-700" />
                        {worker.experience || 'Verified Rookie'}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wide">
                        Expected Price
                      </span>
                      <span className="font-bold text-slate-800 mt-0.5 block">
                        {worker.prices || 'Custom quote'}
                      </span>
                    </div>

                    {worker.certificates && worker.certificates.length > 0 && (
                      <div className="col-span-2">
                        <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wide">
                          {t('certificates')}
                        </span>
                        <span className="text-slate-700 truncate block font-medium mt-0.5">
                          {worker.certificates[0]}
                        </span>
                      </div>
                    )}

                    {worker.groupMembers && (
                      <div className="col-span-2">
                        <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wide">
                          Group Members
                        </span>
                        <span className="text-slate-700 truncate block font-medium mt-0.5">
                          {worker.groupMembers.join(', ')}
                        </span>
                      </div>
                    )}

                    {worker.address && (
                      <div className="col-span-2">
                        <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wide">
                          Office / Base Location
                        </span>
                        <span className="text-slate-700 font-medium mt-0.5 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {worker.address}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Hire / Connect Button */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  {/* Availability badge */}
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${
                      worker.availability === 'Available' ? 'bg-emerald-500 animate-pulse' :
                      worker.availability === 'Busy' ? 'bg-amber-500' : 'bg-rose-500'
                    }`} />
                    <span className="text-xxs font-bold text-slate-500 uppercase tracking-wide">
                      {worker.availability || 'Available'}
                    </span>
                  </div>

                  {currentUser ? (
                    currentUser.id === worker.id ? (
                      <span className="text-xs text-slate-400 font-semibold italic">Your Profile</span>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          onClick={() => toggleFavorite(worker.id)}
                          className={`p-2 rounded-lg border transition-all ${
                            (currentUser.favorites || []).includes(worker.id)
                              ? 'text-amber-500 border-amber-300 bg-amber-50/50'
                              : 'text-slate-400 border-slate-200 hover:text-amber-500 hover:bg-slate-50'
                          }`}
                          title="Save Favorite Worker"
                        >
                          <Star className={`w-4 h-4 ${(currentUser.favorites || []).includes(worker.id) ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          onClick={() => {
                            setHiringTarget(worker);
                            setJobPrice(worker.prices ? worker.prices.replace(/[^0-9]/g, '') : '100000');
                          }}
                          className="px-4 py-2 bg-blue-800 text-white rounded-lg font-bold text-xs hover:bg-blue-900 shadow-sm hover:shadow-md transition-all uppercase tracking-wide"
                        >
                          {t('hireNow')}
                        </button>
                      </div>
                    )
                  ) : (
                    <button
                      onClick={() => setIsAuthOpen(true)}
                      className="px-4 py-2 bg-slate-200 text-slate-700 hover:bg-slate-300 rounded-lg font-bold text-xs transition-all uppercase tracking-wide"
                    >
                      Login to Hire
                    </button>
                  )}
                </div>

              </div>
            </div>
          ))}

          {workers.length === 0 && (
            <div className="col-span-full bg-white rounded-2xl p-12 text-center border border-slate-200">
              <Search className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="font-bold text-slate-800 text-lg">No Construction Professionals Found</h3>
              <p className="text-slate-500 text-sm max-w-md mx-auto mt-1">
                We couldn't find anyone matching your search filters. Try loosening your terms or explore another specialty.
              </p>
            </div>
          )}
        </div>

      </div>

      {/* HIRING ESCROW SETUP MODAL */}
      {hiringTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden animate-in fade-in duration-200">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg text-slate-900 uppercase">
                  Contract with {hiringTarget.name}
                </h3>
                <p className="text-xs text-slate-500">
                  Secured by Manason Engineering 100% Escrow Protection
                </p>
              </div>
              <button
                onClick={() => setHiringTarget(null)}
                className="text-slate-400 hover:text-slate-700 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            {isHiredSuccess ? (
              <div className="p-8 text-center text-slate-800">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200 animate-bounce">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-lg">Escrow Agreement Registered!</h4>
                <p className="text-sm text-slate-500 mt-2">
                  Contract uploaded. Outbound SMS & WhatsApp alerts have been sent. Deposit money to secure starting work!
                </p>
              </div>
            ) : (
              <form onSubmit={handleHireSubmit} className="p-6 space-y-4">
                
                {/* Project Title */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">
                    Job Contract Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Masonry wall plastering in Gikondo"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                  />
                </div>

                {/* Project Description */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">
                    Scope of Work & Deliverables
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Provide precise details of the construction task. Emmanuel needs this to know exactly what to build."
                    value={jobDesc}
                    onChange={(e) => setJobDesc(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                  />
                </div>

                {/* Contract Price / Budget */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">
                    Escrow Budget / Price (in RWF)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-slate-400 text-sm font-bold">RWF</span>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 150000"
                      value={jobPrice}
                      onChange={(e) => setJobPrice(e.target.value)}
                      className="w-full pl-12 pr-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 font-mono"
                    />
                  </div>
                  <p className="text-xxs text-slate-400 mt-1">
                    Note: A 10% platform commission is retained only when the job completes.
                  </p>
                </div>

                {/* Site Maps Location */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">
                    Construction Site Location / Address (Google Maps)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. KG 12 Ave, Remera, Kigali, Rwanda"
                    value={mapLocationText}
                    onChange={(e) => {
                      setMapLocationText(e.target.value);
                      selectRandomKigaliCoords(e.target.value);
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                  />
                  
                  {/* Google Maps Interactive Simulation */}
                  <div className="mt-2 h-28 bg-slate-100 rounded-lg border border-slate-200 overflow-hidden relative flex items-center justify-center text-center">
                    {/* Simulated map grid */}
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] bg-blue-100" />
                    
                    {/* Map marker */}
                    <div className="z-10 flex flex-col items-center">
                      <MapPin className="w-8 h-8 text-rose-600 animate-bounce" />
                      <span className="text-[10px] font-bold bg-white text-slate-800 px-2 py-0.5 rounded-full shadow-sm border mt-1">
                        GPS Selected ({mapCoordinates.lat.toFixed(4)}, {mapCoordinates.lng.toFixed(4)})
                      </span>
                    </div>

                    <div className="absolute bottom-1 right-1 text-[8px] font-mono text-slate-400 uppercase bg-white/80 px-1 rounded">
                      Google Maps API
                    </div>
                  </div>
                </div>

                {/* Submit Contract */}
                <button
                  type="submit"
                  className="w-full py-3 bg-blue-800 hover:bg-blue-900 text-white rounded-lg font-bold text-sm tracking-wide uppercase shadow"
                >
                  Confirm & Secure Contract Escrow
                </button>

              </form>
            )}

          </div>
        </div>
      )}

    </section>
  );
}
