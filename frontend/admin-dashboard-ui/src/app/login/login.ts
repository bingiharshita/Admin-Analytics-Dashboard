import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}
login() {
  this.http.post<any>('http://localhost:5001/api/auth/login', {
    email: this.email,
    password: this.password
  }).subscribe(res => {
    localStorage.setItem('token', res.token);

    const payload = JSON.parse(atob(res.token.split('.')[1]));

    if (payload.role === 'admin') {
      this.router.navigate(['/dashboard']);
    } else {
      this.router.navigate(['/user-dashboard']);
    }
  });
}



}
