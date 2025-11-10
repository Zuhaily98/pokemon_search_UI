import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Pokemon } from '../../services/pokemon';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-pokemon-search',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './pokemon-search.html',
  styleUrl: './pokemon-search.css',
})
export class PokemonSearch {
  pokemonName: string = '';   // two-way bound to input
  pokemon: any = null;        // result from backend
  isLoading: boolean = false; // show loading indicator
  errorMessage: string = '';  // hold errors to show in UI

  constructor(private pokemonService: Pokemon) {}

  searchPokemon(): void {
    if (!this.pokemonName.trim()) {
      this.errorMessage = 'Please enter a Pokemon name';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.pokemon = null;

    this.pokemonService.getPokemon(this.pokemonName.toLowerCase())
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
