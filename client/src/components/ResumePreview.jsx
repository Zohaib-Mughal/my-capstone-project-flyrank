import { useRef } from 'react';
import { CheckCircle2, AlertCircle, Download } from 'lucide-react';
import html2pdf from 'html2pdf.js';
import { motion } from 'framer-motion';

export default function ResumePreview({ data }) {
  const resumeRef = useRef();

  const handleDownloadPDF = () => {
    const element = resumeRef.current;
    const options = {
      margin: 0.5,
      filename: `${data.customizedExperience?.[0]?.company || 'Tailored'}_Resume.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(options).from(element).save();
  };

  if (!data) return null;

  // Framer Motion variant for staggering children elements
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="show"
      className="relative h-full flex flex-col"
    >
      {/* Action Bar (Not included in the PDF) */}
      <div className="flex justify-end mb-4">
        <button 
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-sm"
        >
          <Download className="w-4 h-4" />
          Download PDF
        </button>
      </div>

      {/* PDF Content Area */}
      <motion.div 
        variants={containerVariants}
        ref={resumeRef} 
        className="bg-white p-10 rounded-xl shadow-sm border border-slate-200 flex-grow"
      >
        {/* Header section */}
        <motion.div variants={itemVariants} className="border-b border-slate-300 pb-4 mb-6">
          <h1 className="text-3xl font-bold text-slate-900">Zohaib Munir</h1>
          <p className="text-slate-600 mt-1">Full-Stack Developer | Islamabad, Pakistan</p>
        </motion.div>

        {/* Missing Skills Warning */}
        {data.missingSkills && data.missingSkills.length > 0 && (
          <motion.div variants={itemVariants} className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <h3 className="flex items-center gap-2 text-amber-800 font-semibold mb-2">
              <AlertCircle className="w-4 h-4" />
              Skills to brush up on for this role:
            </h3>
            <div className="flex flex-wrap gap-2">
              {data.missingSkills.map((skill, index) => (
                <span key={index} className="px-2 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tailored Experience */}
        <motion.div variants={itemVariants} className="mb-8">
          <h2 className="text-xl font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">Experience</h2>
          <div className="space-y-6">
            {data.customizedExperience?.map((exp, index) => (
              <div key={index}>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-semibold text-slate-900">{exp.role}</h3>
                  <span className="text-sm font-medium text-blue-600">{exp.company}</span>
                </div>
                <ul className="list-none space-y-2">
                  {exp.tailoredBullets?.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-600 text-sm leading-relaxed">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tailored Projects */}
        <motion.div variants={itemVariants}>
          <h2 className="text-xl font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">Selected Projects</h2>
          <div className="space-y-4">
            {data.customizedProjects?.map((project, index) => (
              <div key={index} className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  {project.title}
                </h3>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                  {project.tailoredDescription}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
        
      </motion.div>
    </motion.div>
  );
}