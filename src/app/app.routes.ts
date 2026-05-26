import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home-page.component';
import { CatalogPageComponent } from './pages/catalog/catalog-page.component';
import { SupportPageComponent } from './pages/support/support-page.component';
import { UserPageComponent } from './pages/user/user-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'catalog', component: CatalogPageComponent },
  { path: 'support', component: SupportPageComponent },
  { path: 'user', component: UserPageComponent },
  { path: '**', redirectTo: '' }
];
