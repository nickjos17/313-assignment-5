import { Injectable, inject, signal, computed } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc, query, where } from '@angular/fire/firestore';
import { AuthService } from './auth';
import { Transaction, Category } from '../../shared/models/models';
import { Observable, Subscription } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class ExpenseService {
  public firestore = inject(Firestore);
  public auth = inject(AuthService);
  private dataSubscription?: Subscription;

  transactions = signal<Transaction[]>([]);
  totalBalance = computed(() => 
    this.transactions().reduce((acc, t) => t.type === 'income' ? acc + t.amount : acc - t.amount, 0)
  );

  totalExpenses = computed(() => 
    this.transactions()
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0)
  );

  listenToTransactions() {
    const user = this.auth.currentUser();
    if (!user) return;

    const colRef = collection(this.firestore, 'transactions');
    const q = query(colRef, where('userId', '==', user.uid));

    this.dataSubscription = (collectionData(q, { idField: 'id' }) as Observable<Transaction[]>)
      .subscribe(data => {
        this.transactions.set(data);
      });
  }

  async addTransaction(transaction: Omit<Transaction, 'id' | 'userId'>) {
    const user = this.auth.currentUser();
    if (!user) return;

    const colRef = collection(this.firestore, 'transactions');
    return addDoc(colRef, { ...transaction, userId: user.uid });
  }

  async deleteTransaction(id: string) {
    const docRef = doc(this.firestore, `transactions/${id}`);
    return deleteDoc(docRef);
  }

  async updateTransaction(id: string, data: Partial<Transaction>) {
    const docRef = doc(this.firestore, `transactions/${id}`);
    return updateDoc(docRef, data);
  }
  
  // Predefined Categories
  private defaultCategories: Category[] = [
    { name: 'Food', icon: 'restaurant', color: '#ffb3ba', isDefault: true },
    { name: 'Rent', icon: 'home', color: '#ffdfba', isDefault: true },
    { name: 'Travel', icon: 'flight', color: '#ffffba', isDefault: true },
    { name: 'Salary', icon: 'payments', color: '#baffc9', isDefault: true },
    { name: 'Shopping', icon: 'shopping_cart', color: '#bae1ff', isDefault: true }
  ];

  // Signals for Categories
  userCategories = signal<Category[]>([]);
  allCategories = computed(() => [...this.defaultCategories, ...this.userCategories()]);

  // Load User Categories from Firestore
  listenToCategories() {
    const user = this.auth.currentUser();
    if (!user) return;

    const colRef = collection(this.firestore, 'categories');
    const q = query(colRef, where('userId', '==', user.uid));

    (collectionData(q, { idField: 'id' }) as Observable<Category[]>)
      .subscribe(data => this.userCategories.set(data));
  }

  // Add a custom category
  async addCategory(category: Omit<Category, 'id' | 'userId'>) {
    const user = this.auth.currentUser();
    if (!user) return;

    const colRef = collection(this.firestore, 'categories');
    return addDoc(colRef, { ...category, userId: user.uid });
  }

  async deleteCategory(id: string) {
    const docRef = doc(this.firestore, `categories/${id}`);
    return await deleteDoc(docRef);
  }
}