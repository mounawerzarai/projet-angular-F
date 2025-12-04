import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  imports: [CommonModule],
  styleUrls: ['./about.scss']
})
export class AboutComponent {
  appVersion: string = '1.0.0';
  releaseDate: string = '2024';
  
  features = [
    {
      icon: '⚡',
      title: 'Rapide et Performant',
      description: 'Application légère optimisée pour une expérience fluide'
    },
    {
      icon: '🎨',
      title: 'Design Moderne',
      description: 'Interface utilisateur élégante et intuitive'
    },
    {
      icon: '📱',
      title: 'Responsive',
      description: 'Fonctionne sur tous les appareils et tailles d\'écran'
    },
    {
      icon: '🔒',
      title: 'Sécurisé',
      description: 'Vos données sont protégées et sécurisées'
    }
  ];

  technologies = [
    { name: 'Angular', version: '17+' },
    { name: 'TypeScript', version: '5.0+' },
    { name: 'RxJS', version: '7.0+' },
    { name: 'CSS3', version: 'Latest' }
  ];

  teamMembers = [
    {
      name: 'Marie Dupont',
      role: 'Développeur Frontend',
      avatar: '👩‍💻'
    },
    {
      name: 'Jean Martin',
      role: 'Designer UI/UX',
      avatar: '👨‍🎨'
    },
    {
      name: 'Sophie Bernard',
      role: 'Chef de Projet',
      avatar: '👩‍💼'
    }
  ];
}