import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { WordCounter} from './pages/word-counter/word-counter';
export const routes: Routes = [
  { path: '', component: Home },
   { path: 'tools/text-tools', component: WordCounter}
];