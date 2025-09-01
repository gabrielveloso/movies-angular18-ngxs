import { State, Action, StateContext, Selector } from '@ngxs/store';
import {
	AddLastVisitedMovie,
	ClearLastVisitedMovies,
} from './last-visited.actions';
import { Movie } from '../shared/client/movie.model';

const STORAGE_KEY = 'lastVisitedMovies';
const MAX = 5;

export interface LastVisitedStateModel {
	movies: Movie[];
}

@State<LastVisitedStateModel>({
	name: 'lastVisited',
	defaults: {
		movies: JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'),
	},
})
export class LastVisitedState {
	@Selector()
	static movies(state: LastVisitedStateModel): Movie[] {
		return state.movies;
	}

	@Action(AddLastVisitedMovie)
	add(ctx: StateContext<LastVisitedStateModel>, action: AddLastVisitedMovie) {
		const current = ctx
			.getState()
			.movies.filter((m) => m.id !== action.movie.id);
		const updated = [action.movie, ...current].slice(0, MAX);
		ctx.patchState({ movies: updated });
		localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
	}

	@Action(ClearLastVisitedMovies)
	clear(ctx: StateContext<LastVisitedStateModel>) {
		ctx.patchState({ movies: [] });
		localStorage.setItem(STORAGE_KEY, '[]');
	}
}
