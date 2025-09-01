import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { ErrorHandler, NgModule } from '@angular/core';
import {
	provideHttpClient,
	withInterceptorsFromDi,
} from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { AppPagesModule } from './pages/pages.module';
import { NgxsModule } from '@ngxs/store';
import { LastVisitedState } from './state/last-visited.state';
import { NgxsStoragePluginModule } from '@ngxs/storage-plugin';
import { GlobalErrorHandler } from './shared/client/global-error-handler';

@NgModule({
	declarations: [AppComponent],
	bootstrap: [AppComponent],
	imports: [
		CommonModule,
		RouterModule,
		BrowserModule,
		AppPagesModule,
		NgxsModule.forRoot([LastVisitedState]),
		NgxsStoragePluginModule.forRoot({
			keys: ['lastVisited'],
		}),
	],
	providers: [
		provideHttpClient(withInterceptorsFromDi()),
		{ provide: ErrorHandler, useClass: GlobalErrorHandler },
	],
})
export class AppModule {}
