import { Routes } from '@angular/router';
import { ProdutoFormComponent } from './features/produto/components/produto-form/produto-form'; 
import { ProdutoListComponent } from './features/produto/components/produto-list/produto-list';

export const routes: Routes = [
  { path: '', component: ProdutoFormComponent }, 
  { path: 'consulta', component: ProdutoListComponent } 
];