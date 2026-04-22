import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseService } from '../../../core/services/expense';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TransactionFormComponent } from '../transaction-form/transaction-form';
import { Transaction, Category } from '../../../shared/models/models';
import { CategoryFormComponent } from '../../../shared/components/category-form/category-form';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [
    CommonModule, MatTableModule, MatIconModule, MatButtonModule, 
    MatCardModule, MatChipsModule, MatFormFieldModule, MatInputModule, FormsModule, MatDialogModule
  ],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css'
})
export class TransactionListComponent {
  public expenseService = inject(ExpenseService);
  private dialog = inject(MatDialog);
  
  // Define which columns to show and in what order
  displayedColumns: string[] = ['type', 'date', 'category', 'amount', 'actions'];

  // Search filter signal
  searchQuery = signal('');

  // Computed signal to handle real-time filtering (Assignment Requirement #6)
  filteredTransactions = computed(() => {
    const query = this.searchQuery().toLowerCase();
    const data = this.expenseService.transactions();
    
    if (!query) return data;

    return data.filter(t => 
      t.category.toLowerCase().includes(query) || 
      t.notes.toLowerCase().includes(query) ||
      t.amount.toString().includes(query)
    );
  });

  onDelete(id: string) {
    if (confirm('Are you sure you want to delete this transaction?')) {
      this.expenseService.deleteTransaction(id);
    }
  }
   openAddTransaction() {
    this.dialog.open(TransactionFormComponent, {
      width: '400px'
    });
  }
  onEdit(transaction: Transaction) {
  this.dialog.open(TransactionFormComponent, {
    width: '400px',
    data: transaction// Pass the transaction object here
  });
}
getCategoryData(categoryName: string): Category | undefined {
  // Use 'c => c.name' instead of 'c : c.name'
  return this.expenseService.allCategories().find(c => c.name === categoryName);
}
openCategoryDialog() {
  this.dialog.open(CategoryFormComponent, { width: '350px' });
}
}