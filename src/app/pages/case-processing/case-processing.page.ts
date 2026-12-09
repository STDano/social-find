import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-case-processing',
  templateUrl: './case-processing.page.html',
  styleUrls: ['./case-processing.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class CaseProcessingPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
