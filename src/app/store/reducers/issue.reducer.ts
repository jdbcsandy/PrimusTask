import { createReducer, on } from '@ngrx/store';
import { Issue } from '../../core/models/issue.model.js';
import * as IssueActions from '../actions/issue.actions.js';

export interface IssueState {
  issues: Issue[];
  filter: string;
  search: string;
  loading: boolean;
  error: string | null;
}

export const initialState: IssueState = {
  issues: [],
  filter: '',
  search: '',
  loading: false,
  error: null
};

export const issueReducer = createReducer(
  initialState,
  on(IssueActions.loadIssues, state => ({ ...state, loading: true })),
  on(IssueActions.loadIssuesSuccess, (state, { issues }) => ({ ...state, issues, loading: false })),
  on(IssueActions.loadIssuesFailure, (state, { error }) => ({ ...state, error, loading: false })),
  on(IssueActions.setFilter, (state, { status }) => ({ ...state, filter: status })),
  on(IssueActions.setSearch, (state, { query }) => ({ ...state, search: query })),
  on(IssueActions.addIssue, (state, { issue }) => ({ ...state, issues: [...state.issues, issue] })),
  on(IssueActions.updateIssue, (state, { issue }) => ({
    ...state,
    issues: state.issues.map(i => i.id === issue.id ? issue : i)
  })),
  on(IssueActions.deleteIssue, (state, { id }) => ({
    ...state,
    issues: state.issues.filter(i => i.id !== id)
  }))
);
