import { Task } from '../context/TaskContext';

export function sortTasksByStatus(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    if (a.done === b.done) return 0;
    if (a.done) return 1;
    return -1;
  });
}
