// tasks.component.ts
import { Component, OnInit } from '@angular/core';
import { TaskService } from '../task';
import { CommonModule } from '@angular/common';
export interface Task {
  id: number;
  title: string;
  completed: boolean;
  createdAt: Date;
}

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.html',
  imports: [CommonModule],
  styleUrls: ['./tasks.scss']
})
export class TasksComponent implements OnInit {
  tasks: Task[] = [];
  filterType: string = 'all'; // all, active, completed

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.tasks = this.taskService.getTasks();
  }

  get filteredTasks(): Task[] {
    if (this.filterType === 'active') {
      return this.tasks.filter(task => !task.completed);
    } else if (this.filterType === 'completed') {
      return this.tasks.filter(task => task.completed);
    }
    return this.tasks;
  }

  toggleTask(id: number) {
    this.taskService.toggleTask(id);
    this.loadTasks();
  }

  deleteTask(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      this.taskService.deleteTask(id);
      this.loadTasks();
    }
  }

  setFilter(type: string) {
    this.filterType = type;
  }

  get activeCount(): number {
    return this.tasks.filter(task => !task.completed).length;
  }

  get completedCount(): number {
    return this.tasks.filter(task => task.completed).length;
  }
}

// tasks.component.html
/*
<div class="tasks-container">
  <div class="header">
    <h1>Mes Tâches</h1>
    <div class="stats">
      <span class="stat">Total: {{ tasks.length }}</span>
      <span class="stat active">Actives: {{ activeCount }}</span>
      <span class="stat completed">Complétées: {{ completedCount }}</span>
    </div>
  </div>

  <div class="filters">
    <button 
      [class.active]="filterType === 'all'" 
      (click)="setFilter('all')">
      Toutes
    </button>
    <button 
      [class.active]="filterType === 'active'" 
      (click)="setFilter('active')">
      Actives
    </button>
    <button 
      [class.active]="filterType === 'completed'" 
      (click)="setFilter('completed')">
      Complétées
    </button>
  </div>

  <div class="tasks-list" *ngIf="filteredTasks.length > 0">
    <div class="task-item" *ngFor="let task of filteredTasks" 
         [class.completed]="task.completed">
      <input 
        type="checkbox" 
        [checked]="task.completed"
        (change)="toggleTask(task.id)"
        class="task-checkbox">
      
      <div class="task-content">
        <span class="task-title">{{ task.title }}</span>
        <span class="task-date">{{ task.createdAt | date:'short' }}</span>
      </div>
      
      <button class="delete-btn" (click)="deleteTask(task.id)">
        🗑️
      </button>
    </div>
  </div>

  <div class="empty-state" *ngIf="filteredTasks.length === 0">
    <div class="empty-icon">📝</div>
    <p>Aucune tâche à afficher</p>
    <a routerLink="/add" class="add-link">Créer une nouvelle tâche</a>
  </div>
</div>
*/

// tasks.component.css
/*
.tasks-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  margin-bottom: 30px;
}

.header h1 {
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 15px;
}

.stats {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.stat {
  padding: 8px 16px;
  background: #e9ecef;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
}

.stat.active {
  background: #d1ecf1;
  color: #0c5460;
}

.stat.completed {
  background: #d4edda;
  color: #155724;
}

.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
  border-bottom: 2px solid #e9ecef;
  padding-bottom: 10px;
}

.filters button {
  padding: 10px 20px;
  border: none;
  background: transparent;
  color: #666;
  font-size: 1rem;
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.3s;
}

.filters button:hover {
  background: #f8f9fa;
}

.filters button.active {
  background: #667eea;
  color: white;
}

.tasks-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 18px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.task-item:hover {
  transform: translateX(5px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.task-item.completed {
  opacity: 0.7;
  background: #f8f9fa;
}

.task-checkbox {
  width: 22px;
  height: 22px;
  cursor: pointer;
}

.task-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.task-title {
  font-size: 1.1rem;
  color: #333;
}

.task-item.completed .task-title {
  text-decoration: line-through;
  color: #999;
}

.task-date {
  font-size: 0.85rem;
  color: #999;
}

.delete-btn {
  padding: 8px 12px;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.3s;
}

.delete-btn:hover {
  background: #c82333;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: #f8f9fa;
  border-radius: 12px;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 15px;
}

.empty-state p {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 20px;
}

.add-link {
  display: inline-block;
  padding: 12px 24px;
  background: #667eea;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  transition: background 0.3s;
}

.add-link:hover {
  background: #5568d3;
}

@media (max-width: 768px) {
  .header h1 {
    font-size: 2rem;
  }
  
  .task-item {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .delete-btn {
    align-self: flex-end;
  }
}
*/