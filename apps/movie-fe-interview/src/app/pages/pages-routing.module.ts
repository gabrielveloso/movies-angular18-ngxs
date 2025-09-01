import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';

const ROUTES: Routes = [
	{ path: '', component: HomeComponent },
	{
		path: 'movies',
		loadComponent: () =>
			import('./movies/movies.component').then((m) => m.MoviesComponent),
	},
	{
		path: 'movie/:slug',
		loadComponent: () =>
			import('./movie/movie.component').then((m) => m.MovieComponent),
	},
	{ path: '**', redirectTo: '' },
];

@NgModule({
	imports: [
		RouterModule.forRoot(ROUTES, {
			// enableTracing: true
		}),
	],
	exports: [RouterModule],
})
export class AppPagesRoutingModule {}
