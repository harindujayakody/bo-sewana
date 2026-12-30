import { Redirect, useLocalSearchParams } from 'expo-router';

import { BookReader } from '@/components/book-reader';
import { BOOKS } from '@/data/books';

export default function BookScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const book = BOOKS.find((item) => item.id === id);
  return book ? <BookReader key={id} book={book} /> : <Redirect href="/books" />;
}
