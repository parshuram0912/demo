import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscriber } from 'rxjs';
import { Router } from '@angular/router'; // Add this import
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  constructor(private service:EmployeeService,private router:Router){
  

  }

 employee = new FormGroup({
  email: new FormControl('', Validators.email),
  name: new FormControl('', Validators.required),
 
  password: new FormControl('', Validators.required),
  // Changed this
})

register() {
  console.log('Sending data:', this.employee.value);
  
  this.service.register(this.employee.value).subscribe({
    next: (res) => {
      console.log('✅ SUCCESS Response:', res);
      
      // Fix: Check for res.success instead of just res
      if (res.success) {
        alert('Registration successful!');
        this.router.navigateByUrl('dashboard'); // or wherever you want to redirect
      } else {
        alert('Something went wrong');
      }
    },
    error: (error) => {
      console.log('❌ ERROR:', error);
      alert('Registration failed');
    }
  });
}
}
