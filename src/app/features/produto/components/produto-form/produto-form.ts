import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Produto } from '../../models/produto';
import { ProdutoService } from '../../services/produtoService';
@Component({
  selector: 'app-produto-form',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSlideToggleModule,
    MatSnackBarModule
  ],
  templateUrl: './produto-form.html',
  styleUrl: './produto-form.scss'
})
export class ProdutoFormComponent implements OnInit {
  produtoForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private service: ProdutoService,
    private snackBar: MatSnackBar // Para avisos "pop-up" elegantes
  ) {}

  ngOnInit(): void {
    this.criarFormulario();
  }

  criarFormulario() {
    this.produtoForm = this.fb.group({
      descricao: ['', [Validators.required, Validators.minLength(3)]],
      codigo: ['', [Validators.required]],
      status: [true] 
    });
  }

  aoSalvar() {
    if (this.produtoForm.valid) {
      const dados = this.produtoForm.value as Produto;
      
      this.service.salvar(dados).subscribe({
        next: (res) => {
          this.snackBar.open('Produto salvo com sucesso!', 'Fechar', { duration: 3000 });
          this.limpar();
        },
        error: (err) => {
          this.snackBar.open('Erro ao salvar. Tente novamente.', 'Fechar', { duration: 3000 });
        }
      });
    }
  }

  limpar() {
    this.produtoForm.reset({ status: true });
  }
}