import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Issue, IssueStatus } from '../../core/models/issue.model.js';
import { selectFilteredIssues } from '../../store/selectors/issue.selectors.js';
import { updateIssue, deleteIssue } from '../../store/actions/issue.actions.js';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-issue-list',
  imports: [CommonModule,FormsModule,MatCardModule,MatIconModule,MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule, ReactiveFormsModule],
  templateUrl: './issue-list.html',
  styleUrl: './issue-list.scss'
})
export class IssueListComponent {
  issues$: Observable<Issue[]>;
  statuses = Object.values(IssueStatus);

  constructor(private store: Store) {
    this.issues$ = this.store.select(selectFilteredIssues);
  }

  onStatusChange(issue: Issue, newStatus: IssueStatus) {
    this.store.dispatch(updateIssue({ issue: { ...issue, status: newStatus } }));
  }

  onDelete(id: number) {
    this.store.dispatch(deleteIssue({ id }));
  }
}