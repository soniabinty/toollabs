import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-all-category',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './all-category.html',
  styleUrls: ['./all-category.css'] // optional
})
export class AllCategoryComponent {
  categories = [
    {
      name: 'IMAGE TOOLS',
      link: '/tools/design',
      icon: 'fas fa-pencil-alt',
      color: 'from-pink-200 to-pink-400',
      iconColor: 'text-pink-600'
    },
    {
      name: 'TEXT TOOLS',
      link: 'tools/text-tools',
      icon: 'fas fa-code',
      color: 'from-blue-200 to-blue-400',
      iconColor: 'text-blue-600'
    },
    {
      name: 'PDF TOOLS',
      link: '/tools/marketing',
      icon: 'fas fa-bullhorn',
      color: 'from-yellow-200 to-yellow-400',
      iconColor: 'text-yellow-600'
    },
    // Add more categories here
  ];
}