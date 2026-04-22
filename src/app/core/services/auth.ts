import { Injectable, inject, signal} from '@angular/core';
import { Auth, GoogleAuthProvider, signInWithPopup, signOut, user } from '@angular/fire/auth';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { updateProfile } from '@angular/fire/auth';
import { doc, Firestore, setDoc, docData } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth = inject(Auth);
  private router = inject(Router);

  currentUser = toSignal(user(this.auth));

  async loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(this.auth, provider);
    if (result.user) {
      console.log('Login successful, moving to dashboard...');
      return await this.router.navigateByUrl('/dashboard');
    }
    else{
      return
    }
}

listenToBudget() {
  const user = this.currentUser();
  if (!user) return;
  const userDocRef = doc(this.firestore, `users/${user.uid}`);
    docData(userDocRef).subscribe((data: any) => {
      if (data && data.budgetGoal) {
        this.budgetGoal.set(data.budgetGoal);
      }
    });
}

async logout() {
  await signOut(this.auth);
  this.router.navigate(['/login']);
}
  
  private firestore = inject(Firestore);
  budgetGoal = signal<number>(0);
  async updateUserData(displayName: string, budget: number) {
    const user = this.auth.currentUser; // Get the raw Firebase user
    if (!user) return;
    const userDocRef = doc(this.firestore, `users/${user.uid}`);
    await updateProfile(user, { displayName });

    await setDoc(userDocRef, { 
      displayName: displayName,
      budgetGoal: budget 
    }, { merge: true });
    this.budgetGoal.set(budget); // Update the local signal immediately
  }
}