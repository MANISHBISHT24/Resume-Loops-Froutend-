import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Template } from '../../models/models';

@Component({
  selector: 'app-templates',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './templates.component.html',
  styleUrl: './templates.component.scss'
})
export class TemplatesComponent implements OnInit {
  templates: Template[] = [];
  loading = true;
  error = false;
  creatingId: string | null = null;

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.api.getTemplates().subscribe({
      next: templates => {
        this.templates = templates;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  useTemplate(tpl: Template): void {
    this.creatingId = tpl.id;
    this.api
      .createDocument({
        title: 'Untitled document',
        type: 'resume',
        templateLabel: tpl.name,
        tags: ['resume', tpl.name]
      })
      .subscribe({
        next: doc => {
          this.creatingId = null;
          this.router.navigate(['/documents', doc.id]);
        },
        error: () => {
          this.creatingId = null;
          alert('Could not create a document from this template. Is the backend running?');
        }
      });
  }
}
