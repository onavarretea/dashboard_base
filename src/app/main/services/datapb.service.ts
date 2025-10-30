import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DatapbService {
  private apiPB = "http://localhost:4111/api/collections/"
  constructor(private http: HttpClient) { }

  // Método para obtener datos
  getCollection(collections: string): Observable<any> {
    return this.http.get<any>(`${this.apiPB}${collections}`).pipe(
      catchError(error => {
        console.error('Error fetching Collection:', error);
        // Manejo del error: retorna un observable vacío o un valor por defecto
        return of(null); // 
      })
    );
  }
}
