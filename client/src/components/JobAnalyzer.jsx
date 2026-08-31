import { useState } from 'react';
import { Loader2, Briefcase, Building2, UserCircle, FileText } from 'lucide-react';
import ResumePreview from './ResumePreview'; // Import the new component

export default function JobAnalyzer() {
  const [companyName, setCompanyName] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const TEST_USER_ID = '6a95ad4586a7427de296949a'; 

  const handleTailor = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/api/resume/tailor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: TEST_USER_ID,
          companyName,
          roleTitle,
          rawDescription: jobDescription,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to tailor');
      
      setResult(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* LEFT PANE: The Input Form */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:sticky lg:top-6">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-600" />
            Target Job Details
          </h2>
          
          <form onSubmit={handleTailor} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full pl-10 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="e.g. Mercurial Minds"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Role Title</label>
                <div className="relative">
                  <UserCircle className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    value={roleTitle}
                    onChange={(e) => setRoleTitle(e.target.value)}
                    className="w-full pl-10 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="e.g. Full-Stack Developer"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Job Description</label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="w-full h-64 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-y text-sm"
                placeholder="Paste the full job description here..."
                required
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm border border-red-100">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || !jobDescription || !companyName || !roleTitle}
              className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 transition-colors shadow-sm"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing & Tailoring...
                </>
              ) : (
                'Generate Tailored Resume'
              )}
            </button>
          </form>
        </div>

        {/* RIGHT PANE: The Live Preview */}
        <div className="h-full">
          {result ? (
            <ResumePreview data={result} />
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-12 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 text-center">
              <FileText className="w-12 h-12 mb-4 text-slate-300" />
              <p>Paste a job description and click generate to see your tailored resume preview here.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}