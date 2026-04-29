import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Movie } from '../../models/movie.model';
import { MovieService } from '../services/movie';

@Component({
  selector: 'app-movie-detail',
  standalone: false,
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.scss'
})
export class MovieDetail implements OnInit {
  movie: Movie | undefined;
  activeTab: 'sinopsis' | 'actores' | 'galeria' = 'sinopsis';

  newComment = { author: '', text: '', rating: 5 };
  hoverRating = 0;
  commentSent = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.movie = this.movieService.getMovieById(id);
      if (!this.movie) this.router.navigate(['/movies']);
      this.activeTab = 'sinopsis';
      this.commentSent = false;
    });
  }

  setTab(tab: 'sinopsis' | 'actores' | 'galeria'): void {
    this.activeTab = tab;
  }

  getStars(rating: number): boolean[] {
    return this.movieService.getStarArray(rating);
  }

  setRating(n: number): void {
    this.newComment.rating = n;
  }

  formatDuration(minutes: number): string {
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
  }

  submitComment(): void {
    if (!this.movie || !this.newComment.author.trim() || !this.newComment.text.trim()) return;
    this.movieService.addComment(this.movie.id, {
      author: this.newComment.author.trim(),
      text: this.newComment.text.trim(),
      rating: this.newComment.rating
    });
    this.movie = this.movieService.getMovieById(this.movie.id);
    this.newComment = { author: '', text: '', rating: 5 };
    this.commentSent = true;
    setTimeout(() => this.commentSent = false, 3500);
  }

  goBack(): void {
    this.router.navigate(['/movies']);
  }
}
