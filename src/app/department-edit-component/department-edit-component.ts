import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute ,RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Department } from '../add-employee/add-employee'
import { Header } from '../header/header';
@Component({
  selector: 'app-department-edit-component',
  imports: [FormsModule, CommonModule, Header],
  templateUrl: './department-edit-component.html',
  styleUrl: './department-edit-component.css'
})
export class DepartmentEditComponent implements OnInit {
  department: Department = { deptId: 0, deptName: '' };

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idStr = this.route.snapshot.paramMap.get('id');
    if (!idStr) {
      this.router.navigate(['/DepartmentList']);
      return;
    }
    const id = +idStr;

    this.api.getDepartmentById(id).subscribe(
      (res) => (this.department = res),
      (err) => console.error(err)
    );
  }

  saveDepartment(): void {
    this.api.updateDepartment(this.department.deptId, this.department).subscribe(
      () => this.router.navigate(['/DepartmentList']),
      (err) => console.error(err)
    );
  }
}
