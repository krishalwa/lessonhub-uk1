
import React, { useEffect, useState } from 'react';
import { supabase } from './supabase';

export default function App() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [message, setMessage] = useState('');
  const [lessons, setLessons] = useState([]);
  const [search, setSearch] = useState('');
  const [year, setYear] = useState('All Years');
  const [subject, setSubject] = useState('All Subjects');

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data } = supabase.auth.onAuthStateChange(
      (_event, session) => setSession(session)
    );

    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    async function loadLessons() {
      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });

      if (error) setMessage(error.message);
      else setLessons(data || []);
    }

    loadLessons();
  }, []);

  async function register() {
    if (!fullName.trim() || !email.trim() || password.length < 6) {
      setMessage('Enter your name, email and a password of at least 6 characters.');
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } }
    });

    setMessage(error ? error.message :
      'Registration successful. Check your email to verify your account if requested.');
  }

  async function login() {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    setMessage(error ? error.message : 'Login successful.');
  }

  async function logout() {
    const { error } = await supabase.auth.signOut();
    setMessage(error ? error.message : 'You have logged out.');
  }

  async function downloadLesson(path) {
    const { data, error } = await supabase.storage
      .from('lesson-files')
      .createSignedUrl(path, 60);

    if (error) {
      setMessage(error.message);
      return;
    }

    window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
  }

  const subjects = [
    'English', 'Maths', 'Science', 'Biology', 'Chemistry',
    'Physics', 'History', 'Geography', 'Computer Science',
    'Business Studies', 'French', 'Art', 'PE'
  ];

  const filtered = lessons.filter(lesson =>
    (year === 'All Years' || lesson.year_group === year) &&
    (subject === 'All Subjects' || lesson.subject === subject) &&
    `${lesson.title} ${lesson.description} ${lesson.subject}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>📚 LessonHub UK</h1>
        <p>Free learning resources for UK secondary school students</p>
        <nav>
          <a href="#home">Home</a>
          <a href="#lessons">Lessons</a>
          <a href="#account">Student Login</a>
          <a href="#teachers">For Teachers</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <h2>Discover. Learn. Achieve.</h2>
          <p>Find free educational resources for Years 7–11.</p>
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

          {filtered.length === 0 ? (
            <p>No published lessons available yet.</p>
          ) : filtered.map(lesson => (
            <article key={lesson.id}>
              <h3>{lesson.title}</h3>
              <p>{lesson.subject} · {lesson.year_group}</p>
              <p>{lesson.description}</p>
              <button onClick={() => downloadLesson(lesson.storage_path)}>
                Download lesson
              </button>
            </article>
          ))}
        </section>

        <section id="account">
          <h2>{session ? 'Your Account' : 'Student Registration and Login'}</h2>

          {session ? (
            <>
              <p>Signed in as {session.user.email}</p>
              <button onClick={logout}>Log out</button>
            </>
          ) : (
            <>
              <input
                placeholder="Full name"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
              />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password (minimum 6 characters)"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <p>
                <button onClick={register}>Register</button>{' '}
                <button onClick={login}>Log in</button>
              </p>
            </>
          )}

          <p>{message}</p>
        </section>

        <section id="teachers">
          <h2>For Teachers</h2>
          <p>Share your educational resources with students for free.</p>
          <p>Teacher registration and uploads are coming next.</p>
        </section>
      </main>

      <footer>
        <p>© 2027 LessonHub UK · Free educational resources</p>
      </footer>
    </div>
  );
}
