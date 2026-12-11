import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonIcon } from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  homeOutline,
  searchOutline,
  folderOpenOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  imports: [
    RouterLink,
    RouterLinkActive,
    IonIcon
  ],
})
export class NavbarComponent  implements OnInit {

  constructor() {
    addIcons({
      homeOutline,
      searchOutline,
      folderOpenOutline,
    })
  }

  ngOnInit() {}

}
