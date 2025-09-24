import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Employee, Department } from '../add-employee/add-employee';
import { Header } from '../header/header';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-employee-edit',
  imports: [FormsModule, CommonModule,Header],
  templateUrl: './employee-edit.html',
  styleUrl: './employee-edit.css'
})
export class EmployeeEdit implements OnInit {
    today: string = new Date().toISOString().split('T')[0]; // <-- Add this

  employee: Employee = {
    empId: 0,
    name: '',
    deptId: 0,
    designation: '',
    email: '',
    phone: '',
    address: '',
    salary: 0,
    joiningDate: '',
    resignationDate: null
  };

  departments: Department[] = [];

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private router: Router, 
     public auth: AuthService  
  ) {}

  ngOnInit(): void {
    const idStr = this.route.snapshot.paramMap.get('id');
    if (!idStr) {
      this.router.navigate(['/Employees']); // redirect if no ID
      return;
    }
    const id = +idStr;

    // ✅ Load employee by ID
    this.api.getEmployeeById(id).subscribe({
      next: (res) => {
        this.employee = res;

        // Format joining date
        this.employee.joiningDate = new Date(res.joiningDate)
          .toISOString()
          .split('T')[0];

        // Format resignation date if not null
        if (res.resignationDate) {
          this.employee.resignationDate = new Date(res.resignationDate)
            .toISOString()
            .split('T')[0];
        } else {
          this.employee.resignationDate = null;
        }
      },
      error: (err) => console.error('Error loading employee', err)
    });

    // ✅ Load departments for dropdown
    this.api.getDepartments().subscribe({
      next: (data) => (this.departments = data),
      error: (err) => console.error('Error loading departments', err)
    });
  }

  saveEmployee(): void {
    const empToSave = {
      ...this.employee,
      joiningDate: new Date(this.employee.joiningDate).toISOString(),
      resignationDate: this.employee.resignationDate
        ? new Date(this.employee.resignationDate).toISOString()
        : null // 👈 if empty, save as null
    };

    this.api.updateEmployee(this.employee.empId, empToSave).subscribe({
      next: () => this.router.navigate(['/Allemployee']),
      error: (err) => console.error('Error updating employee', err)
    });
  }
}
