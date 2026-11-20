export type Task = {
  __typename?: string;
  _id?: string;
  name: string;
  description: string;
  dueDate: Date;
  priority: "Someday" | "Focus" | "Asap!";
  points: number;
  isCompleted: boolean;
  isDue: boolean;
};

export type FetchedTasks = {
  getUserTasks: [Task];
};

export type Story = {
  __typename?: string;
  _id?: string;
  title: string;
  description: string;
  tasks: [Task];
};

export type FetchedStories = {
  getUserStories: [Story];
};
