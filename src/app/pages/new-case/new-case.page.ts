import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Processing } from '../../services/processing';
import { BlueskyApi } from '../../services/bluesky-api';
import {
  IonContent, IonHeader, IonToolbar,
  IonInput, IonButton, IonCardContent,
  IonTitle, IonBackButton, IonButtons,
  IonCard, IonIcon, IonDatetime,
  IonPopover, IonAlert
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { searchOutline, calendarOutline } from 'ionicons/icons';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-case',
  templateUrl: './new-case.page.html',
  styleUrls: ['./new-case.page.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonInput,
    IonButton,
    IonCardContent,
    IonTitle,
    IonBackButton,
    IonButtons,
    IonCard,
    IonIcon,
    IonAlert,
    IonDatetime,
    IonPopover
  ]
})
export class NewCasePage {
  caseForm: FormGroup;
  isSubmitting = false;
  showError = false;
  errorMessage = '';
  maxDate = new Date(
    Date.now() - new Date().getTimezoneOffset() * 60000
  ).toISOString().split('T')[0];

  constructor(
    private formBuilder: FormBuilder,
    private processing: Processing,
    private router: Router,
    private blueskyApi: BlueskyApi,
    private cdr: ChangeDetectorRef
  )
  {
    addIcons({ searchOutline, calendarOutline });

    this.caseForm = this.formBuilder.group({
      handle: ['', [
        Validators.required,
        Validators.pattern(
          /^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+$/
        )
      ]],
      name: ['', [
        Validators.required,
        Validators.pattern(/\S/)
      ]],

      lastLocated: ['', [
        Validators.required,
        Validators.pattern(/\S/)
      ]],
      dateLastSeen: ['', Validators.required]
    });
  }

  async onSubmit(): Promise<void> {
    if (this.caseForm.invalid || this.isSubmitting) {
      this.caseForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    try {
      const formData = this.caseForm.getRawValue();

      const handle = formData.handle
        .trim()
        .replace(/@/g, '')
        .toLowerCase();

      let isValidHandle: boolean;

      try {
        isValidHandle = await this.blueskyApi.validateHandle(handle);
      } catch (error) {
        console.error('Handle verification failed: ', error);

        this.errorMessage =
        'Unable to verify the Bluesky account. ' +
        'Please check your connection and try again.';

        this.showError = true;
        return;
      }

      if (!isValidHandle) {
        this.errorMessage =
        'The Bluesky account could not be found. ' +
        'Please check the handle and try again.';

        this.showError = true;
        return;
      }

      const caseId = await this.processing.registerCase({
        handle: handle,
        name: formData.name.trim(),
        lastLocated: formData.lastLocated.trim(),
        dateLastSeen: formData.dateLastSeen,
        status: 'open',
        createdAt: Date.now()
      });

      console.log('Case registered: ', caseId);

      await this.router.navigate(
        ['/case-processing'],
        { state: { caseId }, replaceUrl: true}
      );

      this.caseForm.reset();
    } catch (error) {
      console.error('Unable to create case: ', error); 

      this.errorMessage = 'Unable to create the case. Please try again.';

      this.showError = true;
    } finally {
      
      this.isSubmitting  = false;
      this.cdr.markForCheck();
    }
  }

  preventAtSymbol(event: KeyboardEvent): void {
    if (event.key === '@') {
      event.preventDefault();
    }
  }

  sanitizeHandle(event: CustomEvent): void {
    const value = String(event.detail.value ?? '');

    const sanitized = value.replace(/@/g, '');

    if (value !== sanitized) {
      this.caseForm.get('handle')?.setValue(sanitized);
    }
  }

  onDateSelected(event: CustomEvent): void {
    const value = event.detail.value;

    if (typeof value === 'string') {
      this.caseForm.get('dateLastSeen')
      ?.setValue(value.split('T')[0]);
    }
  }
}
