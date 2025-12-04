import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  imports: [FormsModule, CommonModule],
  styleUrls: ['./contact.scss']
})
export class ContactComponent {
  contactForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  showSuccess: boolean = false;
  showError: boolean = false;

  contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'contact@taskmanager.com',
      link: 'mailto:contact@taskmanager.com'
    },
    {
      icon: '📱',
      title: 'Téléphone',
      value: '+216 12 345 678',
      link: 'tel:+21612345678'
    },
    {
      icon: '📍',
      title: 'Adresse',
      value: 'Tunis, Tunisie',
      link: null
    },
    {
      icon: '🌐',
      title: 'Site Web',
      value: 'www.taskmanager.com',
      link: 'https://www.taskmanager.com'
    }
  ];

  socialLinks = [
    { icon: '🔵', name: 'Facebook', url: '#' },
    { icon: '🔷', name: 'Twitter', url: '#' },
    { icon: '📷', name: 'Instagram', url: '#' },
    { icon: '💼', name: 'LinkedIn', url: '#' }
  ];

  submitForm() {
    // Validation simple
    if (!this.contactForm.name || !this.contactForm.email || !this.contactForm.message) {
      this.showError = true;
      setTimeout(() => this.showError = false, 3000);
      return;
    }

    // Simuler l'envoi du formulaire
    console.log('Formulaire soumis:', this.contactForm);
    
    this.showSuccess = true;
    
    // Réinitialiser le formulaire
    this.contactForm = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };

    // Cacher le message de succès après 5 secondes
    setTimeout(() => this.showSuccess = false, 5000);
  }

  resetForm() {
    this.contactForm = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
    this.showSuccess = false;
    this.showError = false;
  }
}