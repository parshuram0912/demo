import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  constructor(private service:EmployeeService,private router:Router){

  }

  userlogin={
    username:'',
    password:''
  }
 login() {
  this.service.login(this.userlogin).subscribe({
    next: (res) => {
      console.log(res);
      if (res != null) {
        this.router.navigateByUrl('dashboard');
      }
     
    },
    error: (error) => {
      console.error('Login failed:', error);
      alert("invalid credientials")
      // Handle login error
    }
  });
}
}
