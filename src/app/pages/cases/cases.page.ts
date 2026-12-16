import { Component, OnInit, inject, ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { 
  IonContent, IonHeader, IonTitle,
  IonToolbar,IonIcon, IonButton,
  IonSearchbar, IonSegment, IonSegmentButton,
  IonLabel, IonSpinner, IonRefresher,
  IonRefresherContent
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  folderOpenOutline, documentsOutline, personOutline,
  chevronForwardOutline, addOutline, alertCircleOutline,
  checkmarkCircleOutline, timeOutline, refreshOutline
} from 'ionicons/icons';

import{ Firebase } from '../../services/firebase';
import { MissingPersonCase } from '../../interfaces/interfaces';

@Component({
  selector: 'app-cases',
  templateUrl: './cases.page.html',
  styleUrls: ['./cases.page.scss'],
  imports: [CommonModule,
    RouterLink,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonIcon,
    IonButton,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonSpinner,
    IonRefresher,
    IonRefresherContent,
    FormsModule
  ]
})
export class CasesPage implements OnInit {

  private firebase = inject(Firebase);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  cases: MissingPersonCase[] = [];

  isLoading = true;
  errorMessage = '';

  searchQuery = '';
  selectedFilter: 'all' | 'open' | 'closed' = 'all';

  constructor() {
    addIcons({
      folderOpenOutline,
      documentsOutline,
      personOutline,
      chevronForwardOutline,
      addOutline,
      alertCircleOutline,
      checkmarkCircleOutline,
      timeOutline,
      refreshOutline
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
        'Unable to retrieve your saved cases.';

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

  get filteredCases(): MissingPersonCase[] {

    const query = this.searchQuery.trim().toLowerCase();

    return this.cases.filter(item => {

      const matchesFilter =
        this.selectedFilter === 'all' ||
        item.status === this.selectedFilter;

      const matchesSearch =
        (item.name ?? '').toLowerCase().includes(query) ||
        (item.handle ?? '').toLowerCase().includes(query);

      return matchesFilter && matchesSearch;

    });
  }

  onSearch(event: CustomEvent): void {

    this.searchQuery = event.detail.value ?? '';

  }

  onFilterChange(event: CustomEvent): void {

    const value = event.detail.value;

    if (
      value === 'all' ||
      value === 'open' ||
      value === 'closed'
    ) {
      this.selectedFilter = value;
    }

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

  async handleRefresh(event: CustomEvent): Promise<void> {

    try {

      await this.loadCases();

    } finally {

      await (
        event.target as HTMLIonRefresherElement
      ).complete();

    }
  }

  ngOnInit() {
  }

}
