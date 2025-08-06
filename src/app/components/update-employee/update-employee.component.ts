import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-update-employee',
  templateUrl: './update-employee.component.html',
  styleUrls: ['./update-employee.component.css']
})
export class UpdateEmployeeComponent implements OnInit {

  employee = new FormGroup({
    id: new FormControl(''),
    email: new FormControl('', [Validators.required, Validators.email]),
    name: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
  });

  constructor(
    private service: EmployeeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.service.getEmployeeById(id).subscribe(data => {
        this.employee.patchValue(data); // pre-fill form with existing data
      });
    }
  }

 update() {
  // Step 1: Check if form is valid
  if (this.employee.valid) {
    // Step 2: Send PUT request to update employee
    this.service.updateEmployee(this.employee.value).subscribe({
      next: () => {
        alert('Employee updated successfully!');
        this.router.navigate(['/dashboard']); // Navigate back to dashboard or list
      },
      error: (err) => {
        console.error('Update failed', err);
        alert('Failed to update employee. Please try again.');
      }
    });
  } else {
    alert('Please fill all required fields correctly.');
  }
}

}
