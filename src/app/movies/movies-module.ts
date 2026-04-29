import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MoviesRoutingModule } from './movies-routing-module';
import { MovieList } from './movie-list/movie-list';
import { MovieDetail } from './movie-detail/movie-detail';

@NgModule({
  declarations: [MovieList, MovieDetail],
  imports: [CommonModule, FormsModule, MoviesRoutingModule],
  providers: [DatePipe]
})
export class MoviesModule { }
