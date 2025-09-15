import { loadRemoteModule } from '@angular-architects/module-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
       {
       path: 'navigation',
       loadComponent: () =>
            loadRemoteModule({
               type: 'manifest',
               remoteName: 'angular-mfe-nav',
               exposedModule: './Component'
           })
           .then(m => m.AngularMfeNav)
   }
];
