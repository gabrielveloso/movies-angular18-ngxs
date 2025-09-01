import { Selector } from '@ngxs/store';
import { LastVisitedState, LastVisitedStateModel } from './last-visited.state';

export class LastVisitedSelectors {
	@Selector([LastVisitedState])
	static movies(state: LastVisitedStateModel) {
		return state.movies;
	}
}
