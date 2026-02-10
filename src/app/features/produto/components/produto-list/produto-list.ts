import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { ProdutoService } from '../../services/produtoService';
import { Produto } from '../../models/produto';

@Component({
  selector: 'app-produto-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSlideToggleModule,
    MatSnackBarModule,
    MatChipsModule
  ],
  templateUrl: './produto-list.html',
  styleUrl: './produto-list.scss'
})
export class ProdutoListComponent implements OnInit {
  
  displayedColumns: string[] = ['codigo', 'descricao', 'status', 'acoes'];
  produtos: Produto[] = [];

  constructor(private service: ProdutoService) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos() {
    this.service.listar().subscribe({
      next: (dados: Produto[]) => {
        this.produtos = dados; 
      },
      error: (err: any) => console.error('Erro na API:', err)
    });
  }
}