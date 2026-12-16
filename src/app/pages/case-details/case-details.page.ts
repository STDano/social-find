import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon, IonSpinner } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline, personOutline, informationCircleOutline,
  calendarOutline, locationOutline, documentTextOutline,
  alertCircleOutline
} from 'ionicons/icons';

import { Firebase } from '../../services/firebase';
import {
  MissingPersonCase, InteractionSummary, ObservedInteraction
} from '../../interfaces/interfaces';

@Component({
  selector: 'app-case-details',
  templateUrl: './case-details.page.html',
  styleUrls: ['./case-details.page.scss'],
  imports: [
    IonContent, IonHeader, IonTitle,
    IonToolbar, CommonModule, FormsModule,
    RouterLink, IonButtons, IonButton,
    IonIcon, IonSpinner
  ]
})
export class CaseDetailsPage implements OnInit {

  private router = inject(Router);
  private firebase = inject (Firebase);
  private cdr = inject (ChangeDetectorRef);

  caseId = '';
  caseData: MissingPersonCase | null = null;

  isLoading = true;
  errorMessage = '';

  constructor() {
    addIcons({
      arrowBackOutline, personOutline, informationCircleOutline,
      calendarOutline, locationOutline, documentTextOutline,
      alertCircleOutline
    });
  }

  async ionViewWillEnter(): Promise<void> {
    this.caseId = history.state?.caseId ?? '';

    if(!this.caseId) {
      this.router.navigate(['/cases'], {
        replaceUrl: true
      });

      return;
    }

    await this.loadCase();
  }

  async loadCase(): Promise<void> {
    this.isLoading = true;
    this.errorMessage = '';
    this.caseData = null;

    try {
      this.caseData = await this.firebase.getCaseById(
        this.caseId
      );
    
    } catch (error){
      console.error('Unable to load case: ', error);

      this.errorMessage =
      'Unable to retrieve the case information.';

    } finally {
      this.isLoading = false;
      this.cdr.markForCheck();
    }
  }
  
  get rankedContacts(): InteractionSummary[] {
    const contacts =
    this.caseData?.aiResult?.interactionSummaries ?? [];

    return [...contacts].sort(
      (a, b) => b.interactionCount - a.interactionCount
    );
  }

  get topContacts(): InteractionSummary[] {
    return this.rankedContacts.slice(0, 3);
  }

  get maxInteractionCount(): number {
    return Math.max(
      1, ...this.rankedContacts.map(
        contact => contact.interactionCount
      )
    );
  }

  getBarWidth(count: number): number {
    return Math.max(
      0, Math.min(
        100, (count / this.maxInteractionCount * 100)
      )
    )
  }

  get observedInteractions(): ObservedInteraction[] {
    const interactions = this.caseData?.aiResult?.observedInteractions ?? [];

    return [...interactions].sort((a, b) => {
      const dateA = Date.parse(a.createdAt ?? '') || 0;
      const dateB = Date.parse(b.createdAt ?? '') || 0;

      return dateB - dateA;
    });
  }

  async goBack(): Promise<void> {
    await this.router.navigate(['/cases'], {
      replaceUrl: true
    });
  }
  
  ngOnInit(): void {
    
  }
}
