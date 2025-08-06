import { Component, OnInit } from '@angular/core';
import { EmployeeService } from 'src/app/services/employee.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
employees:any;
  constructor(private service:EmployeeService){

  }

delemployee(id:any
){
  this.service.delemployee(id).subscribe(res=>{
    if(res){
      alert('employee deleted successfully');
    }
    else{
      alert('something wend wrong')
    }
  })

}

ngOnInit(): void {
  // your initializati
  this.service.getallemployee().subscribe(res=>{
    this.employees=res
    console.log(res)

  })// on code here
}

  
  getallemployee(){
    alert('ok')
  }

}
