import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Processing } from '../../services/processing';
import {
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
  IonIcon
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { searchOutline } from 'ionicons/icons';
import { Router } from '@angular/router';
import { IonAlert } from '@ionic/angular';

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
    IonIcon
  ]
})
export class NewCasePage {
  caseForm: FormGroup;
  isSubmitting = false;
  showError = false;
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private processing: Processing,
    private router: Router
  )
  {
    addIcons({ searchOutline });

    this.caseForm = this.formBuilder.group({
      handle: ['', Validators.required],
      name: ['', Validators.required],
      lastLocated: ['', Validators.required],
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

      const caseId = await this.processing.registerCase({
        handle: formData.handle.trim().replace(/^@/, ''),
        name: formData.name.trim(),
        lastLocated: formData.lastLocated.trim(),
        dateLastSeen: formData.dateLastSeen,
        status: 'open',
        createdAt: Date.now()
      });

      console.log('Case registered: ', caseId);

      await this.router.navigate(
        ['/case-processing', caseId],
        { replaceUrl: true}
      );

      this.caseForm.reset();
    } catch (error) {
      console.error('Unable to create case: ', error); 

      this.errorMessage = 'Unable to create the case. Please try again.';

      this.showError = true;
    } finally {
      
      this.isSubmitting  = false;
    }
  }
}
