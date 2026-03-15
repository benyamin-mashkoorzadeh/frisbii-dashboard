import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-state-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './state-badge.html',
  styleUrl: './state-badge.scss',
})
export class StateBadge {
  state = input<string>('')

  badgeClass = computed(() => {
    switch (this.state()) {
      case 'active':
      case 'settled':
        return 'badge-success'

      case 'on_hold':
        return 'badge-warning'

      case 'cancelled':
      case 'failed':
        return 'badge-danger'

      default:
        return 'badge-default'
    }
  })

  label = computed(() => {
    return this.state()
      .replace('-', ' ')
      .replace('_', ' ')
      .replace(/\b\w/g, c => c.toUpperCase())
  })
}
