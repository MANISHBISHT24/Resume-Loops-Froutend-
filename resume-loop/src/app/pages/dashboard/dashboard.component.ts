import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ApiService, DashboardResponse } from '../../services/api.service';
import { PipelineStage, ResumeDocument } from '../../models/models';
import { TrackApplicationModalComponent } from '../../components/track-application-modal/track-application-modal.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, TrackApplicationModalComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  loading = true;
  error = false;
  showTrackModal = false;
  creatingResume = false;

  documents: ResumeDocument[] = [];

  stats = [
    { label: 'Documents', value: 0, icon: 'file' },
    { label: 'Applications', value: 0, icon: 'briefcase' },
    { label: 'Saved versions', value: 0, icon: 'history' },
    { label: 'Exports', value: 0, icon: 'download' }
  ];

  stageColors: Record<PipelineStage, string> = {
    Saved: 'var(--grey)',
    Applied: 'var(--blue)',
    Interview: 'var(--amber)',
    Offer: 'var(--green)',
    Rejected: 'var(--red)'
  };

  pipeline: { stage: PipelineStage; count: number }[] = [];

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.api.getDashboard().subscribe({
      next: (data: DashboardResponse) => {
        this.documents = data.recentDocuments;
        this.stats = [
          { label: 'Documents', value: data.stats.documents, icon: 'file' },
          { label: 'Applications', value: data.stats.applications, icon: 'briefcase' },
          { label: 'Saved versions', value: data.stats.savedVersions, icon: 'history' },
          { label: 'Exports', value: data.stats.exports, icon: 'download' }
        ];
        this.pipeline = data.pipeline;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  percentFor(stage: PipelineStage): number {
    const max = Math.max(...this.pipeline.map(p => p.count), 1);
    const entry = this.pipeline.find(p => p.stage === stage);
    return entry ? (entry.count / max) * 100 : 0;
  }

  countFor(stage: PipelineStage): number {
    return this.pipeline.find(p => p.stage === stage)?.count ?? 0;
  }

  createResume(): void {
    this.creatingResume = true;
    this.api
      .createDocument({ title: 'Untitled resume', type: 'resume', templateLabel: 'Simple' })
      .subscribe({
        next: doc => {
          this.creatingResume = false;
          this.router.navigate(['/documents', doc.id]);
        },
        error: () => {
          this.creatingResume = false;
          alert('Could not create a new resume. Is the backend running?');
        }
      });
  }

  onApplicationCreated(): void {
    this.showTrackModal = false;
    this.ngOnInit();
  }
}
