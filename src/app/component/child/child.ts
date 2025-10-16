import { Component, Input, EventEmitter, Output } from '@angular/core';
import { SharedService } from '../../service/shared';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-child',
  standalone: false,
  templateUrl: './child.html',
  styleUrl: './child.css'
})
export class Child {
  

  @Input() title: string = "";

  message = '';
  @Output() messageSubmit = new EventEmitter<string>();
  send() {
    this.messageSubmit.emit(this.message.trim());
    this.message = '';
  }
username$!: Observable<string>;

  constructor(public shared: SharedService) {}

  ngOnInit(): void {
    this.username$ = this.shared.username$; 
  }

}
