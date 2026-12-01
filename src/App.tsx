import { useCallback, useEffect, useState } from 'react';
import { BOOKS_DATA, BookCategory, BookItem } from './data/libraryData';
import { PageId, RouteState } from './types/navigation';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ServicesPage } from './pages/ServicesPage';
import { EResourcesPage } from './pages/EResourcesPage';
import { ProfilePage } from './pages/ProfilePage';
import { NewsPage } from './pages/NewsPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageId[] = [
  'beranda',
  'katalog',
  'layanan',
  'e-resources',
  'profil',
  'berita',
  'kontak',
];

function parseHashToRoute(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'beranda' };

  const [segment, subId] = raw.split('/');
  if (VALID_PAGES.includes(segment as PageId)) {
    const page = segment as PageId;
    if (page === 'katalog' && subId) {
      return { page, bookId: subId };
    }
    if (page === 'berita' && subId) {
      return { page, newsId: subId };
    }
    return { page };
  }
  return { page: 'beranda' };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashToRoute());
  const [books, setBooks] = useState<BookItem[]>(BOOKS_DATA);
  const [reservedBookIds, setReservedBookIds] = useState<string[]>([]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const updateRoute = useCallback((next: RouteState) => {
    setRoute(next);
    let nextHash = `#/${next.page}`;
    if (next.page === 'katalog' && next.bookId) {
      nextHash = `#/katalog/${next.bookId}`;
    } else if (next.page === 'berita' && next.newsId) {
      nextHash = `#/berita/${next.newsId}`;
    } else if (next.page === 'beranda') {
      nextHash = '#/';
    }
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = (page: PageId) => {
    updateRoute({ page });
  };

  const handleSearchCatalog = (query: string) => {
    updateRoute({ page: 'katalog', initialQuery: query });
  };

  const handleSelectCategory = (category: BookCategory) => {
    updateRoute({ page: 'katalog', initialCategory: category });
  };

  const handleOpenBook = (bookId?: string) => {
    updateRoute({ page: 'katalog', bookId });
  };

  const handleOpenNews = (newsId?: string) => {
    updateRoute({ page: 'berita', newsId });
  };

  const handleConsultLibrarian = (librarianName: string) => {
    updateRoute({
      page: 'kontak',
      contactTopic: 'Konsultasi Pustakawan',
      contactLibrarian: librarianName,
    });
  };

  const handleReserveBook = (bookId: string) => {
    if (reservedBookIds.includes(bookId)) return;
    setReservedBookIds((prev) => [...prev, bookId]);
    setBooks((prev) =>
      prev.map((book) =>
        book.id === bookId && book.availableCopies > 0
          ? { ...book, availableCopies: book.availableCopies - 1 }
          : book
      )
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#14532D] focus:text-white focus:rounded-md focus:text-sm"
      >
        Langsung ke konten utama
      </a>

      <Navbar currentPage={route.page} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {route.page === 'beranda' && (
          <HomePage
            books={books}
            onNavigate={handleNavigate}
            onSearchCatalog={handleSearchCatalog}
            onSelectCategory={handleSelectCategory}
            onOpenBook={(id) => handleOpenBook(id)}
            onOpenNews={(id) => handleOpenNews(id)}
          />
        )}

        {route.page === 'katalog' && (
          <CatalogPage
            key={`${route.initialQuery ?? ''}-${route.initialCategory ?? ''}-${route.bookId ?? 'list'}`}
            books={books}
            selectedBookId={route.bookId}
            initialQuery={route.initialQuery}
            initialCategory={route.initialCategory}
            onSelectBook={handleOpenBook}
            onReserveBook={handleReserveBook}
            reservedBookIds={reservedBookIds}
          />
        )}

        {route.page === 'layanan' && <ServicesPage onNavigate={handleNavigate} />}

        {route.page === 'e-resources' && <EResourcesPage onNavigate={handleNavigate} />}

        {route.page === 'profil' && (
          <ProfilePage onConsultLibrarian={handleConsultLibrarian} />
        )}

        {route.page === 'berita' && (
          <NewsPage selectedNewsId={route.newsId} onSelectNews={handleOpenNews} />
        )}

        {route.page === 'kontak' && (
          <ContactPage
            initialTopic={route.contactTopic}
            initialLibrarian={route.contactLibrarian}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
