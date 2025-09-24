import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from "../auth.service";
import { Home } from "../home/home";

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
   user = { username: '', password: '' };
  errorMessage = '';

  showPassword = false;

  constructor(private api: AuthService, private router: Router) {}

  login() {
  this.api.login(this.user).subscribe({
    next: (res) => {
      localStorage.setItem('token', res.token);
      localStorage.setItem('loggedIn', 'true');
      localStorage.setItem('username', res.username);
      this.router.navigate(['/Home']);
    },
    error: () => {
      this.errorMessage = 'Invalid username or password';
    }
  });
}


  // ✅ Toggle password visibility method
  togglePassword() {
    this.showPassword = !this.showPassword;
    const input = document.querySelector<HTMLInputElement>('input[name="password"]');
    if (input) {
      input.type = this.showPassword ? 'text' : 'password';
    }
  }
}