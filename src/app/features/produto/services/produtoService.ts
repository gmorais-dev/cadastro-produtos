import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produto } from '../models/produto'; 

@Injectable({
  providedIn: 'root',
})
export class ProdutoService {
  //requestMapping 
  private readonly API = '/api/produto'; 

  constructor(private http: HttpClient) {}
  
  listar(): Observable<Produto[]> {
    return this.http.get<Produto[]>(this.API);
  }

  // @GetMapping("/buscar/{codigo}")
  buscarPorCodigo(codigo: string): Observable<Produto> {
    return this.http.get<Produto>(`${this.API}/buscar/${codigo}`);
  }

  //  @PostMapping
  salvar(produto: Produto): Observable<Produto> {
    return this.http.post<Produto>(this.API, produto);
  }
}