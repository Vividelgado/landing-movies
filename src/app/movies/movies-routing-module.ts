import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MovieList } from './movie-list/movie-list';
import { MovieDetail } from './movie-detail/movie-detail';

const routes: Routes = [
  { path: '', component: MovieList },
  { path: ':id', component: MovieDetail }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MoviesRoutingModule { }
