
import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { IssueService } from '../../core/Services/issue.service.js';
import * as IssueActions from '../actions/issue.actions.js';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable()
export class IssueEffects {
  constructor(private actions$: Actions, private issueService: IssueService) {}

  loadIssues$ = createEffect(() =>
    this.actions$.pipe(
      ofType(IssueActions.loadIssues),
      switchMap(() =>
        this.issueService.getIssues().pipe(
          map(issues => IssueActions.loadIssuesSuccess({ issues })),
          catchError(error => of(IssueActions.loadIssuesFailure({ error: error.message })))
        )
      )
    )
  );
}
