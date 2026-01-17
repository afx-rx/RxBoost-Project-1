import React, { useState, useEffect, useRef } from 'react';
import {
  Plus,
  Search,
  FileText,
  Upload,
  ShoppingBag,
  User,
  Stethoscope,
  Clock,
  ShieldCheck,
  ChevronRight,
  ClipboardList,
  Sun,
  Moon,
  Home,
  LogIn,
  LogOut,
  Settings,
  HelpCircle,
  MessageCircle,
  Lock
} from 'lucide-react';
import './App.css';




interface MedicineNote {
  id: string;
  name: string;
  details: string;
  timestamp: string;
  image?: string;
}

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: string;
  url: string;
  timestamp: string;
}

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [notes, setNotes] = useState<MedicineNote[]>([]);
  const [uploads, setUploads] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [currentNote, setCurrentNote] = useState({ name: '', details: '' });
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleAddNote = () => {
    if (currentNote.name && currentNote.details) {
      const newNote: MedicineNote = {
        id: Date.now().toString(),
        name: currentNote.name,
        details: currentNote.details,
        timestamp: new Date().toLocaleString(),
      };
      setNotes([newNote, ...notes]);
      setCurrentNote({ name: '', details: '' });
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      setIsUploading(true);
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const newFile: UploadedFile = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            name: file.name,
            type: file.type,
            size: (file.size / 1024).toFixed(2) + ' KB',
            url: reader.result as string,
            timestamp: new Date().toLocaleString()
          };
          setUploads(prev => [newFile, ...prev]);
          setIsUploading(false);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.profile-menu-container')) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            <section className="hero">
              <div style={{ position: 'relative', zIndex: 2 }}>
                <h1>Your Intelligent Pharma Companion</h1>
                <p>Upload prescriptions, manage medicine notes, and get detailed information instantly with RxBoost's professional suite.</p>
                <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem' }}>
                  <button className="btn btn-primary" style={{ background: 'var(--surface)', color: 'var(--primary)', padding: '1rem 2rem', fontSize: '1.1rem' }} onClick={() => setActiveTab('upload')}>
                    <Upload size={20} /> Upload Prescription
                  </button>
                  <button className="btn btn-outline" style={{ color: 'white', borderColor: 'white', padding: '1rem 2rem', fontSize: '1.1rem' }}>
                    <Stethoscope size={20} /> Consult Doctor
                  </button>
                </div>
              </div>
              <div style={{ position: 'absolute', right: '-10%', top: '-10%', width: '400px', height: '400px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', zIndex: 1 }}></div>
              <div style={{ position: 'absolute', right: '5%', bottom: '-10%', width: '200px', height: '200px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', zIndex: 1 }}></div>
            </section>

            <section className="features-grid">
              <div className="card">
                <h3><ClipboardList size={24} /> New Medicine Note</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
                  <input
                    type="text"
                    placeholder="Medicine Name (e.g. Amoxicillin)"
                    style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem', background: 'var(--input-bg)', color: 'var(--text-main)' }}
                    value={currentNote.name}
                    onChange={(e) => setCurrentNote({ ...currentNote, name: e.target.value })}
                  />
                  <textarea
                    placeholder="Enter dosage, instructions or side effects..."
                    className="notes-area"
                    value={currentNote.details}
                    onChange={(e) => setCurrentNote({ ...currentNote, details: e.target.value })}
                  ></textarea>
                  <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleAddNote}>
                    <Plus size={18} /> Save Note
                  </button>
                </div>
              </div>

              <div className="card">
                <h3><Upload size={24} /> Upload Detail</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Upload images of medicine labels or prescriptions for digital processing.</p>
                <div className="upload-zone" onClick={() => setActiveTab('upload')}>
                  <Upload size={48} color="var(--primary)" style={{ marginBottom: '1rem', opacity: 0.5 }} />
                  <p style={{ fontWeight: 600 }}>Click to upload file</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Supports JPG, PNG, PDF (Max 10MB)</p>
                </div>
              </div>
            </section>

            <section>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Recent Notes & Activity</h2>
                <button className="btn btn-outline" onClick={() => setActiveTab('wishlist')}>View All <ChevronRight size={16} /></button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {notes.map(note => (
                  <div key={note.id} className="card" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                      <h4 style={{ fontWeight: 700, fontSize: '1.1rem' }}>{note.name}</h4>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{note.timestamp}</span>
                    </div>
                    <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', marginBottom: '1.5rem', minHeight: '60px' }}>
                      {note.details}
                    </p>
                  </div>
                ))}
                {notes.length === 0 && (
                  <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', background: 'var(--surface)', borderRadius: '16px', border: '1px dashed var(--border)' }}>
                    <FileText size={48} color="var(--text-muted)" style={{ marginBottom: '1rem', opacity: 0.3 }} />
                    <p style={{ color: 'var(--text-muted)' }}>No notes yet. Start by adding a medicine note above.</p>
                  </div>
                )}
              </div>
            </section>
          </>
        );
      case 'category':
        return (
          <section>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>Browse Categories</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
              {['Antibiotics', 'Pain Relief', 'Vitamins & Supplements', 'Diabetes Care', 'Heart Health', 'Skin Care', 'First Aid', 'Ayurvedic'].map((cat) => (
                <div key={cat} className="card" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem' }}>
                  <div style={{ width: '50px', height: '50px', background: 'rgba(37, 99, 235, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ClipboardList size={24} color="var(--primary)" />
                  </div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{cat}</h4>
                </div>
              ))}
            </div>
          </section>
        );
      case 'upload':
        return (
          <section style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Upload Documents</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Securely upload your prescriptions, medical reports, or medicine images. Our pharmacists will review them shortly.</p>

            <div className="card" style={{ padding: '3rem' }}>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileUpload}
                accept="image/png,image/jpeg,application/pdf"
                multiple
              />
              <div
                className="upload-zone"
                style={{ border: '2px dashed var(--primary)', background: 'rgba(37, 99, 235, 0.02)' }}
                onClick={triggerFileInput}
              >
                <div style={{ width: '80px', height: '80px', background: 'rgba(37, 99, 235, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                  <Upload size={40} color="var(--primary)" />
                </div>
                <h3 style={{ marginBottom: '0.5rem' }}>Drag & drop files here</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>or click to browse from your computer</p>
                <button className="btn btn-primary">Select Files</button>
                <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'center', gap: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FileText size={16} /> PDF</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FileText size={16} /> JPG</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FileText size={16} /> PNG</span>
                </div>
              </div>
            </div>

            {uploads.length > 0 && (
              <div style={{ marginTop: '3rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Recent Uploads</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {uploads.map(file => (
                    <div key={file.id} className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', background: 'var(--input-bg)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <FileText size={20} color="var(--primary)" />
                        </div>
                        <div>
                          <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{file.name}</p>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{file.size} • {file.timestamp}</p>
                        </div>
                      </div>
                      <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={() => window.open(file.url, '_blank')}>
                        <span style={{ fontSize: '0.8rem' }}>View</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        );
      case 'wishlist':
        return (
          <section>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>Your Wishlist</h2>
            <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--surface)', borderRadius: '24px', border: '1px dashed var(--border)' }}>
              <ShoppingBag size={64} color="var(--text-muted)" style={{ marginBottom: '1.5rem', opacity: 0.3 }} />
              <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-main)' }}>Your wishlist is empty</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Save items you want to buy later by clicking the heart icon.</p>
              <button className="btn btn-primary" onClick={() => setActiveTab('category')}>Browse Medicines</button>
            </div>
          </section>
        );
      default:
        return null;
    }
  };

  const getProfileMenuItemStyle = () => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    color: 'var(--text-main)',
    textDecoration: 'none',
    transition: 'background 0.2s',
    fontSize: '0.9rem',
    fontWeight: 500
  });

  return (
    <div className="app-container">
      <header>
        <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
          <a href="/" className="logo">
            Rx<span>Boost</span>
          </a>

          <nav style={{ display: 'flex', gap: '0.5rem' }}>
            {[
              { id: 'home', label: 'Home', icon: Home },
              { id: 'category', label: 'Category', icon: ClipboardList },
              { id: 'upload', label: 'Upload', icon: Upload },
              { id: 'wishlist', label: 'Wishlist', icon: ShoppingBag } // Using ShoppingBag as closest to Wishlist/Cart
            ].map(item => (
              <button
                key={item.id}
                className={`btn ${activeTab === item.id ? 'btn-primary' : 'btn-outline'}`}
                style={activeTab !== item.id ? { border: 'none', background: 'transparent' } : {}}
                onClick={() => setActiveTab(item.id)}
              >
                <item.icon size={18} /> {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="header-actions">
          <div className="search-bar" style={{ width: '300px', flex: 'none' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input type="text" placeholder="Search..." style={{ paddingLeft: '2.5rem' }} />
          </div>
          <button className="btn btn-outline" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <div className="profile-menu-container" style={{ position: 'relative' }}>
            <div
              style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', overflow: 'hidden' }}
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              <User size={20} color="var(--text-muted)" />
            </div>

            {isProfileOpen && (
              <div
                className="card"
                style={{
                  position: 'absolute',
                  top: '120%',
                  right: 0,
                  width: '260px',
                  padding: '0.5rem',
                  zIndex: 1000,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.25rem',
                  boxShadow: 'var(--shadow-lg)'
                }}
              >
                <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border)', marginBottom: '0.25rem' }}>
                  <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>Guest User</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>guest@rxboost.com</p>
                </div>

                <a href="#" className="menu-item" style={getProfileMenuItemStyle()} onMouseEnter={e => e.currentTarget.style.background = 'var(--background)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <LogIn size={18} color="var(--primary)" /> Sign In
                </a>
                <div style={{ height: '1px', background: 'var(--border)', margin: '0.25rem 0' }}></div>
                <a href="#" className="menu-item" style={getProfileMenuItemStyle()} onMouseEnter={e => e.currentTarget.style.background = 'var(--background)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <HelpCircle size={18} color="var(--text-muted)" /> Help & Feedback
                </a>
                <a href="#" className="menu-item" style={getProfileMenuItemStyle()} onMouseEnter={e => e.currentTarget.style.background = 'var(--background)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <MessageCircle size={18} color="var(--text-muted)" /> Contact & Support
                </a>
                <a href="#" className="menu-item" style={getProfileMenuItemStyle()} onMouseEnter={e => e.currentTarget.style.background = 'var(--background)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <Lock size={18} color="var(--text-muted)" /> Privacy Policy
                </a>
                <a href="#" className="menu-item" style={getProfileMenuItemStyle()} onMouseEnter={e => e.currentTarget.style.background = 'var(--background)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <Settings size={18} color="var(--text-muted)" /> Settings
                </a>
                <div style={{ height: '1px', background: 'var(--border)', margin: '0.25rem 0' }}></div>
                <a href="#" className="menu-item" style={{ ...getProfileMenuItemStyle(), color: '#ef4444' }} onMouseEnter={e => e.currentTarget.style.background = '#fef2f2'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <LogOut size={18} /> Log Out
                </a>
              </div>
            )}
          </div>
        </div>
      </header>

      <main>
        {renderContent()}
      </main>

      <footer>
        <div style={{ marginBottom: '2rem' }}>
          <a href="/" className="logo" style={{ justifyContent: 'center' }}>
            Rx<span>Boost</span>
          </a>
          <p style={{ marginTop: '1rem' }}>The future of personal pharmaceutical management.</p>
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem', fontSize: '0.85rem' }}>
          © 2026 RxBoost Pharma Solutions. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
