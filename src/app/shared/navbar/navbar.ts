import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MovieService } from '../../movies/services/movie';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  searchQuery = '';
  isMenuOpen = false;
  genres: string[] = [];

  constructor(private movieService: MovieService, private router: Router) {
    this.genres = this.movieService.getGenres();
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/movies'], { queryParams: { q: this.searchQuery.trim() } });
      this.searchQuery = '';
      this.closeMenu();
    }
  }

  filterByGenre(genre: string): void {
    this.router.navigate(['/movies'], { queryParams: { genre } });
    this.closeMenu();
  }
}
