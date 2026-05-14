import { Routes } from '@angular/router';

import { HomeComponent } from './home/home';
import { VestuarioComponent } from './vestuario/vestuario';

export const routes: Routes = [

  {
    path: '',
    component: HomeComponent
  },

  {
    path: 'vestuario',
    component: VestuarioComponent
  }

];
