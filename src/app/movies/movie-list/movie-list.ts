import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Movie } from '../../models/movie.model';
import { MovieService } from '../services/movie';

@Component({
  selector: 'app-movie-list',
  standalone: false,
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.scss'
})
export class MovieList implements OnInit {
  allMovies: Movie[] = [];
  filteredMovies: Movie[] = [];
  featuredMovie: Movie | undefined;

  searchQuery = '';
  selectedGenre = '';
  selectedYear = '';

  genres: string[] = [];
  years: number[] = [];

  constructor(
    private movieService: MovieService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.genres = this.movieService.getGenres();
    this.years = this.movieService.getYears();
    this.allMovies = this.movieService.getMovies();
    this.featuredMovie = this.movieService.getFeaturedMovies()[0];

    this.route.queryParams.subscribe(params => {
      this.searchQuery = params['q'] || '';
      this.selectedGenre = params['genre'] || '';
      this.selectedYear = '';
      this.applyFilters();
    });
  }

  applyFilters(): void {
    this.filteredMovies = this.movieService.searchMovies(
      this.searchQuery,
      this.selectedGenre,
      this.selectedYear
    );
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedGenre = '';
    this.selectedYear = '';
    this.filteredMovies = this.allMovies;
  }

  getStars(rating: number): boolean[] {
    return this.movieService.getStarArray(rating);
  }

  formatDuration(minutes: number): string {
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
  }

  hasActiveFilter(): boolean {
    return !!(this.searchQuery || this.selectedGenre || this.selectedYear);
  }
}
