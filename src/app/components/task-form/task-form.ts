import { Component, signal } from '@angular/core';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-form',
  imports: [],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  title = signal('');

  constructor(private taskService: TaskService) {}

  add() {
    if (!this.title().trim()) return;

    this.taskService.addTask(this.title());
    this.title.set('');
  }
}
