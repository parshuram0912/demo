import { Injectable } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Observable } from 'rxjs';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor(private http:HttpClient) { }
  //http://localhost:8080/login.....
  login(userlogin:any):Observable <any> {
    return this.http.post('http://localhost:8080/login',userlogin)

  }
  register(employee:any):Observable<any>{
    return this.http.post('http://localhost:8080/register',employee)


  }
  getallemployee():Observable<any>{
   return this.http.get('http://localhost:8080/getAll')
  }
  delemployee(id:any):Observable <any> {
   return this.http.delete(`http://localhost:8080/delete?id=${id}`)
  }


  getEmployeeById(id: any): Observable<any> {
  return this.http.get(`http://localhost:8080/getById?id=${id}`);
}

updateEmployee(employee: any): Observable<any> {
  return this.http.put('http://localhost:8080/update', employee);
}

}
