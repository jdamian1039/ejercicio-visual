import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { Dashboard } from './components/dashboard/dashboard';
import { Login } from './components/login/login';
import { Usuarios } from './components/usuarios/usuarios';

@NgModule({
  declarations: [App, Navbar, Footer, Dashboard, Login, Usuarios],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
