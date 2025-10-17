
import React, { useState } from 'react';
import { Student } from '../types';

interface StudentInputFormProps {
  onAddStudent: (student: Omit<Student, 'id' | 'performance'>) => void;
}

const StudentInputForm: React.FC<StudentInputFormProps> = ({ onAddStudent }) => {
  const [name, setName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [workDone, setWorkDone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !rollNo.trim() || !workDone.trim()) {
      setError('All fields are required.');
      return;
    }
    setError('');
    onAddStudent({ name, rollNo, workDone });
    setName('');
    setRollNo('');
    setWorkDone('');
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-xl font-bold text-slate-700 mb-4">Add Student</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-600">
            Student Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., John Doe"
            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <div>
          <label htmlFor="rollNo" className="block text-sm font-medium text-slate-600">
            Roll Number
          </label>
          <input
            type="text"
            id="rollNo"
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
            placeholder="e.g., CS101"
            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <div>
          <label htmlFor="workDone" className="block text-sm font-medium text-slate-600">
            Work Done
          </label>
          <textarea
            id="workDone"
            value={workDone}
            onChange={(e) => setWorkDone(e.target.value)}
            placeholder="Paste student's code or solution here..."
            rows={8}
            className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          className="w-full py-3 px-4 bg-sky-500 text-white font-semibold rounded-lg shadow-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-75 transition-all duration-200"
        >
          Add Student
        </button>
      </form>
    </div>
  );
};

export default StudentInputForm;
