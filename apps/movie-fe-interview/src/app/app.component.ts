import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { LastVisitedState } from './state/last-visited.state';

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {

	private store = inject(Store);
	lastVisitedMovies = this.store.selectSignal(LastVisitedState.movies);
}
