import JobAnalyzer from './components/JobAnalyzer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 text-slate-900">
      <header className="max-w-4xl mx-auto px-6 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Intelligent Resume Architect</h1>
        <p className="text-slate-500 mt-2">Tailor your full-stack portfolio in seconds.</p>
      </header>
      
      <JobAnalyzer />
    </div>
  );
}

export default App;