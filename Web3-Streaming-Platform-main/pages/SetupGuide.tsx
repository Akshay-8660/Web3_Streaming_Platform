import React from 'react';
import { Terminal, Shield, PlayCircle, Server, Database } from 'lucide-react';

const SetupGuide = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="border-b border-gray-800 pb-6">
        <h1 className="text-3xl font-bold mb-2 text-brand-orange">StreamChain Setup Guide</h1>
        <p className="text-gray-400">Complete instructions to run and use the platform.</p>
      </div>

      <div className="space-y-6">
        {/* Section 1: Prerequisites */}
        <section className="bg-brand-panel p-6 rounded-xl border border-gray-800">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Terminal className="text-brand-orange w-5 h-5" /> 1. Prerequisites
          </h2>
          <ul className="list-disc list-inside space-y-2 text-gray-300 ml-2">
            <li>Node.js 18+ installed on your local machine.</li>
            <li>A modern web browser with the <strong>MetaMask</strong> extension installed.</li>
            <li><strong>Sepolia Testnet ETH</strong> in your MetaMask wallet.</li>
            <li>A <strong>Supabase</strong> account.</li>
          </ul>
        </section>

        {/* Section 2: Supabase Storage Setup */}
        <section className="bg-brand-panel p-6 rounded-xl border border-gray-800">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Database className="text-brand-orange w-5 h-5" /> 2. Supabase Storage Configuration
          </h2>
          <div className="bg-black p-4 rounded-lg font-mono text-sm border border-gray-700 space-y-4">
            <div>
              <p className="text-gray-500 mb-1"># 1. Create Project</p>
              <p className="text-gray-300">Go to supabase.com and create a new project.</p>
            </div>
            <div>
              <p className="text-gray-500 mb-1"># 2. Create Storage Bucket</p>
              <p className="text-gray-300">Navigate to "Storage", click "New Bucket", and name it <strong>videos</strong>.</p>
              <p className="text-gray-400 text-xs mt-1">Ensure "Public Bucket" is CHECKED.</p>
            </div>
            <div>
              <p className="text-gray-500 mb-1"># 3. Set Storage Policy</p>
              <p className="text-gray-300">Add a new policy to the "videos" bucket:</p>
              <ul className="list-disc list-inside ml-4 text-gray-400 mt-1">
                <li>Policy Name: "Allow Public Uploads" (for demo)</li>
                <li>Allowed Operations: SELECT, INSERT, UPDATE</li>
                <li>Target roles: anon (or authenticated)</li>
              </ul>
            </div>
            <div>
              <p className="text-gray-500 mb-1"># 4. Update Environment</p>
              <p className="text-gray-400">Add the following to your <span className="text-white">.env.local</span> file:</p>
              <pre className="text-green-400 mt-2 overflow-x-auto">
NEXT_PUBLIC_SUPABASE_URL=https://ksxukccgpgztqfphfbqo.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtzeHVrY2NncGd6dHFmcGhmYnFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3ODE2MjYsImV4cCI6MjA4MDM1NzYyNn0.6m4_RVU7dNUotWLPrVZg2wNmkntA6-DYbW767_6lS7E
              </pre>
            </div>
          </div>
        </section>

        {/* Section 3: Using the App */}
        <section className="bg-brand-panel p-6 rounded-xl border border-gray-800">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <PlayCircle className="text-brand-orange w-5 h-5" /> 3. Using the App
          </h2>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-brand-orange/10 rounded-lg flex items-center justify-center text-brand-orange flex-shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold mb-1">Authentication (MFA)</h3>
                <p className="text-sm text-gray-400">
                  Log in {'->'} Scan QR Code {'->'} Enter 123456.


                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-brand-orange/10 rounded-lg flex items-center justify-center text-brand-orange flex-shrink-0">
                <Server className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold mb-1">Video Upload (Supabase)</h3>
                <p className="text-sm text-gray-400">
                  Navigate to the "Upload" tab. Select a video file. 
                  The app uses the Supabase SDK to upload directly to your "videos" bucket.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SetupGuide;