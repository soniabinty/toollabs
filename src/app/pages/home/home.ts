import { Component } from '@angular/core';
import { BannerComponent } from '../../components/banner/banner';
@Component({
  selector: 'app-home',
 standalone: true,
  imports: [BannerComponent], 
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
