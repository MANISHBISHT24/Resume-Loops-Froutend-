import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { SharedLink } from '../../models/models';

@Component({
  selector: 'app-shared-links',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './shared-links.component.html',
  styleUrl: './shared-links.component.scss'
})
export class SharedLinksComponent implements OnInit {
  links: SharedLink[] = [];
  loading = true;
  error = false;
  copiedId: string | null = null;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getSharedLinks().subscribe({
      next: links => {
        this.links = links;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  copy(link: SharedLink) {
    navigator.clipboard?.writeText(link.url).catch(() => undefined);
    this.copiedId = link.id;
    setTimeout(() => {
      if (this.copiedId === link.id) this.copiedId = null;
    }, 1500);
  }

  revoke(link: SharedLink) {
    const previous = this.links;
    this.links = this.links.filter(l => l.id !== link.id);
    this.api.revokeSharedLink(link.id).subscribe({
      error: () => {
        alert('Could not revoke that link. Is the backend running?');
        this.links = previous;
      }
    });
  }
}
