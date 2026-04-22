export interface Transaction {
  id?: string;        // Optional because Firestore generates this
  userId: string;     // To link the transaction to the specific user
  amount: number;
  category: string;   // Food, Rent, Travel, etc.
  date: any;          // We'll use Firestore's Timestamp or a Date object
  notes: string;
  type: 'income' | 'expense'; // Strict typing ensures only these two values
}

export interface Category {
  id?: string;
  userId?: string; // Optional: null for predefined, UID for user-created
  name: string;
  icon: string;    // Material icon name
  color: string;   // Hex code for charts
  isDefault?: boolean; // <--- Add this line here
}