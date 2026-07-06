/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from './AppContext';
import { useLanguage } from './LanguageContext';
import { UserType } from '../types';
import { X, Lock, Mail, Phone, Shield, FileText, Upload, Briefcase, DollarSign, Clock, Users, Building, HelpCircle } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { login, register } = useApp();
  const { t } = useLanguage();
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Primary Info fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [userType, setUserType] = useState<UserType>(UserType.CLIENT);
  const [password, setPassword] = useState('');

  // Verification fields
  const [idType, setIdType] = useState<'National ID' | 'Passport'>('National ID');
  const [idNumber, setIdNumber] = useState('');
  const [isDocumentUploaded, setIsDocumentUploaded] = useState(false);

  // Pro specific fields
  const [skillsText, setSkillsText] = useState('');
  const [experience, setExperience] = useState('');
  const [prices, setPrices] = useState('');
  const [availability, setAvailability] = useState<'Available' | 'Busy' | 'Unavailable'>('Available');
  const [certificates, setCertificates] = useState('');
  const [specialty, setSpecialty] = useState('');

  // Group fields
  const [groupMembersText, setGroupMembersText] = useState('');

  // Company / Supplier fields
  const [companyName, setCompanyName] = useState('');
  const [address, setAddress] = useState('');

  if (!isOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email && !phone) {
      setError('Please provide email or phone number.');
      return;
    }

    const identifier = email || phone;
    try {
      const success = await login(identifier, password);
      if (success) {
        setSuccessMsg('Successfully logged in! Opening your dashboard...');
        setTimeout(() => {
          setSuccessMsg('');
          onClose();
        }, 1500);
      } else {
        setError('No registered account found with that email or phone number.');
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed.');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !phone || !password || !idNumber) {
      setError('Please fill in all required primary fields and your ID/Passport number.');
      return;
    }

    // Role-specific validation
    if (userType === UserType.TECHNICAL || userType === UserType.HELPER) {
      if (!skillsText) {
        setError('Please list at least some of your skills.');
        return;
      }
    }

    if (userType === UserType.COMPANY && !companyName) {
      setError('Please provide your construction company name.');
      return;
    }

    if (userType === UserType.GROUP && !groupMembersText) {
      setError('Please provide a list of group members.');
      return;
    }

    const skills = skillsText ? skillsText.split(',').map(s => s.trim()) : undefined;
    const groupMembers = groupMembersText ? groupMembersText.split(',').map(m => m.trim()) : undefined;

    try {
      await register({
        name,
        email,
        phone,
        type: userType,
        idNumber,
        skills,
        experience: experience || undefined,
        prices: prices || undefined,
        availability,
        certificates: certificates ? [certificates] : undefined,
        specialty: specialty || undefined,
        groupMembers,
        companyName: companyName || undefined,
        address: address || undefined
      });

      setSuccessMsg(`Registration Successful! You are logged in as a ${userType}.`);
      setTimeout(() => {
        setSuccessMsg('');
        onClose();
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to register profile.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in duration-300">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-blue-600" />
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                {isLoginMode ? 'MANASON SECURITY GATEWAY' : 'JOIN RWANDA’S PREMIUM BUILDERS'}
              </h2>
              <p className="text-xs text-slate-500">
                {isLoginMode ? 'Enter your credentials to access your dashboard' : 'Submit your identity details & credentials for verified access'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Info banners */}
        {error && (
          <div className="mx-6 mt-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm border border-red-200">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="mx-6 mt-4 p-3 bg-emerald-50 text-emerald-800 rounded-lg text-sm border border-emerald-200 font-medium">
            {successMsg}
          </div>
        )}

        {/* Modal Scroll Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {isLoginMode ? (
            /* LOGIN FORM */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">
                  Email Address or Rwandan Phone Number
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. manasonengineering@gmail.com or +250790009922"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setPhone(e.target.value);
                    }}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all text-slate-800"
                  />
                </div>
                <p className="text-xxs text-slate-400 mt-1">
                  Demo note: Enter <strong>manasonengineering@gmail.com</strong> or <strong>+250790009922</strong> to log in as system Admin instantly!
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">
                  Secure Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all text-slate-800"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-bold text-sm tracking-wide shadow-md transition-all uppercase"
              >
                Secure Login
              </button>
            </form>
          ) : (
            /* REGISTRATION FORM */
            <form onSubmit={handleRegisterSubmit} className="space-y-6 text-slate-800">
              
              {/* Core User Settings */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-4">
                <h3 className="font-bold text-sm text-blue-900 border-b pb-1">1. Primary Profile Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Full Legal Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jean Bosco Habimana"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">User Account Type</label>
                    <select
                      value={userType}
                      onChange={(e) => setUserType(e.target.value as UserType)}
                      className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 bg-white"
                    >
                      {Object.values(UserType)
                        .filter(type => type !== UserType.ADMIN)
                        .map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. bosco@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Rwandan Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +250788123456"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Choose Password</label>
                  <input
                    type="password"
                    required
                    placeholder="Min 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Identity Verification Section */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-4">
                <h3 className="font-bold text-sm text-blue-900 border-b pb-1 flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-emerald-600" />
                  2. Government Identity Verification (Required for Escrow safety)
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Verification Document</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-1 text-sm text-slate-700 cursor-pointer">
                        <input
                          type="radio"
                          name="id_type"
                          checked={idType === 'National ID'}
                          onChange={() => setIdType('National ID')}
                          className="text-blue-600 focus:ring-blue-500"
                        />
                        Rwanda National ID
                      </label>
                      <label className="flex items-center gap-1 text-sm text-slate-700 cursor-pointer">
                        <input
                          type="radio"
                          name="id_type"
                          checked={idType === 'Passport'}
                          onChange={() => setIdType('Passport')}
                          className="text-blue-600 focus:ring-blue-500"
                        />
                        International Passport
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      {idType === 'National ID' ? 'National ID (16 Digits)' : 'Passport Number'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={idType === 'National ID' ? 'e.g. 1199580012345678' : 'e.g. PC987654'}
                      value={idNumber}
                      onChange={(e) => setIdNumber(e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Scan of ID Document</label>
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-100 transition-colors"
                       onClick={() => setIsDocumentUploaded(true)}>
                    <Upload className="w-8 h-8 text-slate-400 mb-1.5" />
                    <p className="text-xs font-semibold text-slate-700">
                      {isDocumentUploaded ? '✅ document_identity_scan.jpg Selected' : 'Drag & Drop or Click to upload ID copy'}
                    </p>
                    <p className="text-xxs text-slate-400 mt-1">PNG, JPG or PDF (Max 4MB)</p>
                  </div>
                </div>
              </div>

              {/* PROFESSIONAL PROFILE SPECIFIC FIELDS */}
              {(userType === UserType.TECHNICAL || userType === UserType.HELPER) && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-4">
                  <h3 className="font-bold text-sm text-blue-900 border-b pb-1 flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4 text-amber-600" />
                    3. Professional Construction Credentials
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">Core Specialty / Role</label>
                      <input
                        type="text"
                        placeholder="e.g. Master Plasterer, Roof framing specialist"
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">Years of Experience</label>
                      <input
                        type="text"
                        placeholder="e.g. 5 Years"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">Skills & Tools (Comma separated)</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Concrete mixing, scaffolding, plastering, stone laying"
                        value={skillsText}
                        onChange={(e) => setSkillsText(e.target.value)}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">Requested Rates/Price (e.g. daily, hourly or contract-based)</label>
                      <input
                        type="text"
                        placeholder="e.g. 15,000 RWF / Day or 2,000 RWF / Hour"
                        value={prices}
                        onChange={(e) => setPrices(e.target.value)}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">Availability Status</label>
                      <select
                        value={availability}
                        onChange={(e) => setAvailability(e.target.value as any)}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 bg-white"
                      >
                        <option value="Available">Available for Contracts</option>
                        <option value="Busy">Currently busy on work site</option>
                        <option value="Unavailable">Unavailable for hiring</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">Certificates / Trade Licenses</label>
                      <input
                        type="text"
                        placeholder="e.g. IPRC Kigali Plumbing Certificate Level 3, RDB Card"
                        value={certificates}
                        onChange={(e) => setCertificates(e.target.value)}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* COOPERATIVE / GROUP FIELDS */}
              {userType === UserType.GROUP && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-4">
                  <h3 className="font-bold text-sm text-blue-900 border-b pb-1 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-purple-600" />
                    3. Cooperative / Group Details
                  </h3>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Registered Group Members (Comma separated names)</label>
                    <textarea
                      required
                      rows={2}
                      placeholder="e.g. Emmanuel Niyonkuru (Leader), Francois Nshimiye, Paul Mutabazi, Eric Tuyishime"
                      value={groupMembersText}
                      onChange={(e) => setGroupMembersText(e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">Group specialty</label>
                      <input
                        type="text"
                        placeholder="e.g. Heavy masonry, foundation steelworks, road terracing"
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">Preferred Rates range</label>
                      <input
                        type="text"
                        placeholder="e.g. 80,000 RWF / Day for full team"
                        value={prices}
                        onChange={(e) => setPrices(e.target.value)}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* COMPANY / SUPPLIER / MANUFACTURER FIELDS */}
              {(userType === UserType.COMPANY || userType === UserType.SUPPLIER || userType === UserType.MANUFACTURER) && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-4">
                  <h3 className="font-bold text-sm text-blue-900 border-b pb-1 flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-emerald-600" />
                    3. Registered Corporate Entity Information
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">Registered Business Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. CIMERWA Cement Plc or Kigali Builders Ltd"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">Physical Office Address</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. KN 4 Ave, Gikondo Industrial Zone, Kigali"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Upload Product Catalogue or Corporate Brochure (Simulated)</label>
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-100 transition-colors">
                      <FileText className="w-8 h-8 text-slate-400 mb-1.5" />
                      <p className="text-xs font-semibold text-slate-700">Attach Official Product Brochure / PDF</p>
                      <p className="text-xxs text-slate-400 mt-0.5">Will appear on your public directory card</p>
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-sm tracking-wide shadow-md transition-all uppercase"
              >
                Submit Professional Verification Registration
              </button>
            </form>
          )}
        </div>

        {/* Modal Footer toggler */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-center text-xs">
          <span className="text-slate-500 mr-1.5">
            {isLoginMode ? 'New to Manason Engineering?' : 'Already have a secure account?'}
          </span>
          <button
            onClick={() => {
              setError('');
              setIsLoginMode(!isLoginMode);
            }}
            className="text-blue-600 hover:text-blue-800 font-bold hover:underline"
          >
            {isLoginMode ? 'Register New Profile' : 'Access your dashboard (Login)'}
          </button>
        </div>

      </div>
    </div>
  );
}
