import {  Routes } from '@angular/router';
import { AppForm } from './app-form/app-form';
import { Helper } from './helper/helper';
import { EmpList } from './emp-list/emp-list';
import { EmpUpdate } from './emp-update/emp-update';

export const routes: Routes = [
  { path: '', component: AppForm },
  { path: 'helper', component: Helper },
  { path: 'emp-list/:id', component: EmpList },
  { path: 'emp-update/:id', component: EmpUpdate }

];
