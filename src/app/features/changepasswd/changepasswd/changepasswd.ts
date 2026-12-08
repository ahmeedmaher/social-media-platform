import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../core/auth/services/auth';

@Component({
  selector: 'app-changepasswd',
  imports: [ReactiveFormsModule],
  templateUrl: './changepasswd.html',
  styleUrl: './changepasswd.css',
})
export class Changepasswd {
  private readonly auth = inject(Auth);

  isLoading = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  changePasswordForm = new FormGroup({
    oldPassword: new FormControl('', [Validators.required]),
    newPassword: new FormControl('', [Validators.required, Validators.pattern(this.passwordPattern)]),
    reNewPassword: new FormControl('', [Validators.required]),
  }, { validators: [this.confirmPassword] });

  confirmPassword(group: AbstractControl) {
    const newPassword = group.get('newPassword')?.value;
    const reNewPassword = group.get('reNewPassword')?.value;

    return newPassword === reNewPassword ? null : { mismatch: true };
  }

  submit(): void {
    this.successMessage.set('');
    this.errorMessage.set('');

    if (this.changePasswordForm.invalid) {
      this.changePasswordForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);

    const data = {
      oldPassword: this.changePasswordForm.value.oldPassword,
      newPassword: this.changePasswordForm.value.newPassword,
      reNewPassword: this.changePasswordForm.value.reNewPassword,
    };

    this.auth.changePassword(data).subscribe({
      next: (res) => {
        const refreshedToken = res?.data?.token || res?.token;

        if (refreshedToken) {
          localStorage.setItem('token', refreshedToken);
        }

        const updatedUser = res?.data?.user;
        if (updatedUser) {
          localStorage.setItem('user', JSON.stringify(updatedUser));
        }

        this.successMessage.set(res?.message || 'Password changed successfully.');
        this.changePasswordForm.reset();
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err?.error?.message || 'Unable to change password.');
        this.isLoading.set(false);
      },
    });
  }
}
