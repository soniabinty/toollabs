import { Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
@Component({
  selector: 'app-banner',
  standalone: true,
 imports: [LucideAngularModule],
  templateUrl: './banner.html',
  styleUrls: ['./banner.css']
})
export class BannerComponent {}