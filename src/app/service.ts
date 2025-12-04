import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  description?: string;
  priority?: string;
  completed: boolean;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Apprendre Angular',
      description: 'Suivre le tutoriel officiel',
      priority: 'high',
      completed: false,
      createdAt: new Date('2024-01-15')
    },
    {
      id: 2,
      title: 'Créer un projet',
      description: 'Développer une application de gestion de tâches',
      priority: 'medium',
      completed: true,
      createdAt: new Date('2024-01-10')
    },
    {
      id: 3,
      title: 'Déployer l\'application',
      description: 'Mettre en ligne sur un serveur',
      priority: 'low',
      completed: false,
      createdAt: new Date('2024-01-20')
    }
  ];

  constructor() {
    // Charger les tâches depuis le localStorage si disponibles
    this.loadFromLocalStorage();
  }

  // Récupérer toutes les tâches
  getTasks(): Task[] {
    return this.tasks;
  }

  // Récupérer une tâche par ID
  getTaskById(id: number): Task | undefined {
    return this.tasks.find(task => task.id === id);
  }

  // Ajouter une nouvelle tâche
  addTask(taskData: { title: string; description?: string; priority?: string }): Task {
    const newTask: Task = {
      id: this.generateId(),
      title: taskData.title,
      description: taskData.description || '',
      priority: taskData.priority || 'medium',
      completed: false,
      createdAt: new Date()
    };

    this.tasks.push(newTask);
    this.saveToLocalStorage();
    return newTask;
  }

  // Mettre à jour une tâche
  updateTask(id: number, updates: Partial<Task>): Task | null {
    const index = this.tasks.findIndex(task => task.id === id);
    if (index !== -1) {
      this.tasks[index] = { ...this.tasks[index], ...updates };
      this.saveToLocalStorage();
      return this.tasks[index];
    }
    return null;
  }

  // Basculer le statut d'une tâche
  toggleTask(id: number): void {
    const task = this.tasks.find(task => task.id === id);
    if (task) {
      task.completed = !task.completed;
      this.saveToLocalStorage();
    }
  }

  // Supprimer une tâche
  deleteTask(id: number): boolean {
    const initialLength = this.tasks.length;
    this.tasks = this.tasks.filter(task => task.id !== id);
    
    if (this.tasks.length < initialLength) {
      this.saveToLocalStorage();
      return true;
    }
    return false;
  }

  // Supprimer toutes les tâches complétées
  deleteCompletedTasks(): void {
    this.tasks = this.tasks.filter(task => !task.completed);
    this.saveToLocalStorage();
  }

  // Récupérer les statistiques
  getStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter(task => task.completed).length;
    const active = total - completed;
    const highPriority = this.tasks.filter(task => task.priority === 'high' && !task.completed).length;

    return {
      total,
      completed,
      active,
      highPriority,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  }

  // Filtrer les tâches par priorité
  getTasksByPriority(priority: string): Task[] {
    return this.tasks.filter(task => task.priority === priority);
  }

  // Rechercher des tâches
  searchTasks(query: string): Task[] {
    const lowerQuery = query.toLowerCase();
    return this.tasks.filter(task => 
      task.title.toLowerCase().includes(lowerQuery) ||
      (task.description && task.description.toLowerCase().includes(lowerQuery))
    );
  }

  // Générer un ID unique
  private generateId(): number {
    return this.tasks.length > 0 
      ? Math.max(...this.tasks.map(task => task.id)) + 1 
      : 1;
  }

  // Sauvegarder dans le localStorage
  private saveToLocalStorage(): void {
    try {
      localStorage.setItem('tasks', JSON.stringify(this.tasks));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des tâches:', error);
    }
  }

  // Charger depuis le localStorage
  private loadFromLocalStorage(): void {
    try {
      const savedTasks = localStorage.getItem('tasks');
      if (savedTasks) {
        this.tasks = JSON.parse(savedTasks).map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt)
        }));
      }
    } catch (error) {
      console.error('Erreur lors du chargement des tâches:', error);
    }
  }

  // Réinitialiser toutes les tâches (pour les tests)
  resetTasks(): void {
    this.tasks = [];
    this.saveToLocalStorage();
  }
}