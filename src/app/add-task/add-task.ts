import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Task, TaskService } from '../service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.html',
  imports: [FormsModule, CommonModule],
  styleUrls: ['./add-task.scss']
})
export class AddTaskComponent {
  taskTitle: string = '';
  taskDescription: string = '';
  priority: string = 'medium';
  showSuccess: boolean = false;

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  addTask() {
    if (this.taskTitle.trim()) {
      this.taskService.addTask({
        title: this.taskTitle,
        description: this.taskDescription,
        priority: this.priority
      });
      
      this.showSuccess = true;
      
      // Reset form
      this.taskTitle = '';
      this.taskDescription = '';
      this.priority = 'medium';
      
      // Hide success message and redirect after 2 seconds
      setTimeout(() => {
        this.showSuccess = false;
        this.router.navigate(['/tasks']);
      }, 2000);
    }
  }

  cancel() {
    this.router.navigate(['/tasks']);
  }
}