import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Pokemon } from '../../services/pokemon';
import { HttpClientModule } from '@angular/common/http';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged, filter } from 'rxjs/operators';

@Component({
  selector: 'app-pokemon-search',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './pokemon-search.html',
  styleUrl: './pokemon-search.css',
})
export class PokemonSearch implements OnInit, OnDestroy {
  pokemonName: string = '';   // two-way bound to input
  pokemon: any = null;        // result from backend
  isLoading: boolean = false; // show loading indicator
  errorMessage: string = '';  // hold errors to show in UI
  
  private searchSubject = new Subject<string>();
  private searchSubscription?: Subscription;

  constructor(private pokemonService: Pokemon) {}

  ngOnInit() {
    // Set up the search subscription
    this.searchSubscription = this.searchSubject.pipe(
      debounceTime(300), // Wait 300ms after last event
      distinctUntilChanged(), // Only emit if value changed
      filter(term => term.length > 0) // Only search if there's a term
    ).subscribe(term => {
      this.performSearch(term);
    });
  }

  ngOnDestroy() {
    // Clean up subscription
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }

  // Called on input changes
  onSearchInput(event: any) {
    const term = event.target.value.trim();
    if (term === '') {
      this.pokemon = null;
      this.errorMessage = '';
      return;
    }
    this.searchSubject.next(term);
  }

  // Manual search when button is clicked
  searchPokemon(): void {
    if (!this.pokemonName.trim()) {
      this.errorMessage = 'Please enter a Pokemon name';
      return;
    }
    this.performSearch(this.pokemonName);
  }

  private performSearch(term: string): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.pokemon = null;

    this.pokemonService.getPokemon(term.toLowerCase())
      .subscribe({
        next: (data) => {
          this.pokemon = data;
          this.isLoading = false;
        },
        error: (error) => {
          this.errorMessage = 'Pokemon not found or an error occurred';
          this.isLoading = false;
        }
      });
  }
}
