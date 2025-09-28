import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IssuBoardComponent } from './components/issue-board/issue-board.js';

export const routes: Routes = [
  { path: '', redirectTo: '/issues', pathMatch: 'full' },
  { path: 'issuesDashBoard', component: IssuBoardComponent },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
