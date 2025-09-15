import { Routes } from '@angular/router';
import { AuthGuard } from '../modules/auth/services/auth.guard';

const Routing: Routes = [
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
  },
  {
    path: 'builder',
    loadChildren: () => import('./builder/builder.module').then((m) => m.BuilderModule),
  },
  {
    path: 'crafted/pages/profile',
    loadChildren: () => import('../modules/profile/profile.module').then((m) => m.ProfileModule),
    // data: { layout: 'light-sidebar' },
  },
  {
    path: 'crafted/account',
    loadChildren: () => import('../modules/account/account.module').then((m) => m.AccountModule),
    // data: { layout: 'dark-header' },
  },
  {
    path: 'crafted/pages/wizards',
    loadChildren: () => import('../modules/wizards/wizards.module').then((m) => m.WizardsModule),
    // data: { layout: 'light-header' },
  },
  {
    path: 'crafted/widgets',
    loadChildren: () => import('../modules/widgets-examples/widgets-examples.module').then((m) => m.WidgetsExamplesModule),
    // data: { layout: 'light-header' },
  },
  {
    path: 'apps/chat',
    loadChildren: () => import('../modules/apps/chat/chat.module').then((m) => m.ChatModule),
    // data: { layout: 'light-sidebar' },
  },
  {
    path: 'apps/users',
    loadChildren: () => import('./user/user.module').then((m) => m.UserModule),
      canActivate: [AuthGuard],
       data: { roles: ['ROLE_SUPERADMIN'] }



  },

  {
    path: 'apps/profiles',
    loadChildren: () => import('./profile/profile.module').then((m) => m.ProfileModule),
      canActivate: [AuthGuard],
       data: { roles: ['ROLE_SUPERADMIN'] }
  },
  {
    path: 'apps/companies',
    loadChildren: () => import('./compagnies/compagnies.module').then((m) => m.CompagniesModule),
      canActivate: [AuthGuard],
       data: { roles: ['ROLE_SUPERADMIN','ROLE_ADMINCOMPAGNIE'] }
  },
    {
    path: 'apps/typeAvion',
    loadChildren: () => import('./type-avion/type-avion.module').then((m) => m.TypeAvionModule),
      canActivate: [AuthGuard],
       data: { roles: ['ROLE_SUPERADMIN','ROLE_ADMINCOMPAGNIE'] }
  },
    {
    path: 'apps/Aereport',
    loadChildren: () => import('./aereport/aereport.module').then((m) => m.AereportModule),
      canActivate: [AuthGuard],
       data: { roles: ['ROLE_SUPERADMIN','ROLE_ADMINCOMPAGNIE'] }
  },
     {
     path: 'apps/serievols',
     loadChildren: () => import('./vols/vols.module').then((m) => m.VolsModule),
       canActivate: [AuthGuard],
       data: { roles: ['ROLE_SUPERADMIN','ROLE_VOLSADMIN'] }
   },
     {
     path: 'apps/volsimple',
     loadChildren: () => import('./simple-vol/simple-vol.module').then((m) => m.SimpleVolModule),
       canActivate: [AuthGuard],
       data: { roles: ['ROLE_SUPERADMIN','ROLE_VOLSADMIN'] }
   },
     {
     path: 'apps/SalonVIP',
     loadChildren: () => import('./salon-vip/salon-vip.module').then((m) => m.SalonVipModule),
          canActivate: [AuthGuard],
       data: { roles: ['ROLE_SUPERADMIN','ROLE_SALONVIP'] }
   },
      {
     path: 'apps/accesSalonVIP',
     loadChildren: () => import('./acces-salonvip/acces-salonvip.module').then((m) => m.AccesSalonvipModule),
      canActivate: [AuthGuard],
       data: { roles: ['ROLE_SUPERADMIN','ROLE_AGENTVIP','ROLE_SALONVIP'] }
   },
       {
     path: 'apps/etatjournalier',
     loadChildren: () => import('./journaldes-accès/journaldes-accès.module').then((m) => m.JournaldesAccèsModule),
       canActivate: [AuthGuard],
       data: { roles: ['ROLE_SUPERADMIN','ROLE_SALONVIP'] }
   },
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'error/404',
  },
];

export { Routing };
