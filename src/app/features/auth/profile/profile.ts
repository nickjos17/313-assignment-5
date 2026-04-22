import { Component, inject, OnInit } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);

  profileForm = this.fb.group({
    name: ['', Validators.required],
    email: [{ value: '', disabled: true }], // Email shouldn't be editable
    budgetGoal: [0, [Validators.required, Validators.min(0)]]
  });

  ngOnInit() {
    const user = this.authService.currentUser();
    if (user) {
      this.profileForm.patchValue({
        name: user.displayName || '',
        email: user.email || '',
        budgetGoal: this.authService.budgetGoal()
      });
    }
  }

  async onSave() {
    if (this.profileForm.valid) {
      const { name, budgetGoal } = this.profileForm.getRawValue();
      await this.authService.updateUserData(name, budgetGoal);
      this.snackBar.open('Profile Updated Successfully!', 'Close', { duration: 3000 });
    }
  }
}