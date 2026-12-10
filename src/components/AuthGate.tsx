import {Database, FolderTree, Lock, ShieldCheck} from 'lucide-react';
import React from 'react';
import {NusaLogo} from './NusaLogo';

interface AuthGateProps {
  onSignIn: () => void;
  loading: boolean;
  error: string | null;
}

export const AuthGate: React.FC<AuthGateProps> = ({onSignIn, loading, error}) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center items-center p-6">
      <div className="w-full max-w-4xl bg-white border border-[#E2E8F0] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Informational Panel */}
        <div className="lg:col-span-7 p-8 sm:p-10 border-b lg:border-b-0 lg:border-r border-[#E2E8F0] flex flex-col justify-between bg-[#FFFFFF]">
          <div>
            <NusaLogo subtitle="Smart Cloud Storage Management" />
            <h1 className="mt-8 font-display text-2xl sm:text-3xl font-bold text-[#172554] tracking-tight leading-snug text-balance">
              Academic Cloud Storage &amp; Document Management
            </h1>
            <p className="mt-3 text-sm text-[#64748B] leading-relaxed max-w-lg">
              Organize academic buckets, structured folder hierarchies, and verified institutional documents inside a unified cloud workspace backed by Firestore and object storage.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="w-8 h-8 rounded-md bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center mb-2.5">
                  <Database size={16} />
                </div>
                <p className="text-sm font-semibold text-[#172554]">5 Academic Buckets</p>
                <p className="text-xs text-[#64748B] mt-1">
                  Structured separation for students, lecturers, courses, admin, and archives.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="w-8 h-8 rounded-md bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center mb-2.5">
                  <FolderTree size={16} />
                </div>
                <p className="text-sm font-semibold text-[#172554]">Real Cloud Upload</p>
                <p className="text-xs text-[#64748B] mt-1">
                  Persistent storage for PDF, DOCX, XLSX, and JPG with instant global search.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex items-center gap-2 text-xs text-[#64748B]">
            <ShieldCheck size={15} className="text-[#2563EB] shrink-0" />
            <span>Protected by Firebase Authentication &amp; Firestore Security Rules</span>
          </div>
        </div>

        {/* Right Sign-in Panel */}
        <div className="lg:col-span-5 p-8 sm:p-10 bg-[#F8FAFC] flex flex-col justify-center">
          <div className="w-10 h-10 rounded-lg bg-[#172554] text-white flex items-center justify-center mb-5">
            <Lock size={18} />
          </div>
          <h2 className="font-display text-xl font-semibold text-[#172554]">
            Administrator Sign In
          </h2>
          <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">
            Authenticate with your Google account to manage buckets, folders, and cloud documents.
          </p>

          {error ? (
            <div className="mt-5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 leading-relaxed">
              {error}
            </div>
          ) : null}

          <button
            type="button"
            onClick={onSignIn}
            disabled={loading}
            className="mt-6 w-full inline-flex items-center justify-center gap-3 px-4 py-3 bg-[#172554] hover:bg-[#1E3A8A] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer disabled:opacity-60"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#FFFFFF"
                d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z"
              />
            </svg>
            {loading ? 'Authenticating...' : 'Continue with Google'}
          </button>

          <p className="mt-5 text-xs text-[#64748B] leading-relaxed">
            First-time sign-in automatically provisions the 5 default academic buckets and 16 folder directories in Cloud Firestore.
          </p>
        </div>
      </div>
    </div>
  );
};
