import { Routes } from '@angular/router';
import { CharacterdetailsComponent } from './components/characterdetails/characterdetails.component';
import { HpDashboardComponent } from './components/hp-dashboard/hp-dashboard.component';

export const routes: Routes = [
  {
    path: '',
    component: HpDashboardComponent
  },
  {
    path: 'character/:id',
    component: CharacterdetailsComponent
  }
];
