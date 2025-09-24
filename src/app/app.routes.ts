import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Component } from '@angular/core';
import { AddEmployee } from './add-employee/add-employee';
import { Allemployee } from './allemployee/allemployee';
import { DepartmentList } from './department-list/department-list';
import { DepartmentAdd} from './department-add/department-add';
import { DepartmentEditComponent} from './department-edit-component/department-edit-component';
import { EmployeeEdit } from './employee-edit/employee-edit';
import { Header } from './header/header';
import { Login } from './login/login';
import { RoleGuard } from './role.guard';
import { Register } from './register/register';
export const routes: Routes = [
  
    { path: '', redirectTo: 'Login', pathMatch: 'full' }, 
  { path: 'Login', component: Login }, 
  { path: 'Register', component: Register },
  {path: 'Header', component: Header},
  { path: 'Home', component: Home },
  { path : 'AddEmployee', component: AddEmployee},
  { path : 'Allemployee', component: Allemployee},
  {path : 'DepartmentAdd',component: DepartmentAdd },
  { path: 'DepartmentEdit/:id', component: DepartmentEditComponent },
  { path: 'DepartmentList', component: DepartmentList, canActivate: [RoleGuard], data: { roles: ['Admin'] } },
  { path: '', redirectTo: '/DepartmentList', pathMatch: 'full' },
  { path: '', redirectTo: 'Login', pathMatch: 'full' },

  { path: 'EmployeeEdit/:id', component: EmployeeEdit },  
 

];
  