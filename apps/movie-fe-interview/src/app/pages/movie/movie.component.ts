import {
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	inject,
	signal,
	untracked,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Movie, MovieMockClient } from '../../shared';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { Store } from '@ngxs/store';
import { AddLastVisitedMovie } from '../../state/last-visited.actions';

@Component({
	selector: 'app-movie',
	standalone: true,
	imports: [CommonModule],
	templateUrl: './movie.component.html',
	styleUrl: './movie.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieComponent {
	private route = inject(ActivatedRoute);
	private movieClient = inject(MovieMockClient);
	private store = inject(Store);

	movies = toSignal(this.movieClient.getAll$(), {
		initialValue: [] as Movie[],
	});
	slug = signal('');

	movie = computed(() => this.movies().find((m) => m.slug === this.slug()));

	addLastMovieVisited = effect(() => {
		const m = this.movie();
		untracked(() => {
			if (m) this.store.dispatch(new AddLastVisitedMovie(m));
		});
	});

	constructor() {
		this.route.paramMap.subscribe((params) => {
			this.slug.set(params.get('slug') || '');
		});
	}
}
