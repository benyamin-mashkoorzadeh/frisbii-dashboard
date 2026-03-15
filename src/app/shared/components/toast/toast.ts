import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [],
  templateUrl: './toast.html',
  styleUrl: './toast.scss',
})
export class Toast {
  message = input<string>('')
  type = input<'success' | 'error'>('success')
}
