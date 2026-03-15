import { Component, input } from '@angular/core';

@Component({
  selector: 'app-error-state',
  imports: [],
  templateUrl: './error-state.html',
  styleUrl: './error-state.scss',
})
export class ErrorState {
  title = input<string>('something went wrong!')
  description = input<string>('please try again later.')
}
