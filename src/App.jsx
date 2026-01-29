import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ContactForm from './components/ContactForm'

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Navbar />
      <main>
        <div className="animate-on-scroll">
          <Hero />
        </div>
        {/* Additional sections can be added here */}
        <div className="animate-on-scroll">
          <ContactForm />
        </div>
      </main>

      <footer style={{ padding: '2rem', textAlign: 'center', borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Frontend Dev Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
