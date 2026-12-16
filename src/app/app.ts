import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from './core/services/auth';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private authService = inject(AuthService);
  private router = inject(Router);
  userName = signal('Mi cuenta');

  isAuthPage = signal(['/login', '/registro'].includes(this.router.url));

  constructor() {
    this.authService.authState$.subscribe((user) => {
      this.userName.set(user?.displayName || 'Mi cuenta');
    });
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.isAuthPage.set(['/login', '/registro'].includes(this.router.url));
    });
  }

  async logout() {
    await this.authService.logout();
  }
}
