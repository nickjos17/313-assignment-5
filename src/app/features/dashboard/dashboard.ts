import { Component, inject, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth';
import { MatCardModule } from '@angular/material/card';
import { ExpenseService } from '../../core/services/expense';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TransactionFormComponent } from '../transactions/transaction-form/transaction-form';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ChartConfiguration, ChartData } from 'chart.js';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatDialogModule, BaseChartDirective, MatProgressBarModule],
  providers: [provideCharts(withDefaultRegisterables())], 
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})

export class DashboardComponent implements OnInit{
  authService = inject(AuthService);
  expenseService = inject(ExpenseService);
  private dialog = inject(MatDialog);

  ngOnInit() {
  this.authService.listenToBudget(); // Add this line
  this.expenseService.listenToTransactions();
  this.expenseService.listenToCategories();
  }

  openAddTransaction() {
  this.dialog.open(TransactionFormComponent);
  }

  public barChartData = computed<ChartData<'bar'>>(() => {
    const data = this.expenseService.transactions();
    const income = data.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const expenses = data.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

    return {
      labels: ['Cash Flow'],
      datasets: [
        { data: [income], label: 'Income', backgroundColor: '#4caf50' },
        { data: [expenses], label: 'Expenses', backgroundColor: '#f44336' }
      ]
    };
  });

  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    scales: { y: { beginAtZero: true } }
  };

  public pieChartData = computed<ChartData<'pie'>>(() => {
  const data = this.expenseService.transactions();
  const expenses = data.filter(t => t.type === 'expense');
  const categoryMap: Record<string, number> = {};
  expenses.forEach(t => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });

  return {
      labels: Object.keys(categoryMap),
      datasets: [{
        data: Object.values(categoryMap),
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40']
      }]
    };
  });

  public pieChartOptions: ChartConfiguration<'pie'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      }
    }
  };

  budgetUsedPercent = computed(() => {
    const goal = this.authService.budgetGoal();
    const spent = this.expenseService.totalExpenses();
    
    if (goal <= 0) return 0;
    const percent = (spent / goal) * 100;
    return percent > 100 ? 100 : percent;
  });

  isOverBudget = computed(() => 
    this.expenseService.totalExpenses() > this.authService.budgetGoal()
  );

  
}
