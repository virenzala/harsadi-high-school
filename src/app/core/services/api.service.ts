import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student, Teacher, AdmissionRequest, StudentResult, Notice, SchoolEvent } from '../models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);

  // Stats
  getStats(): Observable<any> {
    return this.http.get<any>('/api/stats');
  }

  // CMS
  getCMS(): Observable<any> {
    return this.http.get<any>('/api/cms');
  }

  updateCMS(content: any): Observable<any> {
    return this.http.put<any>('/api/cms', content);
  }

  // Students CRUD
  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>('/api/students');
  }

  getStudent(id: string): Observable<Student> {
    return this.http.get<Student>(`/api/students/${id}`);
  }

  createStudent(student: Partial<Student>): Observable<Student> {
    return this.http.post<Student>('/api/students', student);
  }

  updateStudent(id: string, student: Partial<Student>): Observable<Student> {
    return this.http.put<Student>(`/api/students/${id}`, student);
  }

  deleteStudent(id: string): Observable<any> {
    return this.http.delete<any>(`/api/students/${id}`);
  }

  // Teachers CRUD
  getTeachers(): Observable<Teacher[]> {
    return this.http.get<Teacher[]>('/api/teachers');
  }

  getTeacher(id: string): Observable<Teacher> {
    return this.http.get<Teacher>(`/api/teachers/${id}`);
  }

  createTeacher(teacher: Partial<Teacher>): Observable<Teacher> {
    return this.http.post<Teacher>('/api/teachers', teacher);
  }

  updateTeacher(id: string, teacher: Partial<Teacher>): Observable<Teacher> {
    return this.http.put<Teacher>(`/api/teachers/${id}`, teacher);
  }

  deleteTeacher(id: string): Observable<any> {
    return this.http.delete<any>(`/api/teachers/${id}`);
  }

  // Admissions CRUD
  getAdmissions(): Observable<AdmissionRequest[]> {
    return this.http.get<AdmissionRequest[]>('/api/admissions');
  }

  getAdmission(id: string): Observable<AdmissionRequest> {
    return this.http.get<AdmissionRequest>(`/api/admissions/${id}`);
  }

  createAdmission(admission: Partial<AdmissionRequest>): Observable<AdmissionRequest> {
    return this.http.post<AdmissionRequest>('/api/admissions', admission);
  }

  updateAdmission(id: string, admission: Partial<AdmissionRequest>): Observable<AdmissionRequest> {
    return this.http.put<AdmissionRequest>(`/api/admissions/${id}`, admission);
  }

  deleteAdmission(id: string): Observable<any> {
    return this.http.delete<any>(`/api/admissions/${id}`);
  }

  // Results CRUD
  getResults(): Observable<StudentResult[]> {
    return this.http.get<StudentResult[]>('/api/results');
  }

  getResult(id: string): Observable<StudentResult> {
    return this.http.get<StudentResult>(`/api/results/${id}`);
  }

  createResult(result: Partial<StudentResult>): Observable<StudentResult> {
    return this.http.post<StudentResult>('/api/results', result);
  }

  updateResult(id: string, result: Partial<StudentResult>): Observable<StudentResult> {
    return this.http.put<StudentResult>(`/api/results/${id}`, result);
  }

  deleteResult(id: string): Observable<any> {
    return this.http.delete<any>(`/api/results/${id}`);
  }

  // Notices CRUD
  getNotices(): Observable<Notice[]> {
    return this.http.get<Notice[]>('/api/notices');
  }

  getNotice(id: string): Observable<Notice> {
    return this.http.get<Notice>(`/api/notices/${id}`);
  }

  createNotice(notice: Partial<Notice>): Observable<Notice> {
    return this.http.post<Notice>('/api/notices', notice);
  }

  updateNotice(id: string, notice: Partial<Notice>): Observable<Notice> {
    return this.http.put<Notice>(`/api/notices/${id}`, notice);
  }

  deleteNotice(id: string): Observable<any> {
    return this.http.delete<any>(`/api/notices/${id}`);
  }

  // Events CRUD
  getEvents(): Observable<SchoolEvent[]> {
    return this.http.get<SchoolEvent[]>('/api/events');
  }

  getEvent(id: string): Observable<SchoolEvent> {
    return this.http.get<SchoolEvent>(`/api/events/${id}`);
  }

  createEvent(event: Partial<SchoolEvent>): Observable<SchoolEvent> {
    return this.http.post<SchoolEvent>('/api/events', event);
  }

  updateEvent(id: string, event: Partial<SchoolEvent>): Observable<SchoolEvent> {
    return this.http.put<SchoolEvent>(`/api/events/${id}`, event);
  }

  deleteEvent(id: string): Observable<any> {
    return this.http.delete<any>(`/api/events/${id}`);
  }
}
