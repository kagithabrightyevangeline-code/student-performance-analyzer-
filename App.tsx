
import React, { useState, useCallback } from 'react';
import { Student, PerformanceRating } from './types';
import Header from './components/Header';
import RequirementInput from './components/RequirementInput';
import StudentInputForm from './components/StudentInputForm';
import StudentResultCard from './components/StudentResultCard';
import { evaluateStudentWork } from './services/geminiService';

const App: React.FC = () => {
  const [requirement, setRequirement] = useState('');
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddStudent = (student: Omit<Student, 'id' | 'performance'>) => {
    setStudents(prev => [
      ...prev,
      { ...student, id: Date.now(), performance: PerformanceRating.Pending }
    ]);
  };

  const handleAnalyzePerformance = useCallback(async () => {
    if (!requirement.trim()) {
      setError("Please provide the daily coding requirement.");
      return;
    }
    if (students.length === 0) {
      setError("Please add at least one student to analyze.");
      return;
    }

    setIsLoading(true);
    setError(null);

    const analysisPromises = students.map(async (student) => {
      try {
        const rating = await evaluateStudentWork(requirement, student.workDone);
        return { id: student.id, rating };
      } catch (e) {
        console.error(`Error analyzing student ${student.rollNo}:`, e);
        return { id: student.id, rating: PerformanceRating.Error };
      }
    });

    const results = await Promise.all(analysisPromises);

    setStudents(prevStudents =>
      prevStudents.map(student => {
        const result = results.find(r => r.id === student.id);
        return result ? { ...student, performance: result.rating } : student;
      })
    );

    setIsLoading(false);
  }, [requirement, students]);

  const removeStudent = (id: number) => {
    setStudents(prev => prev.filter(student => student.id !== id));
  };


  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-4 space-y-8">
            <RequirementInput value={requirement} onChange={setRequirement} />
            <StudentInputForm onAddStudent={handleAddStudent} />
          </div>

          <div className="lg:col-span-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-700">Student Submissions</h2>
                <button
                  onClick={handleAnalyzePerformance}
                  disabled={isLoading || students.length === 0}
                  className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 transition-all duration-200 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:shadow-none"
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing...
                    </div>
                  ) : "Analyze All"}
                </button>
              </div>

              {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded-md" role="alert"><p>{error}</p></div>}
              
              <div className="space-y-4">
                {students.length > 0 ? (
                  students.map(student => (
                    <StudentResultCard key={student.id} student={student} onRemove={removeStudent} />
                  ))
                ) : (
                  <div className="text-center py-12 border-2 border-dashed border-slate-300 rounded-lg">
                    <p className="text-slate-500">No students added yet.</p>
                    <p className="text-slate-400 text-sm mt-1">Use the form on the left to add student details.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
