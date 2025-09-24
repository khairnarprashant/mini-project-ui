import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Employee } from '../add-employee/add-employee';
import { Router, RouterLink } from '@angular/router';
import { Header } from '../header/header';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-allemployee',
  imports: [FormsModule, CommonModule,Header, RouterLink],
  templateUrl: './allemployee.html',
  styleUrls: ['./allemployee.css']
})
export class Allemployee implements OnInit {
  employees: Employee[] = [];
  displayedEmployees: Employee[] = [];
  sortField: string = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  // Pagination
  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 1;

  constructor(private employeeService: ApiService, private router: Router) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeeService.getEmployees().subscribe(data => {
      this.employees = data;
      this.totalPages = Math.ceil(this.employees.length / this.pageSize);
      this.setPage(this.currentPage);
    });
  }

  setPage(page: number) {
    this.currentPage = page;
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.displayedEmployees = this.employees.slice(start, end);
  }

  prevPage() {
    if (this.currentPage > 1) this.setPage(this.currentPage - 1);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) this.setPage(this.currentPage + 1);
  }

  editEmployee(empId: number) {
    this.router.navigate(['/EmployeeEdit', empId]);
  }

  deleteEmployee(empId: number) {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(empId).subscribe(() => {
        this.loadEmployees();
      });
    }
  }

  sort(field: string) {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDirection = 'asc';
    }

    this.employees.sort((a: any, b: any) => {
      let valA = a[field];
      let valB = b[field];

      if (field === 'joiningDate') {
        valA = new Date(a[field]);
        valB = new Date(b[field]);
      }

      if (valA < valB) return this.sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    this.setPage(this.currentPage); 
  }

  getSortIcon(field: string): string {
    if (this.sortField !== field) return 'bi bi-arrow-down-up'; 
    return this.sortDirection === 'asc' ? 'bi bi-arrow-up' : 'bi bi-arrow-down';
  }
}
