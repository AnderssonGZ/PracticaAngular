import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book';

@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-book.html',
  styleUrl: './add-book.css'
})
export class AddBook {
  private bookService = inject(BookService);
  private router = inject(Router);

  title = signal('');
  author = signal('');
  year = signal(2026);
  genre = signal<'Ficcion' | 'Tecnico' | 'Historia' | 'Ciencia'>('Tecnico');
  rating = signal(3);
  description = signal('');

  submit() {
    if (!this.title().trim() || !this.author().trim()) return;

    this.bookService.addBook({
      title: this.title(),
      author: this.author(),
      year: this.year(),
      genre: this.genre(),
      rating: this.rating(),
      description: this.description(),
      available: true,
      
    });

    this.router.navigate(['/libros']);
				}
		}