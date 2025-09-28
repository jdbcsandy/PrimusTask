import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config.js';
import { App } from './app/app.js';
import { provideStore } from '@ngrx/store';
import { issueReducer } from './app/store/reducers/issue.reducer.js';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error('my main.js error',err));

  bootstrapApplication(App, {
  providers: [
    provideStore({ issues: issueReducer })
  ]
});