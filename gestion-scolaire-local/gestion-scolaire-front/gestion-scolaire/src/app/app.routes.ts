import { NiveauxFormComponent } from './pages/niveaux-form/niveaux-form.component';
import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { StudentListComponent } from './pages/student-list/student-list.component';
import { StudentFormComponent } from './pages/student-form/student-form.component';
import { StudentFicheComponent } from './pages/student-fiche/student-fiche.component';
import { StudentPaimentComponent } from './pages/student-paiment/student-paiment.component';
import { SpecialitesFormComponent } from './pages/specialites-form/specialites-form.component';
import { DomainesFormComponent } from './pages/domaines-form/domaines-form.component';
import { ModulesFormComponent } from './pages/modules-form/modules-form.component';
import { SessionsFormComponent } from './pages/sessions-form/sessions-form.component';
import { NotesFormComponent } from './pages/notes-form/notes-form.component';
import { ProfsFormComponent } from './pages/profs-form/profs-form.component';
import { ProfsListComponent } from './pages/profs-list/profs-list.component';
import { ProfsAffectationComponent } from './pages/profs-affectation/profs-affectation.component';
import { AlertePaiementComponent } from './pages/alerte-paiement/alerte-paiement.component';
import { LoginComponent } from './pages/login/login.component';
import { PersonnelComponent } from './pages/personnel/personnel.component';
import { HistoriqueEtudiantComponent } from './pages/historique-etudiant/historique-etudiant.component';
import { HistoriquePaiementsComponent } from './pages/historique-paiements/historique-paiements.component';
import { PresenceSaisieComponent } from './pages/presence-saisie/presence-saisie.component';
import { authGuard } from './guards/auth.guard';


export const routes: Routes = [
  //la route par defaut
 {
  path: '',
  redirectTo: 'login',
  pathMatch: 'full',
},

//  Page publique
  { path: 'login', component: LoginComponent },
  {
    path: 'students',
    component: StudentListComponent,
    canActivate: [authGuard],
  },
  { path: 'students/form', component: StudentFormComponent, canActivate: [authGuard] },
  { path: 'students/form/:id', component: StudentFormComponent, canActivate: [authGuard] },
  {
    path: 'students/fiche',
    component: StudentFicheComponent,
    canActivate: [authGuard],
  },
  {
    path: 'student/paiment',
    component: StudentPaimentComponent,
    canActivate: [authGuard],
  },
  {
  path: 'paiement/:id',
  component: StudentPaimentComponent,
  canActivate: [authGuard],
},
  {
    path: 'specialite/add',
    component: SpecialitesFormComponent,
    canActivate: [authGuard],
  },
  {
    path: 'specialite/delete',
    component: SpecialitesFormComponent,
    canActivate: [authGuard],
  },
  {
    path: 'domaines/form',
    component: DomainesFormComponent,
    canActivate: [authGuard],
  },
  {
    path: 'domaines/delete',
    component: DomainesFormComponent,
    canActivate: [authGuard],
  },
  {
    path: 'modules/form',
    component: ModulesFormComponent,
    canActivate: [authGuard],
  },
  {
    path: 'modules/delete',
    component: ModulesFormComponent,
    canActivate: [authGuard],
  },
  {
    path: 'niveaux/form',
    component: NiveauxFormComponent,
    canActivate: [authGuard],
  },
  {
    path: 'session/form',
    component: SessionsFormComponent,
    canActivate: [authGuard],
  },
  {
    path: 'notes/form',
    component: NotesFormComponent,
    canActivate: [authGuard],
  },
  {
    path: 'profs/form',
    component: ProfsFormComponent,
    canActivate: [authGuard],
  },
  {
    path: 'profs/liste',
    component: ProfsListComponent,
    canActivate: [authGuard],
  },
  { path: 'profs/edit/:id', component: ProfsFormComponent, canActivate: [authGuard] },
   {
    path: 'profs/affectation',
    component: ProfsAffectationComponent,
    canActivate: [authGuard],
  },
  {
    path:'alertes/paiement',
    component:AlertePaiementComponent,
    canActivate: [authGuard],
  },
  {
    path:'utilisateurs',
    component:PersonnelComponent
  },
  {
    path:'historique/ajout-etudiant',
    component:HistoriqueEtudiantComponent,
    canActivate: [authGuard],
  }
  ,
  {
    path:'historique/paiements',
    component:HistoriquePaiementsComponent,
    canActivate: [authGuard],
  },
  {
    path:'presence',
    component:PresenceSaisieComponent,
    canActivate: [authGuard],
  }
];
