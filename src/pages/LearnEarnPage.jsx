import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { TopBar, BottomNav } from '../components/Shared';
import { BookOpen, Clock, TrendingUp, CheckCircle, Star, Users, ChevronRight, X, Lock, Wifi, WifiOff, ArrowLeft, Award } from 'lucide-react';

const API = 'http://localhost:4000/api';

const catStyle = {
  Electrician:  { bg: '#FEF9C3', color: '#CA8A04' },
  Plumber:      { bg: '#DBEAFE', color: '#2563EB' },
  Housekeeping: { bg: '#D1FAE5', color: '#059669' },
  Carpenter:    { bg: '#FEE2E2', color: '#DC2626' },
  Cooking:      { bg: '#FFE4E6', color: '#E11D48' },
  Painter:      { bg: '#EDE9FE', color: '#7C3AED' },
  'Soft Skills':{ bg: '#E0F2FE', color: '#0284C7' },
};

// ── Lesson Reader ──────────────────────────────────────────────
function LessonReader({ course, lesson, onBack, onComplete, done }) {
  const [quizAnswer, setQuizAnswer] = useState(null);
  const c = lesson.content;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', paddingBottom: 40 }}>
      {/* Header */}
      <div style={{ position: 'sticky', top: 0, zIndex: 10, background: 'var(--bg)', borderBottom: '1px solid var(--outline-variant)', padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}>
          <ArrowLeft size={22} color="var(--text-primary)" />
        </button>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{course.title}</p>
          <h4 style={{ fontSize: '0.9375rem', lineHeight: 1.2 }}>{lesson.title}</h4>
        </div>
        {done && <CheckCircle size={20} color="#16A34A" />}
      </div>

      <div style={{ padding: '20px' }}>
        {/* Hero image */}
        {lesson.image && (
          <div style={{ borderRadius: 16, overflow: 'hidden', marginBottom: 20, height: 200 }}>
            <img src={lesson.image} alt={lesson.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}

        {/* Intro */}
        <div style={{ background: 'linear-gradient(135deg,#EEF2FF,#F0FDF4)', borderRadius: 12, padding: 16, marginBottom: 20, borderLeft: '4px solid var(--primary)' }}>
          <p style={{ fontSize: '0.9375rem', lineHeight: 1.7, color: 'var(--text-primary)', fontWeight: 500 }}>{c.intro}</p>
        </div>

        {/* Sections */}
        {c.sections.map((sec, i) => (
          <div key={i} style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: '1rem', marginBottom: 12, padding: '8px 14px', background: 'var(--surface)', borderRadius: 10, border: '1px solid var(--outline-variant)' }}>
              {sec.heading}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {sec.points.map((pt, j) => (
                <div key={j} style={{ display: 'flex', gap: 10, padding: '10px 14px', background: 'var(--surface)', borderRadius: 10, alignItems: 'flex-start', border: '1px solid var(--outline-variant)' }}>
                  <span style={{ color: 'var(--primary)', fontSize: '0.875rem', marginTop: 1, flexShrink: 0 }}>✓</span>
                  <p style={{ fontSize: '0.875rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>{pt}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Pro Tip */}
        <div style={{ background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 12, padding: 16, marginBottom: 24 }}>
          <p style={{ fontSize: '0.875rem', lineHeight: 1.6, color: '#92400E' }}>{c.tip}</p>
        </div>

        {/* Quiz */}
        {c.quiz?.map((q, qi) => (
          <div key={qi} style={{ background: 'var(--surface)', border: '1.5px solid var(--outline-variant)', borderRadius: 14, padding: 18, marginBottom: 20 }}>
            <p style={{ fontWeight: 700, fontSize: '0.9375rem', marginBottom: 14, color: 'var(--text-primary)' }}>🧠 Quick Check: {q.q}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {q.options.map((opt, oi) => {
                const isSelected = quizAnswer === oi;
                const isCorrect = oi === q.answer;
                const answered = quizAnswer !== null;
                let bg = 'var(--surface-dim)', border = '1px solid var(--outline-variant)', color = 'var(--text-primary)';
                if (answered && isSelected && isCorrect)  { bg = '#D1FAE5'; border = '1.5px solid #16A34A'; color = '#15803D'; }
                if (answered && isSelected && !isCorrect) { bg = '#FEE2E2'; border = '1.5px solid #DC2626'; color = '#DC2626'; }
                if (answered && !isSelected && isCorrect) { bg = '#D1FAE5'; border = '1.5px solid #16A34A'; color = '#15803D'; }
                return (
                  <button key={oi} disabled={answered} onClick={() => setQuizAnswer(oi)}
                    style={{ padding: '10px 14px', borderRadius: 10, background: bg, border, color, textAlign: 'left', cursor: answered ? 'default' : 'pointer', fontWeight: isSelected ? 700 : 500, fontSize: '0.875rem', transition: 'all 0.2s' }}>
                    {answered && isCorrect ? '✅ ' : answered && isSelected ? '❌ ' : `${String.fromCharCode(65+oi)}. `}{opt}
                  </button>
                );
              })}
            </div>
            {quizAnswer !== null && (
              <p style={{ marginTop: 12, fontSize: '0.8125rem', fontWeight: 600, color: quizAnswer === q.answer ? '#15803D' : '#DC2626' }}>
                {quizAnswer === q.answer ? '🎉 Correct! Great job.' : `Not quite. The correct answer is: ${q.options[q.answer]}`}
              </p>
            )}
          </div>
        ))}

        {/* Complete button */}
        {!done ? (
          <button className="btn btn-primary btn-block" onClick={onComplete} style={{ marginTop: 8 }}>
            <CheckCircle size={16} /> Mark as Complete
          </button>
        ) : (
          <div style={{ textAlign: 'center', padding: 16, background: '#D1FAE5', borderRadius: 12, color: '#15803D', fontWeight: 700 }}>
            ✅ Lesson Completed!
          </div>
        )}
      </div>
    </div>
  );
}

// ── Course Detail Sheet ────────────────────────────────────────
function CourseSheet({ course, enrolled, onEnroll, onOpenLesson, onClose }) {
  const progress = enrolled ?? null;
  const done = progress === 100;
  const cs = catStyle[course.category] || { bg: '#F3F4F6', color: '#374151' };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 500, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }} onClick={onClose}>
      <div style={{ background: 'var(--bg)', borderRadius: '24px 24px 0 0', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
        {/* Course hero image */}
        {course.image && (
          <div style={{ height: 180, overflow: 'hidden', borderRadius: '24px 24px 0 0', position: 'relative' }}>
            <img src={course.image} alt={course.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }} />
            <button onClick={onClose} style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(0,0,0,0.4)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <X size={18} color="white" />
            </button>
            <div style={{ position: 'absolute', bottom: 16, left: 20 }}>
              <span style={{ background: cs.bg, color: cs.color, fontSize: '0.6875rem', fontWeight: 700, padding: '3px 10px', borderRadius: 20 }}>{course.category}</span>
            </div>
          </div>
        )}

        <div style={{ padding: '20px 20px 32px' }}>
          <h2 style={{ fontSize: '1.125rem', marginBottom: 8 }}>{course.title}</h2>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>{course.description}</p>

          <div style={{ display: 'flex', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8125rem', color: '#F59E0B', display: 'flex', alignItems: 'center', gap: 4 }}><Star size={13} fill="#F59E0B" /> {course.rating}</span>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 4 }}><Users size={13} /> {course.enrolledCount?.toLocaleString()} enrolled</span>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={13} /> {course.duration}</span>
          </div>

          <div style={{ background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 10, padding: '10px 14px', marginBottom: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
            <Award size={20} color="#D97706" />
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#92400E' }}>Badge on Completion</p>
              <p style={{ fontSize: '0.75rem', color: '#B45309' }}>{course.badge}</p>
            </div>
            <span className="chip chip-amber" style={{ marginLeft: 'auto', fontSize: '0.6875rem' }}>+{course.trustBoost} Trust</span>
          </div>

          {/* Lessons list */}
          <h4 style={{ marginBottom: 10, fontSize: '0.9375rem' }}>📋 Lessons</h4>
          {course.lessons?.map((lesson, i) => (
            <div key={lesson.id} onClick={() => enrolled !== undefined && onOpenLesson(lesson)}
              style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 12, background: 'var(--surface)', marginBottom: 8, border: '1px solid var(--outline-variant)', cursor: enrolled !== undefined ? 'pointer' : 'default', transition: 'background 0.15s' }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: lesson.free ? '#EEF2FF' : 'var(--surface-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.875rem', color: lesson.free ? 'var(--primary)' : 'var(--text-tertiary)', flexShrink: 0 }}>
                {i + 1}
              </div>
              {lesson.image && (
                <div style={{ width: 44, height: 44, borderRadius: 8, overflow: 'hidden', flexShrink: 0 }}>
                  <img src={lesson.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '0.8125rem', fontWeight: 600 }}>{lesson.title}</p>
                <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>📝 Notes · {lesson.duration}</p>
              </div>
              {lesson.free ? (
                <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#16A34A', background: '#D1FAE5', padding: '2px 8px', borderRadius: 10 }}>FREE</span>
              ) : enrolled !== undefined ? (
                <ChevronRight size={16} color="var(--text-tertiary)" />
              ) : (
                <Lock size={14} color="var(--text-tertiary)" />
              )}
            </div>
          ))}

          {/* Enroll / Continue */}
          <div style={{ marginTop: 16 }}>
            {enrolled === undefined ? (
              <button className="btn btn-primary btn-block" onClick={onEnroll}>🚀 Enroll Now — Free</button>
            ) : done ? (
              <div style={{ textAlign: 'center', padding: 14, background: '#D1FAE5', borderRadius: 12, color: '#15803D', fontWeight: 700 }}>🎉 Course Completed! Badge Earned.</div>
            ) : (
              <button className="btn btn-primary btn-block" onClick={() => onOpenLesson(course.lessons[0])}>📖 Continue Reading</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────
export default function LearnEarnPage() {
  const [courses, setCourses]       = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeTab, setActiveTab]   = useState('All');
  const [loading, setLoading]       = useState(true);
  const [apiOnline, setApiOnline]   = useState(true);
  const [selected, setSelected]     = useState(null);
  const [openLesson, setOpenLesson] = useState(null);
  const [enrolled, setEnrolled]     = useState({});     // courseId -> progress%
  const [completed, setCompleted]   = useState({});     // courseId/lessonId -> true
  const [search, setSearch]         = useState('');

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [cr, co] = await Promise.all([fetch(`${API}/categories`), fetch(`${API}/courses`)]);
        const catD = await cr.json(); const crsD = await co.json();
        setCategories(['All', ...catD.data]);
        setCourses(crsD.data);
        setApiOnline(true);
      } catch { setApiOnline(false); }
      finally { setLoading(false); }
    })();
  }, []);

  // Fetch full course detail when selected
  const handleSelect = async (course) => {
    try {
      const res = await fetch(`${API}/courses/${course.id}`);
      const data = await res.json();
      setSelected(data.data);
    } catch { setSelected(course); }
  };

  const handleEnroll = (courseId) => {
    setEnrolled(prev => ({ ...prev, [courseId]: 0 }));
  };

  const handleLessonComplete = (courseId, lessonId) => {
    const key = `${courseId}/${lessonId}`;
    setCompleted(prev => ({ ...prev, [key]: true }));
    // update progress
    const course = courses.find(c => c.id === courseId) || selected;
    const total = course?.lessons?.length || 1;
    const doneCount = Object.keys({ ...completed, [key]: true }).filter(k => k.startsWith(courseId)).length;
    const pct = Math.round((doneCount / total) * 100);
    setEnrolled(prev => ({ ...prev, [courseId]: pct }));
  };

  const filtered = courses.filter(c => {
    const matchCat = activeTab === 'All' || c.category === activeTab;
    const matchSearch = !search || c.title.toLowerCase().includes(search.toLowerCase()) || c.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const earnedCount = Object.values(enrolled).filter(p => p === 100).length;
  const totalBoost = courses.filter(c => enrolled[c.id] === 100).reduce((s, c) => s + (c.trustBoost || 0), 0);

  // ── Lesson reader full screen ──
  if (openLesson && selected) {
    return (
      <LessonReader
        course={selected}
        lesson={openLesson}
        done={!!completed[`${selected.id}/${openLesson.id}`]}
        onComplete={() => handleLessonComplete(selected.id, openLesson.id)}
        onBack={() => setOpenLesson(null)}
      />
    );
  }

  return (
    <div className="app-shell">
      <TopBar title="Learn & Earn" showBack={false} />
      <div className="app-content" style={{ padding: '16px' }}>

        {/* API status */}
        {!apiOnline && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 10, background: '#FEF2F2', border: '1px solid #FECACA', marginBottom: 12, fontSize: '0.8125rem', color: '#DC2626' }}>
            <WifiOff size={14} /> API offline — run: <code style={{ background: '#FEE2E2', padding: '1px 6px', borderRadius: 4 }}>cd server && node index.js</code>
          </div>
        )}
        {apiOnline && !loading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 10, background: '#ECFDF5', border: '1px solid #A7F3D0', marginBottom: 12, fontSize: '0.75rem', color: '#059669' }}>
            <Wifi size={13} /> Live API · {courses.length} courses available
          </div>
        )}

        {/* Hero */}
        <div className="card animate-scale-in" style={{ background: 'linear-gradient(135deg,#1E1B4B,#4F46E5)', marginBottom: 18, overflow: 'hidden', position: 'relative' }}>
          <div style={{ position: 'absolute', top: -24, right: -24, width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.07)' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <BookOpen size={18} color="white" />
              <h3 style={{ color: 'white', fontSize: '1rem' }}>Skill Courses</h3>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.8125rem', lineHeight: 1.5, marginBottom: 14 }}>Real notes, real skills. Complete courses, earn badges, get more jobs!</p>
            <div style={{ display: 'flex', gap: 28 }}>
              {[{ val: earnedCount, label: 'Badges' }, { val: `+${totalBoost}`, label: 'Trust Boost', y: true }, { val: courses.length, label: 'Courses' }].map(s => (
                <div key={s.label}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.375rem', fontWeight: 700, color: s.y ? '#FCD34D' : 'white' }}>{s.val}</p>
                  <p style={{ fontSize: '0.625rem', color: 'rgba(255,255,255,0.6)' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Search */}
        <input className="input-field" placeholder="🔍 Search courses..." value={search} onChange={e => setSearch(e.target.value)} style={{ marginBottom: 12 }} />

        {/* Category tabs */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none', marginBottom: 16, paddingBottom: 4 }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveTab(cat)} style={{ flexShrink: 0, padding: '6px 14px', borderRadius: 20, border: activeTab === cat ? 'none' : '1.5px solid var(--outline-variant)', background: activeTab === cat ? 'var(--primary)' : 'var(--surface)', color: activeTab === cat ? 'white' : 'var(--text-secondary)', fontWeight: 600, fontSize: '0.8125rem', cursor: 'pointer', transition: 'all 0.2s' }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && <div style={{ textAlign: 'center', padding: 48, color: 'var(--text-tertiary)' }}><div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div><p>Loading courses...</p></div>}

        {/* Course cards */}
        {!loading && filtered.map((course, i) => {
          const cs = catStyle[course.category] || { bg: '#F3F4F6', color: '#374151' };
          const progress = enrolled[course.id];
          const done = progress === 100;

          return (
            <div key={course.id} className="card animate-fade-in-up" style={{ marginBottom: 14, animationDelay: `${i * 0.06}s`, padding: 0, overflow: 'hidden', border: done ? '1.5px solid #A7F3D0' : '1.5px solid var(--outline-variant)', cursor: 'pointer' }} onClick={() => handleSelect(course)}>

              {/* Course image */}
              {course.image && (
                <div style={{ height: 140, overflow: 'hidden', position: 'relative' }}>
                  <img src={course.image} alt={course.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.55), transparent)' }} />
                  <div style={{ position: 'absolute', top: 10, left: 10 }}>
                    <span style={{ background: cs.bg, color: cs.color, fontSize: '0.625rem', fontWeight: 700, padding: '3px 10px', borderRadius: 20 }}>{course.icon} {course.category}</span>
                  </div>
                  <div style={{ position: 'absolute', bottom: 10, left: 12, right: 12 }}>
                    <h4 style={{ color: 'white', fontSize: '0.9375rem', textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>{course.title}</h4>
                  </div>
                  {done && <div style={{ position: 'absolute', top: 10, right: 10 }}><CheckCircle size={22} color="#4ADE80" /></div>}
                </div>
              )}

              <div style={{ padding: '12px 14px 14px' }}>
                <div style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
                  <span style={{ fontSize: '0.75rem', color: '#F59E0B', display: 'flex', alignItems: 'center', gap: 3 }}><Star size={11} fill="#F59E0B" />{course.rating}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 3 }}><BookOpen size={11} />{course.lessonCount || course.lessons?.length} lessons</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={11} />{course.duration}</span>
                  <span className="chip chip-amber" style={{ fontSize: '0.6875rem', marginLeft: 'auto' }}><TrendingUp size={10} />+{course.trustBoost}</span>
                </div>

                {/* Progress bar */}
                {progress !== undefined && (
                  <div style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>Progress</span>
                      <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: done ? '#16A34A' : 'var(--primary)' }}>{progress}%</span>
                    </div>
                    <div style={{ height: 5, borderRadius: 3, background: 'var(--surface-dim)', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${progress}%`, background: done ? '#16A34A' : 'var(--primary)', borderRadius: 3, transition: 'width 0.5s ease' }} />
                    </div>
                  </div>
                )}

                <div onClick={e => e.stopPropagation()}>
                  {progress === undefined ? (
                    <button className="btn btn-outline btn-sm" style={{ width: '100%' }} onClick={() => { handleEnroll(course.id); handleSelect(course); }}>📚 Enroll Free</button>
                  ) : done ? (
                    <div style={{ textAlign: 'center', fontSize: '0.8125rem', fontWeight: 700, color: '#16A34A' }}>🏅 {course.badge}</div>
                  ) : (
                    <button className="btn btn-primary btn-sm" style={{ width: '100%' }} onClick={() => handleSelect(course)}>📖 Continue Reading</button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {!loading && filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: 48, color: 'var(--text-tertiary)' }}>
            <p style={{ fontSize: '2rem', marginBottom: 8 }}>🔍</p>
            <p>No courses found for "{search}"</p>
          </div>
        )}
        <div style={{ height: 80 }} />
      </div>

      {/* Course detail sheet */}
      {selected && !openLesson && (
        <CourseSheet
          course={selected}
          enrolled={enrolled[selected.id]}
          onEnroll={() => handleEnroll(selected.id)}
          onOpenLesson={setOpenLesson}
          onClose={() => setSelected(null)}
        />
      )}

      <BottomNav />
    </div>
  );
}
