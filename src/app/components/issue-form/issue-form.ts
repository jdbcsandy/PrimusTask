import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ReactiveFormsModule } from '@angular/forms';

 
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Issue, IssueStatus } from '../../core/models/issue.model.js';
import { addIssue } from '../../store/actions/issue.actions.js';

@Component({
  selector: 'app-issue-form',
  standalone: true,
  imports: [MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule, ReactiveFormsModule],
  templateUrl: './issue-form.html',
  styleUrls: ['./issue-form.scss']
})
export class IssueFormComponent {
  issueForm: FormGroup;
  statuses = Object.values(IssueStatus);

  constructor(private fb: FormBuilder, private store: Store) {
    this.issueForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      status: [IssueStatus.OPEN, Validators.required]
    });
  }

  onSubmit() {
    if (this.issueForm.valid) {
      const newIssue: Issue = {
        id: Date.now(), // simple unique ID
        ...this.issueForm.value
      };
      this.store.dispatch(addIssue({ issue: newIssue }));
      this.issueForm.reset({ status: IssueStatus.OPEN });
    }
  }
}