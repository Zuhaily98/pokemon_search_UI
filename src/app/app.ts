import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PokemonSearch } from './components/pokemon-search/pokemon-search';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PokemonSearch],
  template: `<div class="app-shell">
              <app-pokemon-search></app-pokemon-search>
            </div>`,
  styles: [`
    .app-shell {
      min-height: 100vh;
      display:flex;
      align-items:center;
      justify-content:center;
      background: linear-gradient(135deg, #f0f4ff 0%, #fffaf0 100%);
    }
  `]
})
export class App {
  protected readonly title = signal('pokemon-frontend');
}
