import { Component } from '@angular/core';
import { TaskService } from './TaskService/task.service';
import { Observable, map } from 'rxjs';
import { TaskFormComponent } from './task-form/task-form';
import { TaskListComponent } from './task-list/task-list';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ TaskListComponent, TaskFormComponent, AsyncPipe],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  totalTasks$: Observable<number>;

  constructor(private taskService: TaskService) {
    this.totalTasks$ = this.taskService.getTasks().pipe(map((tasks: any[]) => tasks.length));
  }
}

export { AppComponent as App };
