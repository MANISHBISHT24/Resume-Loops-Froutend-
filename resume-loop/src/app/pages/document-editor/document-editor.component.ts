import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subject, debounceTime } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { DocumentSection, ResumeDocument } from '../../models/models';

@Component({
  selector: 'app-document-editor',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './document-editor.component.html',
  styleUrl: './document-editor.component.scss'
})
export class DocumentEditorComponent implements OnInit {
  document: ResumeDocument | null = null;
  loading = true;
  error = false;
  activeTab: 'editor' | 'versions' | 'sharing' | 'exports' = 'editor';
  newSectionName = '';

  private documentId!: string;
  private sectionSave$ = new Subject<DocumentSection>();

  showSettings = false;
  settingsTitle = '';
  settingsTemplateLabel = '';
  savingSettings = false;

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit(): void {
    this.documentId = this.route.snapshot.paramMap.get('id') || '';
    this.fetchDocument();

    // Debounce section edits so we don't fire an API call on every keystroke.
    this.sectionSave$.pipe(debounceTime(600)).subscribe(section => {
      this.api
        .updateSection(this.documentId, section.id, {
          heading: section.heading,
          bullets: section.bullets
        })
        .subscribe({
          error: () => console.error('Failed to save section', section.id)
        });
    });
  }

  fetchDocument(): void {
    this.loading = true;
    this.api.getDocument(this.documentId).subscribe({
      next: doc => {
        this.document = doc;
        this.loading = false;
        this.error = false;
      },
      error: () => {
        this.loading = false;
        this.error = true;
      }
    });
  }

  onSectionChanged(section: DocumentSection): void {
    this.sectionSave$.next(section);
  }

  addBullet(section: DocumentSection) {
    section.bullets.push('');
    this.onSectionChanged(section);
  }

  removeBullet(section: DocumentSection, index: number) {
    section.bullets.splice(index, 1);
    this.onSectionChanged(section);
  }

  deleteSection(sectionId: string) {
    if (!this.document) return;
    this.document.sections = this.document.sections.filter(s => s.id !== sectionId);
    this.api.deleteSection(this.documentId, sectionId).subscribe({
      error: () => alert('Could not delete section. Is the backend running?')
    });
  }

  addSection() {
    const name = this.newSectionName.trim();
    if (!name || !this.document) return;

    this.api.addSection(this.documentId, name).subscribe({
      next: section => {
        this.document!.sections.push(section);
        this.newSectionName = '';
      },
      error: () => alert('Could not add section. Is the backend running?')
    });
  }

  // --- Settings modal (title / template) ---

  openSettings(): void {
    if (!this.document) return;
    this.settingsTitle = this.document.title;
    this.settingsTemplateLabel = this.document.templateLabel;
    this.showSettings = true;
  }

  saveSettings(): void {
    if (!this.document) return;
    const title = this.settingsTitle.trim();
    if (!title) return;

    this.savingSettings = true;
    this.api
      .updateDocument(this.documentId, {
        title,
        templateLabel: this.settingsTemplateLabel
      })
      .subscribe({
        next: doc => {
          this.document = doc;
          this.savingSettings = false;
          this.showSettings = false;
        },
        error: () => {
          this.savingSettings = false;
          alert('Could not save settings. Is the backend running?');
        }
      });
  }

  // --- Print / Export ---
  // Both use the browser's native print dialog against a print-only stylesheet
  // that shows just the resume preview — from there the user can pick
  // "Save as PDF" as the destination to export.

  printView(): void {
    window.print();
  }

  exportDocument(): void {
    window.print();
  }
}
