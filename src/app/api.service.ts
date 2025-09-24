import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Department, Employee, User } from './add-employee/add-employee';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'https://localhost:7246/api';
  constructor(private http: HttpClient) { }

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.apiUrl}/Employee`);
  }


  addEmployee(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(`${this.apiUrl}/Employee`, employee);
  }
  getEmployeeById(id: number) {
    return this.http.get<Employee>(`${this.apiUrl}/Employee/${id}`);
  }

  updateEmployee(id: number, employee: Employee): Observable<any> {
    return this.http.put(`${this.apiUrl}/Employee/${id}`, employee);
  }

  deleteEmployee(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/Employee/${id}`);
  }

  getDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(`${this.apiUrl}/Deparment`);
  }

  getDepartmentById(id: number): Observable<Department> {
    return this.http.get<Department>(`${this.apiUrl}/Deparment/${id}`);
  }

  addDepartment(dep: Department): Observable<Department> {
    return this.http.post<Department>(`${this.apiUrl}/Deparment`, dep);
  }

  updateDepartment(id: number, dep: Department): Observable<any> {
    return this.http.put(`${this.apiUrl}/Deparment/${id}`, dep);
  }

  deleteDepartment(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/Deparment/${id}`);
  }

  register(user: User): Observable<any> {
    return this.http.post(`${this.apiUrl}/Login/Register`, user);
  }
  
}
