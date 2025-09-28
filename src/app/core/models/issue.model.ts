export enum IssueStatus {
  OPEN = 'open',
  IN_PROGRESS = 'in-progress',
  DONE = 'done'
}

export interface Issue {
  id: number;
  title: string;
  description: string;
  status: IssueStatus;
}
