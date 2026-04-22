import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ExpenseService } from '../../../core/services/expense';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Create New Category</h2>
    <mat-dialog-content>
      <form [formGroup]="catForm" style="display: flex; flex-direction: column; gap: 15px; padding-top: 10px;">
        <mat-form-field appearance="outline">
          <mat-label>Category Name</mat-label>
          <input matInput formControlName="name" placeholder="e.g., Hobbies">
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Pick a Color (Hex)</mat-label>
          <input matInput type="color" formControlName="color" style="height: 40px;">
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" (click)="onSubmit()" [disabled]="!catForm.valid">Create</button>
    </mat-dialog-actions>
  `
})
export class CategoryFormComponent {
  private fb = inject(NonNullableFormBuilder);
  private expenseService = inject(ExpenseService);
  private dialogRef = inject(MatDialogRef<CategoryFormComponent>);

  catForm = this.fb.group({
    name: ['', Validators.required],
    color: ['#3f51b5', Validators.required],
    icon: ['label'] // Default icon
  });

  async onSubmit() {
    if (this.catForm.valid) {
      await this.expenseService.addCategory(this.catForm.getRawValue());
      this.dialogRef.close();
    }
  }
}