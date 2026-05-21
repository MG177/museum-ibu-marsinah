const { useState: useAppState, useEffect: useAppEffect } = React;

const App = () => {
  const [page,               setPage]              = useAppState('home');
  const [user,               setUser]              = useAppState(null);
  const [drawerOpen,         setDrawerOpen]        = useAppState(false);
  const [toast,              setToast]             = useAppState(null);
  const [navActive,          setNavActive]         = useAppState('home');
  const [selectedArtifactId, setSelectedArtifactId] = useAppState(null);

  // ── Scroll spy: updates highlighted nav item based on scroll position ──
  useAppEffect(() => {
    if (page !== 'home') {
      // For non-home pages, the active nav item = the page itself
      const HOME_EQUIV = { timeline: 'timeline', gallery: 'gallery', visit: 'visit' };
      setNavActive(HOME_EQUIV[page] || page);
      return;
    }

    // Home page: track which section is in view
    setNavActive('home');
    const CHECKS = [
      { id: 'section-visit',    key: 'visit'    },
      { id: 'section-gallery',  key: 'gallery'  },
      { id: 'section-timeline', key: 'timeline' },
    ];
    const onScroll = () => {
      for (const { id, key } of CHECKS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 130) { setNavActive(key); return; }
      }
      setNavActive('home');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [page]);

  // ── Sections that live as scroll anchors on the home page ──────────────
  const HOME_SECTIONS = {
    timeline: 'section-timeline',
    gallery:  'section-gallery',
    visit:    'section-visit',
  };

  const navigate = (p, data = null) => {
    // Gallery detail page
    if (p === 'gallery-detail') {
      setSelectedArtifactId(data);
      setPage('gallery-detail');
      setDrawerOpen(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    // When already on home, scroll to section instead of routing
    if (page === 'home' && HOME_SECTIONS[p]) {
      const el = document.getElementById(HOME_SECTIONS[p]);
      if (el) {
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
        setDrawerOpen(false);
        return;
      }
    }

    // Home target when already on home → scroll to top
    if (p === 'home' && page === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setDrawerOpen(false);
      return;
    }

    setPage(p);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const showToast = (message, type = 'success') => setToast({ message, type });

  const handleLogin = (userData) => {
    setUser(userData);
    showToast(`Selamat datang, ${userData.name}!`);
    navigate('home');
  };

  const noBottomNav = ['login', 'register'].includes(page);

  const renderPage = () => {
    switch (page) {
      case 'home':           return <HomePage          onNavigate={navigate} />;
      case 'login':          return <LoginPage         onNavigate={navigate} onLogin={handleLogin} />;
      case 'register':       return <RegisterPage      onNavigate={navigate} onLogin={handleLogin} />;
      case 'booking':        return <BookingPage       onNavigate={navigate} user={user} />;
      case 'gallery':        return <GalleryPage       onNavigate={navigate} />;
      case 'gallery-detail': return <GalleryDetailPage onNavigate={navigate} artifactId={selectedArtifactId} />;
      case 'timeline':       return <TimelinePage      onNavigate={navigate} />;
      case 'visit':          return <VisitPage         onNavigate={navigate} />;
      case 'dashboard':      return <DashboardPage     onNavigate={navigate} user={user} />;
      default:               return <HomePage          onNavigate={navigate} />;
    }
  };

  return (
    <>
      <TopBar
        onNavigate={navigate}
        currentPage={navActive}
        user={user}
        onMenuToggle={() => setDrawerOpen(o => !o)}
      />

      <DrawerMenu
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onNavigate={navigate}
        user={user}
        currentPage={page}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <main style={{ paddingTop: 64, paddingBottom: noBottomNav ? 0 : 68 }}>
        {renderPage()}
      </main>

      {!noBottomNav && (
        <BottomNav currentPage={page} onNavigate={navigate} />
      )}
    </>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
