import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Department } from '../add-employee/add-employee';
import { Header } from '../header/header';

@Component({
  selector: 'app-department-list',
  imports: [FormsModule, CommonModule, RouterLink,Header],
  templateUrl: './department-list.html',
  styleUrl: './department-list.css'
})
export class DepartmentList implements OnInit {
  departments: Department[] = [];
  displayedDepartments: Department[] = [];

  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 1;

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments() {
    this.api.getDepartments().subscribe(data => {
      this.departments = data;
      this.totalPages = Math.ceil(this.departments.length / this.pageSize);
      this.updateDisplayedDepartments();
    });
  }

  updateDisplayedDepartments() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.displayedDepartments = this.departments.slice(start, end);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updateDisplayedDepartments();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updateDisplayedDepartments();
    }
  }

  addDepartment() {
    this.router.navigate(['/AddDepartment']);
  }

  editDepartment(id: number) {
    this.router.navigate(['/EditDepartment', id]);
  }

  deleteDepartment(id: number) {
    if (confirm('Are you sure?')) {
      this.api.deleteDepartment(id).subscribe(() => {
        alert('Department deleted!');
        this.loadDepartments();
      });
    }
  }
}
