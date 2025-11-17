import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule, NgClass],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent implements OnInit {
  isAdmin = false;
  isProf = false;
  menuOpen = false;
  openSubmenu: string | null = null;

  constructor(private router: Router, private auth: AuthService) {}

  ngOnInit(): void {
    this.isAdmin = this.auth.isAdmin();
    this.isProf = this.auth.isProf();
  }

  

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }


  toggleSubmenu(menu: string) {
    this.openSubmenu = this.openSubmenu === menu ? null : menu;
  }
  navigaTo(link: string) {
    this.router.navigate([link]);
  }

  logout() {
    this.auth.logout();
  }

  aproposOptions = [
    {
      label: 'Spécialités',
      children: [
        { label: 'Ajouter / Modifier', link: '/specialite/add' },
        { label: 'Supprimer', link: '/specialite/delete' },
      ],
    },
    {
      label: 'Domaines',
      children: [
        { label: 'Ajouter / Modifier', link: '/domaines/form' },
        { label: 'Supprimer', link: '/domaines/delete' },
      ],
    },
    {
      label: 'Niveaux',
      children: [
        { label: 'Ajouter / Modifier', link: '/niveaux/form' },
        { label: 'Supprimer', link: '/niveaux/delete' },
      ],
    },
    {
      label: 'Modules',
      children: [
        { label: 'Ajouter / Modifier', link: '/modules/form' },
        { label: 'Supprimer', link: '/modules/delete' },
      ],
    },
    {
      label: 'Sessions',
      children: [
        { label: 'Ajouter / Modifier', link: '/session/form' },
        { label: 'Supprimer', link: '/session/delete' },
      ],
    },
  ];
}
