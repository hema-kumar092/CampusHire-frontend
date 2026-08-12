import { Routes } from '@angular/router';

import { Homepage } from './homepage/homepage';
import { StudentLogin } from './student-login/student-login';
import { RecruiterLogin } from './recruiter-login/recruiter-login';
import { AdminLogin } from './admin-login/admin-login';
import { LoginPage } from './login-page/login-page';

export const routes: Routes = [
  {
    path: '',
    component: Homepage
  },
  {
    path: 'student-login',
    component: StudentLogin
  },
  {
    path: 'recruiter-login',
    component: RecruiterLogin
  },
  {
    path: 'admin-login',
    component: AdminLogin
  },
  {
    path: 'login-page',
    component: LoginPage
  }
];