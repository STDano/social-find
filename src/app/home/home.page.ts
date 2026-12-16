import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router'
import { IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonIcon,
  IonSpinner,
  IonButton } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  searchOutline, scanOutline, shieldCheckmarkOutline,
  folderOpenOutline, documentsOutline, personOutline,
  chevronForwardOutline, informationCircleOutline,
  alertCircleOutline
} from 'ionicons/icons'

import { Firebase } from '../services/firebase';
import { MissingPersonCase } from '../interfaces/interfaces';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonIcon,
    IonSpinner,
    IonButton,
    RouterLink
  ],
})
export class HomePage {
  
  private firebase = inject(Firebase);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  cases: MissingPersonCase[] = [];

  isLoading = true;
  errorMessage = '';

  constructor() {

    addIcons({
      searchOutline,
      folderOpenOutline,
      documentsOutline,
      personOutline,
      chevronForwardOutline,
      alertCircleOutline
    });

  }

  async ionViewWillEnter(): Promise<void> {

    await this.loadCases();

  }

  async loadCases(): Promise<void> {

    this.isLoading = true;
    this.errorMessage = '';

    try {

      const cases = await this.firebase.getCases();

      this.cases = [...cases].sort(
        (a, b) =>
          (b.createdAt ?? 0) - (a.createdAt ?? 0)
      );

    } catch (error) {

      console.error('Unable to retrieve cases:', error);

      this.errorMessage =
        'Unable to load case information.';

    } finally {

      this.isLoading = false;
      this.cdr.markForCheck();

    }
  }

  get activeCases(): number {

    return this.cases.filter(
      item => item.status === 'open'
    ).length;

  }

  get totalCases(): number {

    return this.cases.length;

  }

  get recentCases(): MissingPersonCase[] {

    return this.cases.slice(0, 3);

  }

  getProcessingLabel(item: MissingPersonCase): string {

    switch (item.processingStatus) {

      case 'completed':
        return 'Analysis completed';

      case 'failed':
        return 'Processing failed';

      case 'processing':
        return 'Processing';

      default:
        return 'Pending analysis';

    }
  }

  async openCase(item: MissingPersonCase): Promise<void> {

    const route =
      item.processingStatus === 'completed' ||
      item.processingStatus === 'processing' ||
      item.status === 'closed'
        ? '/case-details'
        : '/case-processing';

    await this.router.navigate(
      [route],
      {
        state: { caseId: item.id }
      }
    );

  }

  removeFocus(event: MouseEvent): void {

    (event.currentTarget as HTMLElement).blur();

  }
}
