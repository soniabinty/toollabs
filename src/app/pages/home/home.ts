import { Component } from '@angular/core';
import { BannerComponent } from '../../components/banner/banner';
import { AllCategoryComponent } from '../../components/all-category/all-category';
@Component({
  selector: 'app-home',
 standalone: true,
  imports: [BannerComponent ,AllCategoryComponent], 
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
