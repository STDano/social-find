import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton } from '@ionic/angular';
import { inject } from '@angular/core';
import { BlueskyApi } from '../services/bluesky-api';
import { Gemini } from '../services/gemini';
import { Processing } from '../services/processing';
import { CreateCaseInput } from '../interfaces/interfaces';

@Component({
  selector: 'app-testing',
  templateUrl: './testing.page.html',
  styleUrls: ['./testing.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, CommonModule, FormsModule]
})
export class TestingPage implements OnInit {
  constructor(
    private blueskyApi: BlueskyApi,
  ) {}

  ngOnInit() {}

  private processing = inject(Processing);
  private gemini = inject(Gemini);

  async testProfile() {
    try {
      const profile = await this.blueskyApi.getProfile('sphealposting.bsky.social');
      console.log('Profile response:', profile);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  }

  async testPosts() {
    try {
      const posts = await this.blueskyApi.getPosts('sphealposting.bsky.social');
      console.log('Posts response:', posts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  }

  // async testProcessCase() {
  //   try {
  //     const result = await this.gemini.processCase('What is the date today?');
  //     console.log('Process Date response:', result);
  //   } catch (error) {
  //     console.error('Error processing date:', error);
  //   }
  // }

  async testCreateCase() {
    try {
      const caseId = await this.processing.createCase({
        handle: 'sphealposting.bsky.social',
        name: 'Test Person',
        lastLocated: 'Test location',
        dateLastSeen: new Date().toISOString(),
        status: 'open',
        createdAt: Date.now()
      });

      console.log('Case document created:', caseId);
      console.log('Check Firestore for the processing status.');
    } catch (error) {
      console.error('Error creating case:', error);
    }
  }

  //November 25, 2026 Testing

  async testExtractMentions () {
    try {
      const posts = await this.blueskyApi.getPosts('sphealposting.bsky.social');
      const mentions = await this.blueskyApi.extractMentions(posts);

      console.log('Extracted mentions:', mentions);
      console.log('Total mentions:', mentions.length);
    } catch (error) {
      console.error('Error extracting mentions:', error);
    }
  }

  async testExtractImages() {
    try {
      const posts = await this.blueskyApi.getPosts('sphealposting.bsky.social');
      const images = await this.blueskyApi.extractImages(posts);

      console.log('Extracted images:', images);
      console.log('Total images:', images.length);
    } catch (error) {
      console.error('Error extracting images:', error);
    }
  }

  async testProcessCase() {
    try {
      const testData: CreateCaseInput = {
        handle: 'sphealposting.bsky.social',
        name: 'Test User',
        lastLocated: 'Test Location',
        dateLastSeen: new Date().toISOString(),
        status: 'open',
        createdAt: Date.now()
      };
      console.log('Starting case processing for handle:', testData.handle);

      const caseData = await this.processing.createCase(testData);

      console.log('Retrieved case data:', caseData);
      console.log('Processing data using Gemini...');

      const result = await this.gemini.processCase(caseData);

      console.log('Gemini processing result:', result);
    } catch (error) {
      console.error('Error processing case:', error);
    }
  }
}
