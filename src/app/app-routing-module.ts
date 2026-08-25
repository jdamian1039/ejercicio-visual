import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Login } from './components/login/login';
import { Usuarios } from './components/usuarios/usuarios';

const routes: Routes = [
  {
    path:'login',
    component:Login
  },
  {
    path:'dashboard',
    component:Dashboard, children:[
      {
        path:'usuarios', component : Usuarios
      }
    ]
  },
  {
    path:'**',
    redirectTo: 'dashboard'
  }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
