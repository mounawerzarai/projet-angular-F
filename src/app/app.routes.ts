import { Routes } from '@angular/router';
import { TasksComponent } from './tasks/tasks';
import { HomeComponent } from './home/home';
import { AddTaskComponent } from './add-task/add-task';
import { AboutComponent } from './about/about';
import { ContactComponent } from './contact/contact';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent},
  { path: 'tasks', component: TasksComponent },
  { path: 'add', component: AddTaskComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '/home' }
];

