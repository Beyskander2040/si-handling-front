import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthHTTPService } from '../../services/auth-http';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
  standalone: false
})
export class ResetPasswordComponent implements OnInit {
  resetForm: FormGroup;
  token: string;
  isSuccess = false;
  errorMessage = '';
isLoading$ = new BehaviorSubject<boolean>(false);

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthHTTPService
  ) {
    this.resetForm = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validator: this.passwordMatchValidator });
  }

  ngOnInit() {
    this.token = this.route.snapshot.queryParamMap.get('token') || '';
    if (!this.token) {
      this.router.navigate(['/forgot-password']);
    }
  }

  passwordMatchValidator(form: FormGroup) {
    return form.get('newPassword')?.value === form.get('confirmPassword')?.value 
      ? null : { mismatch: true };
  }

onSubmit() {
  if (this.resetForm.invalid) return;

  this.isLoading$.next(true);   
  this.authService.resetPassword(
    this.token,
    this.resetForm.value.newPassword
  ).subscribe({
    next: () => {
      this.isSuccess = true;
      this.isLoading$.next(false);  
      setTimeout(() => this.router.navigate(['/auth/login']), 4000);
    },
    error: (err) => {
      this.errorMessage = err.error.message || 'Failed to reset password';
      this.isLoading$.next(false);  
    }
  });
}

  
}