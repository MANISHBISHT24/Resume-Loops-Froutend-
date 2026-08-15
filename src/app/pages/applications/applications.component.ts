import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  CdkDragDrop,
  DragDropModule,
  moveItemInArray,
  transferArrayItem
} from '@angular/cdk/drag-drop';
import { ApiService } from '../../services/api.service';
import { Application, PipelineStage } from '../../models/models';
import { TrackApplicationModalComponent } from '../../components/track-application-modal/track-application-modal.component';

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [CommonModule, DragDropModule, TrackApplicationModalComponent],
  templateUrl: './applications.component.html',
  styleUrl: './applications.component.scss'
})
export class ApplicationsComponent implements OnInit {
  view: 'board' | 'list' = 'board';
  loading = true;
  error = false;
  showTrackModal = false;

  stages: PipelineStage[] = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected'];

  stageColors: Record<PipelineStage, string> = {
    Saved: 'var(--grey)',
    Applied: 'var(--blue)',
    Interview: 'var(--amber)',
    Offer: 'var(--green)',
    Rejected: 'var(--red)'
  };

  columns: Record<PipelineStage, Application[]> = {
    Saved: [],
    Applied: [],
    Interview: [],
    Offer: [],
    Rejected: []
  };

  allApplications: Application[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.fetchBoard();
  }

  fetchBoard(): void {
    this.loading = true;
    this.api.getApplicationsBoard().subscribe({
      next: data => {
        this.stages = data.stages;
        this.columns = data.board;
        this.allApplications = this.stages.flatMap(s => data.board[s]);
        this.loading = false;
        this.error = false;
      },
      error: () => {
        this.loading = false;
        this.error = true;
      }
    });
  }

  drop(event: CdkDragDrop<Application[]>, stage: PipelineStage) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
      return;
    }

    const app = event.previousContainer.data[event.previousIndex];

    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );
    app.stage = stage;

    // Persist the move to the backend; roll back on failure.
    this.api.updateApplicationStage(app.id, stage).subscribe({
      error: () => {
        alert('Could not save that move — reverting. Is the backend running?');
        this.fetchBoard();
      }
    });
  }

  connectedLists(): string[] {
    return this.stages.map(s => 'list-' + s);
  }

  onApplicationCreated(): void {
    this.showTrackModal = false;
    this.fetchBoard();
  }
}
