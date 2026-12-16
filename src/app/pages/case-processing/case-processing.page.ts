import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink} from '@angular/router';
import { 
  IonContent, IonHeader, IonToolbar,
  IonIcon, IonButton, IonProgressBar
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { 
  searchOutline, alertCircleOutline, refreshOutline,
  shieldCheckmarkOutline
} from 'ionicons/icons';

import { Processing } from '../../services/processing';
import { Firebase } from '../../services/firebase';

import { MissingPersonCase } from '../../interfaces/interfaces';

@Component({
  selector: 'app-case-processing',
  templateUrl: './case-processing.page.html',
  styleUrls: ['./case-processing.page.scss'],
  imports: [
    IonContent, IonHeader, IonToolbar,
    CommonModule, FormsModule, IonIcon,
    IonButton, IonProgressBar, RouterLink]
})
export class CaseProcessingPage implements OnInit {

  private router = inject(Router);
  private processing = inject(Processing);
  private firebase = inject(Firebase);
  private cdr = inject(ChangeDetectorRef);

  caseId = '';
  caseData: MissingPersonCase | null = null; 

  isProcessing = false;
  hasError = false;

  errorMessage = '';
  statusMessage = 'Preparing case...';

  constructor() {
    addIcons({
      searchOutline,
      alertCircleOutline,
      refreshOutline,
      shieldCheckmarkOutline
    });
  }

  ionViewDidEnter(): void {
    this.caseId = history.state?.caseId ?? '';

    if (!this.caseId) {
      this.router.navigate(['/cases'], {
        replaceUrl: true
      });
      return;
    }

    this.startProcessing();
  }

  async startProcessing(): Promise<void> {
    if (this.isProcessing) {
      return;
    }

    this.isProcessing = true;
    this.hasError = false;
    this.errorMessage = '';
    this.statusMessage = 'Retrieving case information...';

    try {
      if (!this.caseId) {
        throw new Error('Invalid case ID.');
      }

      this.caseData = await this.firebase.getCaseById(
        this.caseId
      );

      if (this.caseData.processingStatus === 'completed') {
        await this.router.navigate(
          ['/case-details'],
          {state: { caseId: this.caseId }, replaceUrl: true}
        );

        return;
      }

      if (this.caseData.processingStatus === 'processing') {
        throw new Error(
          'This case is already marked as processing.'
        );
      }

      this.statusMessage = 'Analyzing public activity...';

      await this.processing.processCase(
        this.caseId,
        this.caseData.handle
      );

      this.statusMessage = 'Processing complete!';

      await this.router.navigate(
        ['/case-details'],
        {state: { caseId: this.caseId }, replaceUrl: true}
      );
    } catch (error) {

      console.error('Case processing failed: ', error);

      this.hasError = true;

      this.errorMessage = error instanceof Error ?
       error.message: 'An unexpected error has occured.';
    } finally {
      this.isProcessing = false;
      this.cdr.markForCheck();
    }
  }

  ngOnInit() {
  }

}
