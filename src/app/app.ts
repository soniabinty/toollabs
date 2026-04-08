import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar';

// ✅ Import Angular directives needed for templates
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,      // ✅ For *ngFor, [ngClass], etc.
    RouterModule,      // ✅ For [routerLink]
    RouterOutlet,
    NavbarComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']  // ✅ should be styleUrls, not styleUrl
})
export class App {}