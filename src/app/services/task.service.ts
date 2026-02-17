// services/task.service.ts
import { Injectable, signal, computed, effect } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {

  // private writable signal
  private _tasks = signal<Task[]>([]);

  // public readonly signal
  tasks = this._tasks.asReadonly();

  // derived state
  completedCount = computed(() =>
    this._tasks().filter(t => t.completed).length
  );

  totalCount = computed(() => this._tasks().length);

  constructor() {
    // effect runs whenever tasks change
    effect(() => {
      console.log('Tasks updated:', this._tasks());
    });
  }

  addTask(title: string) {
    const newTask: Task = {
      id: Date.now(),
      title,
      completed: false
    };

    this._tasks.update(tasks => [...tasks, newTask]);
  }

  toggleTask(id: number) {
    this._tasks.update(tasks =>
      tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  deleteTask(id: number) {
    this._tasks.update(tasks =>
      tasks.filter(t => t.id !== id)
    );
  }

}
