import { Component } from '@angular/core';
import { provideStore, Store } from '@ngrx/store';
import { setFilter, setSearch } from '../../store/actions/issue.actions.js';
import { MatCard } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { IssueListComponent } from '../issue-list/issue-list.js';
import { IssueFormComponent } from '../issue-form/issue-form.js';

@Component({
  selector: 'app-issue-board',
  templateUrl: './issue-board.html',
  imports: [MatButtonModule, CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    IssueListComponent, IssueFormComponent],
  styleUrl: './issue-board.scss'
})
export class IssuBoardComponent {
  constructor(private store: Store) { }

  onSearch(query: string) {
    this.store.dispatch(setSearch({ query }));
  }

  onFilter(status: string) {
    this.store.dispatch(setFilter({ status }));
  }
}
