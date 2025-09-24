import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Header } from '../header/header';

export interface Department {
  deptId: number;
  deptName: string;
}
export interface User{
   username: string,
    password: string,
}

export interface Employee {
  empId: number;
  name: string;
  deptId: number;
  designation: string;
  email: string;
  phone: string;
  address: string;
  salary : number;
  joiningDate: string;
  resignationDate?: string | null;  
  department?: Department;

}

@Component({
  selector: 'app-add-employee',
  imports: [FormsModule, CommonModule,Header],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css'
})
export class AddEmployee implements OnInit {

  today: string = new Date().toISOString().split('T')[0];

  newEmployee: Employee = {
    empId: 0,
    name: '',
    deptId: 0,
    designation: '',
    email: '',
    phone: '',
    address: '',
    salary:0,
    joiningDate: ''

  };


  departments: Department[] = [];


  constructor(private employeeService: ApiService,
        private router: Router   

  ) { }


  ngOnInit(): void {
    this.employeeService.getDepartments().subscribe({
      next: (data) => this.departments = data,
      error: (err) => console.error('Error loading departments', err)
    });
  }
  saveEmployee(): void {
    if (this.newEmployee.deptId === 0) {
      alert('Please select a department!');
      return;
    }

    const empToSave = { ...this.newEmployee, joiningDate: new Date(this.newEmployee.joiningDate).toISOString() };


    this.employeeService.addEmployee(empToSave).subscribe({
      next: (emp) => {
        alert('Employee added successfully!');
    this.router.navigate(['/Allemployee']);       },
      error: (err) => console.error('Error saving employee', err)
    });
  }
}