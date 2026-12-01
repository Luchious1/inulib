export type PageId =
  | 'beranda'
  | 'katalog'
  | 'layanan'
  | 'e-resources'
  | 'profil'
  | 'berita'
  | 'kontak';

export interface RouteState {
  page: PageId;
  bookId?: string;
  initialQuery?: string;
  initialCategory?: string;
  newsId?: string;
  contactTopic?: string;
  contactLibrarian?: string;
}
