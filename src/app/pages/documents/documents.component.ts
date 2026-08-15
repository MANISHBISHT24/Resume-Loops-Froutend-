import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { ResumeDocument } from '../../models/models';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './documents.component.html',
  styleUrl: './documents.component.scss'
})
export class DocumentsComponent implements OnInit {
  documents: ResumeDocument[] = [];
  loading = true;
  error = false;

  search = '';
  typeFilter = 'All types';

  private searchChanged = new Subject<void>();

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.fetchDocuments();

    this.searchChanged
      .pipe(debounceTime(250), distinctUntilChanged())
      .subscribe(() => this.fetchDocuments());
  }

  onSearchChange(): void {
    this.searchChanged.next();
  }

  fetchDocuments(): void {
    this.loading = true;
    this.api.getDocuments(this.search, this.typeFilter).subscribe({
      next: docs => {
        this.documents = docs;
        this.loading = false;
        this.error = false;
      },
      error: () => {
        this.loading = false;
        this.error = true;
      }
    });
  }

  createDocument(): void {
    const title = prompt('Document title:');
    if (!title) return;
    this.api.createDocument({ title, type: 'resume', templateLabel: 'Simple' }).subscribe({
      next: doc => this.router.navigate(['/documents', doc.id]),
      error: () => alert('Could not create document. Is the backend running?')
    });
  }
}
