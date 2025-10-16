import { Component } from '@angular/core';
import { SharedService } from '../../service/shared';

@Component({
  selector: 'app-patent',
  standalone: false,
  templateUrl: './patent.html',
  styleUrl: './patent.css'
})
export class Patent {

  title = " ";//Task-1

  lastMessage = "";//Task-2
  onChildMessage(msg: string) {
    if (!msg) return;
    this.lastMessage = msg;
  }

  localInput = 'Mahmoud'; // local field to edit
  constructor(private shared: SharedService) {}
  updateShared() {
    this.shared.setUsername(this.localInput);
  }
  
  }
