import { Component } from "@angular/core";
import { TaskForm } from "../components/task-form/task-form";
import { TaskList } from "../components/task-list/task-list";

@Component({
    selector: 'app-dashboard',
    imports: [TaskForm, TaskList],
    template: `
        <h1>Signal Task Manager</h1>
        <app-task-form></app-task-form>
        <app-task-list></app-task-list>
    `
})

export class Dashboard{}