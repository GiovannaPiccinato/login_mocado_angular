import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Sobre } from './pages/sobre/sobre';
import { ConsultoresForm } from './pages/consultores-form/consultores-form';
import { ConsultoresLista } from './pages/consultores-lista/consultores-lista';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login},
  {
    path: 'consultores',
    component: ConsultoresLista,
    canActivate: [AuthGuard]
  },
  {
    path: 'consultores/novo',
    component: ConsultoresForm,
    canActivate: [AuthGuard],
    data: { perfil: 'admin' }
  },
  {
    path: 'consultores/editar/:id',
    component: ConsultoresForm,
    canActivate: [AuthGuard],
    data: { perfil: 'admin' }
  },
  {
    path: 'sobre',
    component: Sobre,
    // canActivate: [AuthGuard]
  }
];
