import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthHTTPService } from '../../services/auth-http';
import { filter, take } from 'rxjs';
import { NgZone } from '@angular/core';


@Component({
  selector: 'app-verify-otp',
  templateUrl: './verify-otp.component.html',
  styleUrls: ['./verify-otp.component.scss'],
  standalone: false

})
export class VerifyOtpComponent {
    otpForm: FormGroup;
  errorMessage: string = '';
  email: string;
 constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.otpForm = this.fb.group({
      otp: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(8)]]
    });

    this.email = this.route.snapshot.queryParams['email'];
  }
verifyOtp() {
  const otp = this.otpForm.value.otp;
  console.log('Verifying OTP with:', otp);

 this.authService.verifyOtp(otp).subscribe({
  next: () => {
    console.log('OTP verified successfully');
    this.authService.currentUser$
      .pipe(
        filter(user => !!user),
        take(1)
      )
      .subscribe(() => {
        console.log('User is set, navigating to /dashboard...');
  setTimeout(() => {
  this.router.navigate(['/dashboard']).then(navigated => {
    console.log('Navigation result:', navigated);
  });
}, 10);
      });
  },
  error: (err) => {
    console.error(err);
    this.errorMessage = 'OTP verification failed';
  }
});
}



}
