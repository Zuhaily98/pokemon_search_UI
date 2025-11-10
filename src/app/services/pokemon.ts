import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Pokemon {
  private apiUrl = 'http://localhost:8080/api/pokemon';

  constructor(private http: HttpClient) {}

  getPokemon(name: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${name.toLowerCase()}`);
  }
}
