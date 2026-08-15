import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  Application,
  DocumentSection,
  PipelineStage,
  ResumeDocument,
  SharedLink,
  Template
} from '../models/models';

const API_BASE = environment.apiBaseUrl;

export interface DashboardResponse {
  user: { id: string; name: string; email: string };
  stats: {
    documents: number;
    applications: number;
    savedVersions: number;
    exports: number;
  };
  recentDocuments: ResumeDocument[];
  pipeline: { stage: PipelineStage; count: number }[];
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  // Dashboard
  getDashboard(): Observable<DashboardResponse> {
    return this.http.get<DashboardResponse>(`${API_BASE}/dashboard`);
  }

  // Documents
  getDocuments(search = '', type = 'All types'): Observable<ResumeDocument[]> {
    return this.http.get<ResumeDocument[]>(`${API_BASE}/documents`, {
      params: { search, type }
    });
  }

  getDocument(id: string): Observable<ResumeDocument> {
    return this.http.get<ResumeDocument>(`${API_BASE}/documents/${id}`);
  }

  createDocument(payload: Partial<ResumeDocument>): Observable<ResumeDocument> {
    return this.http.post<ResumeDocument>(`${API_BASE}/documents`, payload);
  }

  updateDocument(id: string, payload: Partial<ResumeDocument>): Observable<ResumeDocument> {
    return this.http.put<ResumeDocument>(`${API_BASE}/documents/${id}`, payload);
  }

  deleteDocument(id: string): Observable<void> {
    return this.http.delete<void>(`${API_BASE}/documents/${id}`);
  }

  addSection(documentId: string, heading: string): Observable<DocumentSection> {
    return this.http.post<DocumentSection>(`${API_BASE}/documents/${documentId}/sections`, {
      heading
    });
  }

  updateSection(
    documentId: string,
    sectionId: string,
    payload: Partial<DocumentSection>
  ): Observable<DocumentSection> {
    return this.http.put<DocumentSection>(
      `${API_BASE}/documents/${documentId}/sections/${sectionId}`,
      payload
    );
  }

  deleteSection(documentId: string, sectionId: string): Observable<void> {
    return this.http.delete<void>(
      `${API_BASE}/documents/${documentId}/sections/${sectionId}`
    );
  }

  // Templates
  getTemplates(): Observable<Template[]> {
    return this.http.get<Template[]>(`${API_BASE}/templates`);
  }

  // Applications
  getApplications(): Observable<Application[]> {
    return this.http.get<Application[]>(`${API_BASE}/applications`);
  }

  getApplicationsBoard(): Observable<{
    stages: PipelineStage[];
    board: Record<PipelineStage, Application[]>;
    counts: Record<PipelineStage, number>;
  }> {
    return this.http.get<any>(`${API_BASE}/applications/board`);
  }

  createApplication(payload: Partial<Application>): Observable<Application> {
    return this.http.post<Application>(`${API_BASE}/applications`, payload);
  }

  updateApplicationStage(id: string, stage: PipelineStage): Observable<Application> {
    return this.http.patch<Application>(`${API_BASE}/applications/${id}/stage`, { stage });
  }

  deleteApplication(id: string): Observable<void> {
    return this.http.delete<void>(`${API_BASE}/applications/${id}`);
  }

  // Shared links
  getSharedLinks(): Observable<SharedLink[]> {
    return this.http.get<SharedLink[]>(`${API_BASE}/shared-links`);
  }

  createSharedLink(documentId: string): Observable<SharedLink> {
    return this.http.post<SharedLink>(`${API_BASE}/shared-links`, { documentId });
  }

  revokeSharedLink(id: string): Observable<void> {
    return this.http.delete<void>(`${API_BASE}/shared-links/${id}`);
  }
}
