import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TicTacToeComponent } from './tic-tac-toe/tic-tac-toe.component';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [TicTacToeComponent],
  template: `
    <app-tic-tac-toe></app-tic-tac-toe>
  `,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  public readonly title = 'tic-tac-toe';
}
