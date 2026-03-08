import fs from 'fs';
import path from 'path';
import { Author } from '@/types/post';

const authorsFilePath = path.join(process.cwd(), 'data/authors.json');

let authorsCache: Author[] | null = null;

export function getAllAuthors(): Author[] {
  if (authorsCache) {
    return authorsCache;
  }

  try {
    const fileContents = fs.readFileSync(authorsFilePath, 'utf8');
    authorsCache = JSON.parse(fileContents);
    return authorsCache;
  } catch (error) {
    console.error('Error reading authors data:', error);
    return [];
  }
}

export function getAuthorById(id: string): Author | null {
  const authors = getAllAuthors();
  return authors.find((author) => author.id === id) || null;
}

export function getAuthorByName(name: string): Author | null {
  const authors = getAllAuthors();
  return authors.find((author) => author.name === name) || null;
}

export function getAuthorsByIds(ids: string[]): Author[] {
  const authors = getAllAuthors();
  return authors.filter((author) => ids.includes(author.id));
}

export function getAuthorMap(): Map<string, Author> {
  const authors = getAllAuthors();
  const authorMap = new Map<string, Author>();
  authors.forEach((author) => {
    authorMap.set(author.name, author);
  });
  return authorMap;
}

export function getAuthorSocialHandles(authorName: string): Author['social_handles'] | null {
  const author = getAuthorByName(authorName);
  return author?.social_handles || null;
}

export function getAuthorProfileImage(authorName: string): string | null {
  const author = getAuthorByName(authorName);
  return author?.profile_image || null;
}

export function getAuthorBio(authorName: string): string | null {
  const author = getAuthorByName(authorName);
  return author?.bio || null;
}