import React from 'react';
import { Student, PerformanceRating } from '../types';
import CheckIcon from './icons/CheckIcon';
import ExclamationIcon from './icons/ExclamationIcon';
import XIcon from './icons/XIcon';

interface StudentResultCardProps {
  student: Student;
  onRemove: (id: number) => void;
}

// FIX: Changed JSX.Element to React.JSX.Element to fix "Cannot find namespace 'JSX'" error.
const ratingStyles: { [key in PerformanceRating]: { bg: string; text: string; border: string; icon: React.JSX.Element } } = {
  [PerformanceRating.Good]: {
    bg: 'bg-green-100',
    text: 'text-green-800',
    border: 'border-green-500',
    icon: <CheckIcon className="h-5 w-5 text-green-600" />
  },
  [PerformanceRating.Medium]: {
    bg: 'bg-yellow-100',
    text: 'text-yellow-800',
    border: 'border-yellow-500',
    icon: <ExclamationIcon className="h-5 w-5 text-yellow-600" />
  },
  [PerformanceRating.ShouldImprove]: {
    bg: 'bg-red-100',
    text: 'text-red-800',
    border: 'border-red-500',
    icon: <XIcon className="h-5 w-5 text-red-600" />
  },
  [PerformanceRating.Pending]: {
    bg: 'bg-slate-100',
    text: 'text-slate-600',
    border: 'border-slate-300',
    icon: <svg className="h-5 w-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  },
  [PerformanceRating.Error]: {
    bg: 'bg-gray-200',
    text: 'text-gray-800',
    border: 'border-gray-400',
    icon: <svg className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
  }
};

const StudentResultCard: React.FC<StudentResultCardProps> = ({ student, onRemove }) => {
  const styles = ratingStyles[student.performance];
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <div className={`border-l-4 p-4 rounded-r-lg transition-all duration-300 ${styles.bg} ${styles.border}`}>
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-lg font-bold text-slate-800 truncate">{student.name}</p>
          <p className="text-sm text-slate-500">Roll No: {student.rollNo}</p>
        </div>
        
        <div className={`ml-4 px-3 py-1 text-sm font-semibold rounded-full flex items-center space-x-2 ${styles.bg} ${styles.text}`}>
          {styles.icon}
          <span>{student.performance}</span>
        </div>

         <div className="ml-4 flex items-center space-x-2">
            <button onClick={() => setIsExpanded(!isExpanded)} className="text-slate-500 hover:text-indigo-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            <button onClick={() => onRemove(student.id)} className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded-full">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
      </div>
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-slate-300/70">
            <h4 className="font-semibold text-slate-600 mb-2">Submitted Work:</h4>
            <pre className="bg-slate-800 text-white p-4 rounded-lg text-sm overflow-x-auto">
                <code>
                    {student.workDone}
                </code>
            </pre>
        </div>
      )}
    </div>
  );
};

export default StudentResultCard;
