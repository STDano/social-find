import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CaseProcessingPage } from './case-processing.page';

describe('CaseProcessingPage', () => {
  let component: CaseProcessingPage;
  let fixture: ComponentFixture<CaseProcessingPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CaseProcessingPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
