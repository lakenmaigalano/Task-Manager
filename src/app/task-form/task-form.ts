import { Component } from '@angular/core';
import { TaskService } from '../TaskService/task.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.css']
})
export class TaskFormComponent {
  taskName: string = '';

  constructor(private taskService: TaskService) {}


  addTask(): void {
    if (this.taskName.trim()) {
      this.taskService.addTask(this.taskName);
      this.taskName = ''; 
    }
  }
}


