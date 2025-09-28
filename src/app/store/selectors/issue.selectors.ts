import { createSelector, createFeatureSelector } from '@ngrx/store';
import { IssueState } from '../reducers/issue.reducer.js';

export const selectIssueState = createFeatureSelector<IssueState>('issues');

export const selectAllIssues = createSelector(selectIssueState, state => state.issues);
export const selectFilter = createSelector(selectIssueState, state => state.filter);
export const selectSearch = createSelector(selectIssueState, state => state.search);
export const selectLoading = createSelector(selectIssueState, state => state.loading);
export const selectError = createSelector(selectIssueState, state => state.error);

export const selectFilteredIssues = createSelector(
  selectAllIssues,
  selectFilter,
  selectSearch,
  (issues, filter, search) => {
    return issues.filter(issue =>
      (filter ? issue.status === filter : true) &&
      (search ? issue.title.toLowerCase().includes(search.toLowerCase()) : true)
    );
  }
);
