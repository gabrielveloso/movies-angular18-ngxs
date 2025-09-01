import { Movie } from '../shared/client/movie.model';

export class AddLastVisitedMovie {
	static readonly type = '[LastVisited] Add Movie';
	constructor(public movie: Movie) {}
}

export class ClearLastVisitedMovies {
	static readonly type = '[LastVisited] Clear Movies';
}
