import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-close-session',
    templateUrl: './close-session.component.html',
    styleUrls: ['./close-session.component.scss'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [FormsModule, MatButton]
})
export class CloseSessionComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  onNoClick(): void {
    
  }
}
