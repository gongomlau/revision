export interface Book {
  id?: string;
  openLibraryId?: string; 
  title: string;
  author: string;
  year?: number;
  pages?: number;
  coverUrl?: string;
  synopsis?: string;
  rating?: number;
  comment?: string;
}
