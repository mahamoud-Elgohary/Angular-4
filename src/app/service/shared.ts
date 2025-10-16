import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SharedService {
  // Shared piece of state
  private usernameSubject = new BehaviorSubject<string>('Mahmoud');
  username$: Observable<string> = this.usernameSubject.asObservable();

  setUsername(name: string) {
    this.usernameSubject.next(name);
  }

  
}
