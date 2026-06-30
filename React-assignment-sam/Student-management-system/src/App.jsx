import React, { useState, useMemo } from 'react';
import './App.css';

// ==========================================
// 1. STATS DASHBOARD COMPONENT
// ==========================================
const StatsDashboard = ({ students }) => {
  const stats = useMemo(() => {
    if (students.length === 0) return { total: 0, average: 0, highest: 0 };
    
    const total = students.length;
    const totalMarks = students.reduce((sum, s) => sum + Number(s.marks), 0);
    const average = (totalMarks / total).toFixed(1);
    const highest = Math.max(...students.map(s => Number(s.marks)));
    
    return { total, average, highest };
  }, [students]);

  return (
    <div className="stats-container">
      <div className="stats-card card-blue">
        <p className="stats-label">Total Students</p>
        <h3 className="stats-value">{stats.total}</h3>
      </div>
      <div className="stats-card card-emerald">
        <p className="stats-label">Class Average</p>
        <h3 className="stats-value">{stats.average}%</h3>
      </div>
      <div className="stats-card card-amber">
        <p className="stats-label">Highest Marks</p>
        <h3 className="stats-value">{stats.highest}</h3>
      </div>
    </div>
  );
};

// ==========================================
// 2. STUDENT FORM COMPONENT
// ==========================================
const StudentForm = ({ onAddStudent }) => {
  const [formData, setFormData] = useState({ rollNo: '', name: '', marks: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { rollNo, name, marks } = formData;

    if (!rollNo.trim() || !name.trim() || !marks.trim()) {
      setError('All fields are required!');
      return;
    }
    if (isNaN(marks) || Number(marks) < 0 || Number(marks) > 100) {
      setError('Marks must be between 0 and 100.');
      return;
    }

    onAddStudent({
      id: Date.now(),
      rollNo: rollNo.trim(),
      name: name.trim(),
      marks: Number(marks)
    });

    setFormData({ rollNo: '', name: '', marks: '' });
  };

  return (
    <div className="form-wrapper">
      <h2 className="form-title">
        <span className="pulse-dot"></span>
        Add New Student
      </h2>
      
      <form onSubmit={handleSubmit} className="form-element">
        <div className="input-group">
          <label>Roll Number</label>
          <input
            type="text"
            name="rollNo"
            value={formData.rollNo}
            onChange={handleChange}
            placeholder="e.g. CS-101"
          />
        </div>

        <div className="input-group">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Jane Doe"
          />
        </div>

        <div className="input-group">
          <label>Marks (%)</label>
          <input
            type="number"
            name="marks"
            value={formData.marks}
            onChange={handleChange}
            placeholder="e.g. 85"
          />
        </div>

        {error && <div className="error-message">⚠️ {error}</div>}

        <button type="submit" className="submit-btn">
          Add Student Record
        </button>
      </form>
    </div>
  );
};

// ==========================================
// 3. STUDENT CARD COMPONENT
// ==========================================
const StudentCard = ({ student, onDelete }) => {
  const getPerformance = (marks) => {
    if (marks >= 85) return { text: 'Excellent', class: 'badge-emerald', progressClass: 'progress-emerald' };
    if (marks >= 60) return { text: 'Good', class: 'badge-blue', progressClass: 'progress-blue' };
    return { text: 'Needs Imp.', class: 'badge-amber', progressClass: 'progress-amber' };
  };

  const performance = getPerformance(student.marks);

  return (
    <div className="student-card animate-card">
      <div className="card-header">
        <div>
          <span className="roll-badge">{student.rollNo}</span>
          <h4 className="student-name">{student.name}</h4>
        </div>
        <span className={`status-badge ${performance.class}`}>{performance.text}</span>
      </div>

      <div className="card-body">
        <div className="score-info">
          <span>Score</span>
          <strong>{student.marks}%</strong>
        </div>
        <div className="progress-bar-bg">
          <div 
            className={`progress-bar-fill ${performance.progressClass}`}
            style={{ width: `${student.marks}%` }}
          ></div>
        </div>
      </div>

      <button onClick={() => onDelete(student.id)} className="delete-btn">
        Remove Record
      </button>
    </div>
  );
};

// ==========================================
// 4. MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [students, setStudents] = useState([
    { id: 1, rollNo: 'CS-201', name: 'Alex Rivera', marks: 92 },
    { id: 2, rollNo: 'CS-204', name: 'Marcus Vance', marks: 74 }
  ]);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddStudent = (newStudent) => {
    setStudents((prev) => [newStudent, ...prev]);
  };

  const handleDeleteStudent = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <div className="main-wrapper">
        
        <header className="app-header">
          <h1>Student Management System</h1>
          <p>Track, manage, and analyze student performances seamlessly.</p>
        </header>

        <StatsDashboard students={students} />

        <div className="workspace-layout">
          <div className="sidebar">
            <StudentForm onAddStudent={handleAddStudent} />
          </div>

          <div className="content-area">
            <div className="search-wrapper">
              <input
                type="text"
                placeholder="🔍 Search by name or roll number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {filteredStudents.length > 0 ? (
              <div className="cards-grid">
                {filteredStudents.map((student) => (
                  <StudentCard
                    key={student.id}
                    student={student}
                    onDelete={handleDeleteStudent}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No records found matching your search.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}