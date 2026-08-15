import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Application, PipelineStage, ResumeDocument } from '../../models/models';

@Component({
  selector: 'app-track-application-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './track-application-modal.component.html',
  styleUrl: './track-application-modal.component.scss'
})
export class TrackApplicationModalComponent implements OnInit {
  @Output() close = new EventEmitter<void>();
  @Output() created = new EventEmitter<Application>();

  stages: PipelineStage[] = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected'];
  documents: ResumeDocument[] = [];

  company = '';
  role = '';
  stage: PipelineStage = 'Saved';
  linkedDocumentId = '';

  submitting = false;
  errorMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getDocuments().subscribe({
      next: docs => (this.documents = docs),
      error: () => undefined
    });
  }

  submit(): void {
    if (!this.company.trim() || !this.role.trim()) {
      this.errorMessage = 'Company and role are required.';
      return;
    }

    this.submitting = true;
    this.errorMessage = '';

    this.api
      .createApplication({
        company: this.company.trim(),
        role: this.role.trim(),
        stage: this.stage,
        linkedDocumentId: this.linkedDocumentId || undefined
      })
      .subscribe({
        next: app => {
          this.submitting = false;
          this.created.emit(app);
        },
        error: () => {
          this.submitting = false;
          this.errorMessage = 'Could not save the application. Is the backend running?';
        }
      });
  }

  dismiss(): void {
    this.close.emit();
  }
}
