import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'
import {
  IonHeader, IonToolbar, IonTitle,
  IonContent, IonButton, IonFooter,
  IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  searchOutline, scanOutline, shieldCheckmarkOutline,
  folderOpenOutline, documentsOutline, personOutline,
  chevronForwardOutline, informationCircleOutline
} from 'ionicons/icons'
import { NavbarComponent } from '../components/navbar/navbar.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader, IonToolbar, IonTitle,
    IonContent, IonButton, IonFooter,
    IonIcon, RouterLink, NavbarComponent],
})
export class HomePage {
  constructor () {
    addIcons({
      searchOutline, scanOutline, shieldCheckmarkOutline,
      folderOpenOutline, documentsOutline, personOutline,
      chevronForwardOutline, informationCircleOutline
    })
  }

  // dummy data
  activeCases = 3;
  totalCases = 5;

  recentCases = [
    {
    id: 'test-001',
    name: 'Sample Case',
    handle: 'sample.example',
    status: 'Analysis completed'
    }
  ]

}
