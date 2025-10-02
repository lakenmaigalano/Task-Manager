import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Task {
  id: number;
  name: string;
  isCompleted: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  private nextId: number = 1;

  getTasks(): Observable<Task[]> {
    return this.tasksSubject.asObservable();
  }

  addTask(taskName: string): void {
    const newTask: Task = {
      id: this.nextId++,
      name: taskName,
      isCompleted: false,
    };
    const updated = [...this.tasksSubject.value, newTask];
    this.tasksSubject.next(updated);
  }

  toggleTaskCompletion(id: number): void {
    const updated = this.tasksSubject.value.map(task =>
      task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
    );
    this.tasksSubject.next(updated);
  }
}
