
export enum PerformanceRating {
  Good = 'Good',
  Medium = 'Medium',
  ShouldImprove = 'Should Improve',
  Pending = 'Pending',
  Error = 'Error'
}

export interface Student {
  id: number;
  name: string;
  rollNo: string;
  workDone: string;
  performance: PerformanceRating;
}
