import { Component, inject, OnInit } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ExpenseService } from '../../../core/services/expense';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-transaction-form',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [
    ReactiveFormsModule, MatDialogModule, MatFormFieldModule, 
    MatInputModule, MatSelectModule, MatDatepickerModule, MatButtonModule, MatIcon
  ],
  templateUrl: './transaction-form.html',
  styleUrl: './transaction-form.css'
})

export class TransactionFormComponent implements OnInit {
  public data = inject(MAT_DIALOG_DATA, { optional: true });
  private fb = inject(NonNullableFormBuilder);
  private dialogRef = inject(MatDialogRef<TransactionFormComponent>);
  public expenseService = inject(ExpenseService);

  // Define the form structure
  transactionForm = this.fb.group({
    amount: [0, [Validators.required, Validators.min(0.01)]],
    category: ['', Validators.required],
    date: [new Date(), Validators.required],
    type: ['expense' as 'income' | 'expense', Validators.required],
    notes: ['']
  });

    ngOnInit() {
      console.log('Dialog Data:', this.data);
    if (this.data && typeof this.data === 'object') {
       this.transactionForm.patchValue({
        amount: this.data.amount,
        category: this.data.category,
        date: this.data.date?.toDate ? this.data.date.toDate() : (this.data.date || new Date()),
        type: this.data.type,
        notes: this.data.notes
      });
  }
}
onDeleteCategory(id: string) {
  if (confirm('Delete this custom category?')) {
    this.expenseService.deleteCategory(id);
  }
}

  async onSubmit() {
  if (this.transactionForm.valid) {
    const formValue = this.transactionForm.getRawValue();
    
    if (this.data?.id) {
      // Logic for EDIT
      await this.expenseService.updateTransaction(this.data.id, formValue);
    } else {
      // Logic for ADD
      await this.expenseService.addTransaction(formValue);
    }
    this.dialogRef.close();
  }
}
}

