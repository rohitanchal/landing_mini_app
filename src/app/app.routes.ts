import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent:() => 
            import('./home/home.component').then(m => m.HomeComponent)
    },

    {
        path: 'services',
        loadComponent:() => 
            import('./service/service.component').then(m => m.ServiceComponent)
    },

    {
        path: 'about',
        loadComponent:() => 
            import('./about/about.component').then(m => m.AboutComponent)
    },

    {
        path: 'contact',
        loadComponent: () => 
            import('./contact/contact.component').then(m => m.ContactComponent)
    }
];
