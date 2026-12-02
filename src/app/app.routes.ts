import { Routes } from '@angular/router';
import { Home } from './core/home/home';
import { NotFound } from './core/not-found/not-found';

export const routes: Routes = [
    {path:'', redirectTo:'home', pathMatch:'full'},
    { path:'home', component:Home },
    //{ path:'conferences', loadComponent:()=>import('./core/conference-list/conference-list').then(m=>m.ConferenceList)},
     // { path:'conferences', loadChildren:()=>import('./core/conference-list/conference-list').then(m=>m.ConferenceList)},

    { path:'**' , component:NotFound},
];
