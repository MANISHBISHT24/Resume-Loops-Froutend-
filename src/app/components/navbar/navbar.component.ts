import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  menuOpen = false;

  links = [
    { path: '/dashboard', label: 'Dashboard', icon: 'grid' },
    { path: '/documents', label: 'Documents', icon: 'file' },
    { path: '/templates', label: 'Templates', icon: 'layout' },
    { path: '/applications', label: 'Applications', icon: 'briefcase' },
    { path: '/shared-links', label: 'Shared links', icon: 'link' }
  ];

  constructor(public auth: AuthService, private router: Router) {}

  get initials(): string {
    const name = this.auth.currentUser?.name || '';
    return name
      .split(' ')
      .map(p => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  logout() {
    this.auth.logout();
    this.closeMenu();
    this.router.navigate(['/login']);
  }
}
