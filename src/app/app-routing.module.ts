import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { UpdateEmployeeComponent } from './components/update-employee/update-employee.component';
import { FooterComponent } from './components/footer/footer.component';

const routes: Routes = [
  {
  path:'',component:WelcomeComponent
},
{
  path:'register',component:RegisterComponent
},
{
  path:'login',component:LoginComponent
},
{
  path:'dashboard',component:DashboardComponent
},
{
  path:'update_emp\:id',component:UpdateEmployeeComponent

},
{
  path:'footer',component:FooterComponent
}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
