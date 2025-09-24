import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { Department } from '../add-employee/add-employee';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Header } from '../header/header';

@Component({
  selector: 'app-department-add',
  standalone: true,
  imports: [FormsModule, CommonModule,Header],
  templateUrl: './department-add.html',
  styleUrls: ['./department-add.css']  // ✅ fixed
})
export class DepartmentAdd implements OnInit {
  department: Department = { deptId: 0, deptName: '' };
  isEdit = false;

  constructor(private api: ApiService,private  router: Router) {}

  ngOnInit(): void {}

  saveDepartment(): void {
    if (!this.department.deptName.trim()) {
      alert('Department name is required!');
      return;
    }

    this.api.addDepartment(this.department).subscribe({
      next: (dep) => {
        alert('Department added successfully!');
        this.department = { deptId: 0, deptName: '' }; // reset form
                this.router.navigate(['/DepartmentList']); // ✅ redirect to list page

      },
      error: (err) => console.error('Error saving department', err)
    });
  }
}
