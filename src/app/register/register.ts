import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../api.service';
import { User } from '../add-employee/add-employee';

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
    user: User = {
    username: '',
    password: ''
  };

  errorMessage = '';

  constructor(private api: ApiService, private router: Router) {}

  register() {
    this.api.register(this.user).subscribe({
      next: () => {
        alert('Registration successful! Please login.');
        this.router.navigate(['/Login']);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Registration failed. Try again!';
      }
    });
  }
}