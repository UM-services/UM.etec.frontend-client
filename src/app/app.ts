import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavigationService } from './core/services/navigation.service';
import { AuthService } from './core/auth/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
  protected readonly navService = inject(NavigationService);
  protected readonly authService = inject(AuthService);
  protected readonly router = inject(Router);
  protected showModuleDropdown = false;
  protected showUserDropdown = false;

  toggleModuleDropdown() {
    this.showModuleDropdown = !this.showModuleDropdown;
    this.showUserDropdown = false;
  }
  
  toggleUserDropdown() {
    this.showUserDropdown = !this.showUserDropdown;
    this.showModuleDropdown = false;
  }

  selectModule(moduleId: string) {
    this.navService.setActiveModule(moduleId);
    this.showModuleDropdown = false;
    
    const activeModule = this.navService.activeModule();
    if (activeModule && activeModule.groups.length > 0 && activeModule.groups[0].items.length > 0) {
      this.router.navigate([activeModule.groups[0].items[0].route]);
    }
  }
  
  logout() {
    this.authService.logout();
    this.showUserDropdown = false;
    this.router.navigate(['/login']);
  }
}

