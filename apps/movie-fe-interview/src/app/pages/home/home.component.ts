import { Component, ChangeDetectionStrategy, Signal, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { MovieMockClient, Movie } from '../../shared';

const NAME_KEBAB = 'app-home';

@Component({
	templateUrl: './home.component.html',
	styleUrls: ['./home.scss'],
	host: { class: NAME_KEBAB },
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
	movieData: Signal<Movie[]> ;
	most10PopularMovies: Signal<Movie[]> ;

	constructor(movieMockClient: MovieMockClient) {
		this.movieData = toSignal(movieMockClient.getAll$(), { initialValue: [] });

		this.most10PopularMovies = computed(() => {
			return this.movieData()
				.sort((a, b) => parseFloat(b.popularity) - parseFloat(a.popularity))
				.slice(0, 10);
		});
	}
}
