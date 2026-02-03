import { CommonModule } from '@angular/common';
import { Component, HostListener, ViewEncapsulation } from '@angular/core';
import { Router, RouterOutlet,RouterLink } from '@angular/router';
import { RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, CommonModule, RouterLinkActive,RouterLink],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
  standalone: true
  
})
export class Layout {
  isScrolled = false;
  mobileActive = false;
  currentPath = 'home';

  constructor(private router: Router) {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  navigate(path: string) {
    this.currentPath = path;
    this.mobileActive = false;
    this.router.navigate(['/gosure/' + path]);
  }

  toggleMobile() {
    this.mobileActive = !this.mobileActive;
  }

  onGetStarted() {
    // Logic for tenant redirection
    window.location.href = 'https://dev.gosure.ai/accessible/sso-login';
  }

}
