import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  name: string;
  isCompleted: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [];
  private nextId: number = 1;

  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(taskName: string): void {
    const newTask: Task = {
      id: this.nextId++,
      name: taskName,
      isCompleted: false,
    };
    this.tasks.push(newTask);
  }

  toggleTaskCompletion(id: number): void {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.isCompleted = !task.isCompleted;
    }
  }

  getTaskCount(): number {
    return this.tasks.length;
  }
}
