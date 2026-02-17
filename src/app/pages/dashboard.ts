import { Component } from "@angular/core";
import { TaskForm } from "../components/task-form/task-form";
import { TaskList } from "../components/task-list/task-list";

@Component({
    selector: 'app-dashboard',
    imports: [TaskForm, TaskList],
    templateUrl: 'dashboard.html'
})

export class Dashboard{}