import { createAction, props } from '@ngrx/store';
import { Issue } from '../../core/models/issue.model.js';

export const loadIssues = createAction('[Issue] Load Issues');
export const loadIssuesSuccess = createAction('[Issue] Load Issues Success', props<{ issues: Issue[] }>());
export const loadIssuesFailure = createAction('[Issue] Load Issues Failure', props<{ error: string }>());

export const addIssue = createAction('[Issue] Add Issue', props<{ issue: Issue }>());
export const updateIssue = createAction('[Issue] Update Issue', props<{ issue: Issue }>());
export const deleteIssue = createAction('[Issue] Delete Issue', props<{ id: number }>());

export const setFilter = createAction('[Issue] Set Filter', props<{ status: string }>());
export const setSearch = createAction('[Issue] Set Search', props<{ query: string }>());
