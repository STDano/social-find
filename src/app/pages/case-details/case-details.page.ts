import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-case-details',
  templateUrl: './case-details.page.html',
  styleUrls: ['./case-details.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class CaseDetailsPage implements OnInit {

  constructor() { }

  private router = inject(Router);

  caseId = '';

  ionViewWillEnter(): void {
    this.caseId = history.state?.caseId ?? '';

    if(!this.caseId) {
      this.router.navigate(['/cases'], {
        replaceUrl: true
      });
    }
  }

  ngOnInit() {
  }

}
