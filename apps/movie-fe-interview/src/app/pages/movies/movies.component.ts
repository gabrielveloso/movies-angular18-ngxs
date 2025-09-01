import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
	ChangeDetectionStrategy,
	Component,
	computed,
	inject,
	signal,
	effect,
} from '@angular/core';
import { MovieMockClient } from '../../shared';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
	selector: 'app-movies',
	standalone: true,
	imports: [ReactiveFormsModule, CommonModule, RouterModule],
	templateUrl: './movies.component.html',
	styleUrl: './movies.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MoviesComponent {
	private movieClient = inject(MovieMockClient);
	private route = inject(ActivatedRoute);
	private router = inject(Router);

	moviesData = toSignal(this.movieClient.getAll$(), { initialValue: [] });
	term = signal<string>('');
	selectedGenres = signal<string[]>([]);

	filteredMoviesByTerm = computed(() => {
		let movies = this.moviesData();

		if (this.term()) {
			const termLower = this.term().toLowerCase();
			movies = movies.filter((movie) =>
				movie.title.toLowerCase().includes(termLower)
			);
		}
		return movies;
	});

	filteredMovies = computed(() => {
		let movies = this.filteredMoviesByTerm();

		if (this.selectedGenres().length > 0) {
			movies = movies.filter((movie) =>
				movie.genres.some((genre) => this.selectedGenres().includes(genre))
			);
		}
		return movies;
	});

	genres = computed(() => {
		const genresSet = new Set<string>();
		this.filteredMoviesByTerm().forEach((movie) => {
			movie.genres.forEach((genre) => genresSet.add(genre));
		});
		return Array.from(genresSet).sort();
	});

	updateUrl = effect(() => {
		const queryParams: Record<string, string | string[] | null> = {};
		queryParams['searchTerm'] = this.term() === '' ? null : this.term();
		queryParams['genre'] = this.selectedGenres();

		this.router.navigate([], {
			relativeTo: this.route,
			queryParams,
			queryParamsHandling: 'merge',
			replaceUrl: true,
		});
	});

	termControl = new FormControl('');

	constructor() {
		this.route.queryParamMap.subscribe((params) => {
			const search = params.get('searchTerm') || '';
			const genres = params.getAll('genre');
			this.term.set(search);
			this.termControl.setValue(search, { emitEvent: false });
			this.selectedGenres.set(genres);
		});

		this.termControl.valueChanges
			.pipe(debounceTime(500), distinctUntilChanged())
			.subscribe((value) => {
				this.term.set(value || '');
			});
	}

	genreHandler(genre: string) {
		console.log(genre);
		if (this.selectedGenres().includes(genre)) {
			this.selectedGenres.set(this.selectedGenres().filter((g) => g !== genre));
		} else {
			this.selectedGenres.set([...this.selectedGenres(), genre]);
		}
	}
}
