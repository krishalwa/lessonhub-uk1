import React, { useState } from 'react';

export default function App() {
  const [search, setSearch] = useState('');
  const [year, setYear] = useState('All Years');
  const [subject, setSubject] = useState('All Subjects');

  const subjects = [
    'English', 'Maths', 'Science', 'Biology', 'Chemistry',
    'Physics', 'History', 'Geography', 'Computer Science',
    'Business Studies', 'French', 'Art', 'PE'
  ];

  return (
    <div className="app">
      <header>
        <h1>📚 LessonHub UK</h1>
        <p>Free learning resources for UK secondary school students</p>
        <nav>
          <a href="#home">Home</a>
          <a href="#lessons">Lessons</a>
          <a href="#teachers">For Teachers</a>
          <a href="#login">Login</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <h2>Discover. Learn. Achieve.</h2>
          <p>Find free lessons and resources for Years 7–11.</p>
          <input
            placeholder="Search for a lesson..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </section>

        <section id="lessons">
          <h2>Explore Learning Resources</h2>

          <div className="filters">
            <select value={year} onChange={e => setYear(e.target.value)}>
              <option>All Years</option>
              {[7, 8, 9, 10, 11].map(y =>
                <option key={y}>Year {y}</option>
              )}
            </select>

            <select value={subject} onChange={e => setSubject(e.target.value)}>
              <option>All Subjects</option>
              {subjects.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <p>Lesson resources will appear here once teachers upload them.</p>
        </section>

        <section id="teachers">
          <h2>Are you a teacher?</h2>
          <p>Share your lessons and help students learn for free.</p>
          <button onClick={() => alert('Teacher registration will be available soon.')}>
            Register as a Teacher
          </button>
        </section>

        <section id="login">
          <h2>Welcome to LessonHub UK</h2>
          <p>Student and teacher login will be available soon.</p>
        </section>
      </main>

      <footer>
        <p>© 2027 LessonHub UK · Free educational resources</p>
      </footer>
    </div>
  );
}
