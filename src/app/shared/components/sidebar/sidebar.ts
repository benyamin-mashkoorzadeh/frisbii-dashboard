import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  isDark = signal(false)
  
  toggleTheme() {
    this.isDark.update(v => !v)

    document.body.classList.toggle('dark-theme')
  } 
}
