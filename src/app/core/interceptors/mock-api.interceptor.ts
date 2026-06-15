import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Student, Teacher, AdmissionRequest, StudentResult, Notice, SchoolEvent } from '../models';

@Injectable()
export class MockApiInterceptor implements HttpInterceptor {
  constructor() {
    this.seedDatabase();
  }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const { url, method, body } = req;

    // Only intercept requests directed to /api
    if (!url.includes('/api/')) {
      return next.handle(req);
    }

    console.log(`Mock API Intercepted [${method}] ${url}`);

    // Auth Endpoint
    if (url.endsWith('/api/auth/login') && method === 'POST') {
      const { email, password } = body;
      if (email === 'admin@harshadi.edu' && password === 'admin123') {
        return of(new HttpResponse({
          status: 200,
          body: {
            token: 'mock-jwt-token-12345',
            user: { id: 'admin-1', email: 'admin@harshadi.edu', name: 'Administrator', role: 'admin' }
          }
        })).pipe(delay(600));
      } else {
        return throwError(() => new HttpErrorResponse({
          status: 401,
          statusText: 'Unauthorized',
          error: { message: 'Invalid credentials. Use admin@harshadi.edu / admin123' }
        })).pipe(delay(600));
      }
    }

    // Stats Endpoint
    if (url.endsWith('/api/stats') && method === 'GET') {
      const students = this.getData<Student[]>('students');
      const teachers = this.getData<Teacher[]>('teachers');
      const admissions = this.getData<AdmissionRequest[]>('admissions');
      const notices = this.getData<Notice[]>('notices');

      const activeStudents = students.filter(s => s.status === 'Active').length;
      const activeTeachers = teachers.filter(t => t.status === 'Active').length;
      const pendingAdmissions = admissions.filter(a => a.status === 'Pending').length;
      const activeNotices = notices.length;

      // Enrollment analytics: 1984, 1994, 2004, 2014, 2024, 2026
      const enrollmentTrend = [
        { year: '1984', count: 45 },
        { year: '1994', count: 120 },
        { year: '2004', count: 240 },
        { year: '2014', count: 380 },
        { year: '2024', count: 490 },
        { year: '2026', count: 520 }
      ];

      // Board passing percentage trends
      const performanceTrend = [
        { year: '2021', percentage: 92 },
        { year: '2022', percentage: 95 },
        { year: '2023', percentage: 97 },
        { year: '2024', percentage: 98 },
        { year: '2025', percentage: 100 }
      ];

      return of(new HttpResponse({
        status: 200,
        body: {
          activeStudents,
          activeTeachers,
          pendingAdmissions,
          activeNotices,
          enrollmentTrend,
          performanceTrend
        }
      })).pipe(delay(500));
    }

    // CMS Endpoint
    if (url.endsWith('/api/cms') && method === 'GET') {
      const cmsData = this.getData('cms_content') || this.getDefaultCMS();
      return of(new HttpResponse({ status: 200, body: cmsData })).pipe(delay(300));
    }
    if (url.endsWith('/api/cms') && method === 'PUT') {
      this.setData('cms_content', body);
      return of(new HttpResponse({ status: 200, body })).pipe(delay(400));
    }

    // CRUD Resource Helper Routing
    const resources = ['students', 'teachers', 'admissions', 'results', 'notices', 'events'];
    for (const res of resources) {
      if (url.includes(`/api/${res}`)) {
        return this.handleCrud(res, req);
      }
    }

    // Fallback
    return next.handle(req);
  }

  private handleCrud(resource: string, req: HttpRequest<any>): Observable<HttpEvent<any>> {
    const { url, method, body } = req;
    const parts = url.split('/');
    const id = parts[parts.length - 1] !== resource ? parts[parts.length - 1] : null;
    let list = this.getData<any[]>(resource) || [];

    if (method === 'GET') {
      if (id) {
        // Query results can query by student id or seat number
        if (resource === 'results') {
          const result = list.find(item => item.id === id || item.rollNumber === id || item.studentId === id);
          if (result) {
            return of(new HttpResponse({ status: 200, body: result })).pipe(delay(300));
          }
        }
        
        const item = list.find(item => item.id === id);
        if (item) {
          return of(new HttpResponse({ status: 200, body: item })).pipe(delay(300));
        } else {
          return throwError(() => new HttpErrorResponse({
            status: 404,
            statusText: 'Not Found',
            error: { message: `Item with id ${id} not found in ${resource}` }
          })).pipe(delay(300));
        }
      } else {
        // Return full list or search
        return of(new HttpResponse({ status: 200, body: list })).pipe(delay(300));
      }
    }

    if (method === 'POST') {
      const newItem = { ...body, id: body.id || `${resource.slice(0,3)}-${Date.now()}` };
      list.push(newItem);
      this.setData(resource, list);
      return of(new HttpResponse({ status: 201, body: newItem })).pipe(delay(400));
    }

    if (method === 'PUT') {
      if (id) {
        const index = list.findIndex(item => item.id === id);
        if (index !== -1) {
          list[index] = { ...list[index], ...body };
          this.setData(resource, list);
          return of(new HttpResponse({ status: 200, body: list[index] })).pipe(delay(400));
        }
      }
      return throwError(() => new HttpErrorResponse({ status: 404, error: { message: 'Not found for update' } }));
    }

    if (method === 'DELETE') {
      if (id) {
        const filteredList = list.filter(item => item.id !== id);
        if (filteredList.length !== list.length) {
          this.setData(resource, filteredList);
          return of(new HttpResponse({ status: 200, body: { success: true } })).pipe(delay(400));
        }
      }
      return throwError(() => new HttpErrorResponse({ status: 404, error: { message: 'Not found for deletion' } }));
    }

    return of(new HttpResponse({ status: 405 }));
  }

  // LocalStorage Helpers
  private getData<T>(key: string): T {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(`db_${key}`);
      return data ? JSON.parse(data) : null as any;
    }
    return null as any;
  }

  private setData(key: string, data: any): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(`db_${key}`, JSON.stringify(data));
    }
  }

  // Seed Initial Database
  private seedDatabase() {
    if (typeof window === 'undefined') return;

    // 1. Students Seed
    if (!localStorage.getItem('db_students')) {
      const students: Student[] = [
        {
          id: 'std-1',
          name: 'Aarav Rajeshbhai Patel',
          nameGu: 'આરવ રાજેશભાઈ પટેલ',
          rollNumber: 'G10201',
          className: '10',
          section: 'A',
          gender: 'Male',
          dob: '2011-04-12',
          parentName: 'Rajeshbhai Patel',
          parentNameGu: 'રાજેશભાઈ પટેલ',
          phone: '9876543210',
          email: 'aarav.patel@gmail.com',
          address: 'Main Street, Velvad, Panchmahal',
          addressGu: 'મુખ્ય બજાર, વેલવડ, પંચમહાલ',
          admissionDate: '2020-06-15',
          status: 'Active'
        },
        {
          id: 'std-2',
          name: 'Diya Amitbhai Shah',
          nameGu: 'દિયા અમિતભાઈ શાહ',
          rollNumber: 'G12301',
          className: '12-Science',
          section: 'A',
          gender: 'Female',
          dob: '2009-08-20',
          parentName: 'Amitbhai Shah',
          parentNameGu: 'અમિતભાઈ શાહ',
          phone: '9898989801',
          email: 'diya.shah@yahoo.com',
          address: 'Station Road, Godhra, Panchmahal',
          addressGu: 'સ્ટેશન રોડ, ગોધરા, પંચમહાલ',
          admissionDate: '2022-06-11',
          status: 'Active'
        },
        {
          id: 'std-3',
          name: 'Karan Manojbhai Rathod',
          nameGu: 'કરણ મનોજભાઈ રાઠોડ',
          rollNumber: 'G10202',
          className: '10',
          section: 'B',
          gender: 'Male',
          dob: '2011-02-15',
          parentName: 'Manojbhai Rathod',
          parentNameGu: 'મનોજભાઈ રાઠોડ',
          phone: '9722345678',
          address: 'Rathod Faliyu, Velvad',
          addressGu: 'રાઠોડ ફળિયું, વેલવડ',
          admissionDate: '2020-06-15',
          status: 'Active'
        },
        {
          id: 'std-4',
          name: 'Neha Sunilkumar Joshi',
          nameGu: 'નેહા સુનિલકુમાર જોશી',
          rollNumber: 'G11101',
          className: '11-General',
          section: 'A',
          gender: 'Female',
          dob: '2010-05-30',
          parentName: 'Sunilkumar Joshi',
          parentNameGu: 'સુનિલકુમાર જોશી',
          phone: '9426012345',
          email: 'neha.joshi@outlook.com',
          address: 'Near Temple, Velvad',
          addressGu: 'મંદિર પાસે, વેલવડ',
          admissionDate: '2024-06-10',
          status: 'Active'
        }
      ];
      this.setData('students', students);
    }

    // 2. Teachers Seed
    if (!localStorage.getItem('db_teachers')) {
      const teachers: Teacher[] = [
        {
          id: 'tch-1',
          name: 'Harishbhai V. Pandya',
          nameGu: 'હરીશભાઈ વી. પંડ્યા',
          qualification: 'M.Sc. (Physics), B.Ed.',
          qualificationGu: 'એમ.એસસી. (ભૌતિકશાસ્ત્ર), બી.એડ.',
          department: 'Science & Mathematics',
          departmentGu: 'વિજ્ઞાન અને ગણિત',
          designation: 'Senior Science Teacher',
          designationGu: 'વરિષ્ઠ વિજ્ઞાન શિક્ષક',
          experienceYears: 18,
          phone: '9988776655',
          email: 'harish.pandya@harshadi.edu',
          joinDate: '2008-06-15',
          status: 'Active'
        },
        {
          id: 'tch-2',
          name: 'Smitaben D. Patel',
          nameGu: 'સ્મિતાબેન ડી. પટેલ',
          qualification: 'M.A. (Gujarati), B.Ed.',
          qualificationGu: 'એમ.એ. (ગુજરાતી), બી.એડ.',
          department: 'Languages',
          departmentGu: 'ભાષાઓ',
          designation: 'Gujarati Language Expert',
          designationGu: 'ગુજરાતી ભાષા શિક્ષિકા',
          experienceYears: 12,
          phone: '9900112233',
          email: 'smita.patel@harshadi.edu',
          joinDate: '2014-06-10',
          status: 'Active'
        },
        {
          id: 'tch-3',
          name: 'Ramanbhai K. Solanki',
          nameGu: 'રમણભાઈ કે. સોલંકી',
          qualification: 'B.A., B.P.Ed. (Physical Education)',
          qualificationGu: 'બી.એ., બી.પી.એડ. (શારીરિક શિક્ષણ)',
          department: 'Physical Education',
          departmentGu: 'શારીરિક શિક્ષણ',
          designation: 'PTI / Sports Director',
          designationGu: 'વ્યાયામ શિક્ષક',
          experienceYears: 15,
          phone: '9424019827',
          email: 'raman.solanki@harshadi.edu',
          joinDate: '2011-08-01',
          status: 'Active'
        },
        {
          id: 'tch-4',
          name: 'Jitendrabhai M. Patel',
          nameGu: 'જીતેન્દ્રભાઈ એમ. પટેલ',
          qualification: 'M.Sc. (Maths), M.Ed.',
          qualificationGu: 'એમ.એસસી. (ગણિત), એમ.એડ.',
          department: 'Administration',
          departmentGu: 'વહીવટી વિભાગ',
          designation: 'Principal',
          designationGu: 'આચાર્યશ્રી',
          experienceYears: 24,
          phone: '9876501234',
          email: 'principal@harshadi.edu',
          joinDate: '2002-06-01',
          status: 'Active'
        }
      ];
      this.setData('teachers', teachers);
    }

    // 3. Admission Requests Seed
    if (!localStorage.getItem('db_admissions')) {
      const admissions: AdmissionRequest[] = [
        {
          id: 'adm-1',
          studentName: 'Rahul Jagdishbhai Parmar',
          studentNameGu: 'રાહુલ જગદીશભાઈ પરમાર',
          className: '9',
          dob: '2012-07-14',
          gender: 'Male',
          parentName: 'Jagdishbhai Parmar',
          parentNameGu: 'જગદીશભાઈ પરમાર',
          phone: '9812345678',
          email: 'jagdish.parmar@gmail.com',
          address: 'Bus Stand road, Velvad',
          addressGu: 'બસ સ્ટેન્ડ રોડ, વેલવડ',
          previousSchool: 'Velvad Primary School No. 1',
          previousSchoolGu: 'વેલવડ પ્રાથમિક શાળા નં. ૧',
          percentage: 84.5,
          documentsUploaded: ['Marksheet', 'Aadhaar Card'],
          submittedDate: '2026-06-05',
          status: 'Pending',
          notes: 'Outstanding performance in sports as well.'
        },
        {
          id: 'adm-2',
          studentName: 'Krishna Kiritkumar Patel',
          studentNameGu: 'ક્રિષ્ણા કિરીટકુમાર પટેલ',
          className: '11-Science',
          dob: '2010-09-18',
          gender: 'Female',
          parentName: 'Kiritkumar Patel',
          parentNameGu: 'કિરીટકુમાર પટેલ',
          phone: '9033445566',
          address: 'Bazar Chowk, Godhra',
          addressGu: 'બજાર ચોક, ગોધરા',
          previousSchool: 'Saraswati Vidyalaya, Godhra',
          previousSchoolGu: 'સરસ્વતી વિદ્યાલય, ગોધરા',
          percentage: 91.2,
          documentsUploaded: ['Marksheet', 'Leaving Certificate', 'Aadhaar Card'],
          submittedDate: '2026-06-08',
          status: 'Pending'
        }
      ];
      this.setData('admissions', admissions);
    }

    // 4. Results Seed
    if (!localStorage.getItem('db_results')) {
      const results: StudentResult[] = [
        {
          id: 'res-1',
          studentId: 'std-1',
          studentName: 'Aarav Rajeshbhai Patel',
          rollNumber: 'G10201',
          className: '10',
          examName: 'First Terminal',
          examNameGu: 'પ્રથમ સત્રાંત પરીક્ષા',
          academicYear: '2025-26',
          subjects: [
            { subjectName: 'Gujarati', subjectNameGu: 'ગુજરાતી', maxMarks: 100, obtainedMarks: 82 },
            { subjectName: 'Social Science', subjectNameGu: 'સામાજિક વિજ્ઞાન', maxMarks: 100, obtainedMarks: 88 },
            { subjectName: 'Science', subjectNameGu: 'વિજ્ઞાન', maxMarks: 100, obtainedMarks: 91 },
            { subjectName: 'Mathematics', subjectNameGu: 'ગણિત', maxMarks: 100, obtainedMarks: 95 },
            { subjectName: 'English', subjectNameGu: 'અંગ્રેજી', maxMarks: 100, obtainedMarks: 76 },
            { subjectName: 'Sanskrit', subjectNameGu: 'સંસ્કૃત', maxMarks: 100, obtainedMarks: 85 }
          ],
          totalMarks: 600,
          obtainedTotal: 517,
          percentage: 86.17,
          grade: 'A',
          resultStatus: 'Pass',
          publishedDate: '2025-10-25'
        },
        {
          id: 'res-2',
          studentId: 'std-2',
          studentName: 'Diya Amitbhai Shah',
          rollNumber: 'G12301',
          className: '12-Science',
          examName: 'Annual Board',
          examNameGu: 'વાર્ષિક બોર્ડ પરીક્ષા',
          academicYear: '2025-26',
          subjects: [
            { subjectName: 'Physics', subjectNameGu: 'ભૌતિકશાસ્ત્ર', maxMarks: 100, obtainedMarks: 95 },
            { subjectName: 'Chemistry', subjectNameGu: 'રસાયણશાસ્ત્ર', maxMarks: 100, obtainedMarks: 92 },
            { subjectName: 'Mathematics', subjectNameGu: 'ગણિત', maxMarks: 100, obtainedMarks: 98 },
            { subjectName: 'English', subjectNameGu: 'અંગ્રેજી', maxMarks: 100, obtainedMarks: 88 },
            { subjectName: 'Gujarati', subjectNameGu: 'ગુજરાતી', maxMarks: 100, obtainedMarks: 85 },
            { subjectName: 'Computer', subjectNameGu: 'કોમ્પ્યુટર', maxMarks: 100, obtainedMarks: 96 }
          ],
          totalMarks: 600,
          obtainedTotal: 554,
          percentage: 92.33,
          grade: 'A1',
          resultStatus: 'Pass',
          publishedDate: '2026-05-15'
        }
      ];
      this.setData('results', results);
    }

    // 5. Notices Seed
    if (!localStorage.getItem('db_notices')) {
      const notices: Notice[] = [
        {
          id: 'ntc-1',
          title: 'Admissions Open for Academic Year 2026-27',
          titleGu: 'શૈક્ષણિક વર્ષ ૨૦૨૬-૨૭ માટે પ્રવેશ પ્રક્રિયા શરૂ',
          content: 'Online and offline admission process for Class 9, 10, 11 (Science & General) and 12 has started. Please fill the admission form on the website or collect prospectus from school office.',
          contentGu: 'ધોરણ ૯, ૧૦, ૧૧ (વિજ્ઞાન અને સામાન્ય પ્રવાહ) અને ૧૨ માટે ઓનલાઇન અને ઓફલાઇન પ્રવેશ પ્રક્રિયા શરૂ થઈ ગઈ છે. વેબસાઇટ પર ફોર્મ ભરો અથવા શાળા કાર્યાલયમાંથી માહિતી પુસ્તિકા મેળવો.',
          publishDate: '2026-06-01',
          category: 'Admissions',
          categoryGu: 'પ્રવેશ',
          targetAudience: 'All',
          isImportant: true
        },
        {
          id: 'ntc-2',
          title: 'Weekly Unit Test Schedule for Class 10 & 12',
          titleGu: 'ધોરણ ૧૦ અને ૧૨ માટે સાપ્તાહિક એકમ કસોટી પત્રક',
          content: 'Weekly unit tests for board class students will commence from next Monday. Attendance is compulsory. Detailed timetable is updated on the Student Corner.',
          contentGu: 'બોર્ડના વર્ગો માટે દર સોમવારે સાપ્તાહિક એકમ કસોટીનું આયોજન કરવામાં આવશે. હાજરી ફરજિયાત છે. વિગતવાર સમયપત્રક વિદ્યાર્થી વિભાગમાં મૂકવામાં આવ્યું છે.',
          publishDate: '2026-06-10',
          category: 'Examination',
          categoryGu: 'પરીક્ષા',
          targetAudience: 'Students',
          isImportant: false
        },
        {
          id: 'ntc-3',
          title: 'International Yoga Day Celebration on June 21',
          titleGu: '૨૧ જૂને આંતરરાષ્ટ્રીય યોગ દિવસની ઉજવણી',
          content: 'All students are instructed to gather in school playground at 7:00 AM on June 21 for International Yoga Day demonstration. Wear sports uniform.',
          contentGu: 'આંતરરાષ્ટ્રીય યોગ દિવસ નિમિત્તે ૨૧ જૂને સવારે ૭:૦૦ વાગ્યે તમામ વિદ્યાર્થીઓએ સ્પોર્ટ્સ ગણવેશમાં શાળાના મેદાનમાં ઉપસ્થિત રહેવું ફરજિયાત છે.',
          publishDate: '2026-06-12',
          category: 'Sports',
          categoryGu: 'રમતગમત',
          targetAudience: 'All',
          isImportant: true
        }
      ];
      this.setData('notices', notices);
    }

    // 6. Events Seed
    if (!localStorage.getItem('db_events')) {
      const events: SchoolEvent[] = [
        {
          id: 'evt-1',
          title: 'Yoga Day Celebration',
          titleGu: 'યોગ દિવસ ઉજવણી',
          description: 'School-wide yoga session conducted by experienced teachers and trainers.',
          descriptionGu: 'તાલીમબદ્ધ શિક્ષકો દ્વારા વિદ્યાર્થીઓ માટે યોગ અને પ્રાણાયામ સત્ર.',
          startDate: '2026-06-21T07:00:00Z',
          location: 'School Playground',
          locationGu: 'શાળા રમતગમત મેદાન',
          category: 'Celebration',
          categoryGu: 'ઉજવણી'
        },
        {
          id: 'evt-2',
          title: 'GSEB Board Preparation Seminar',
          titleGu: 'GSEB બોર્ડ તૈયારી માર્ગદર્શન સેમિનાર',
          description: 'Special seminar by board experts detailing exam writing techniques, blueprint, and time management.',
          descriptionGu: 'બોર્ડ નિષ્ણાતો દ્વારા ઉત્તરવહી લેખન, બ્લુપ્રિન્ટ અને સમય વ્યવસ્થાપન અંગે સેમિનાર.',
          startDate: '2026-07-05T09:30:00Z',
          location: 'Assembly Hall',
          locationGu: 'પ્રાર્થના ખંડ',
          category: 'Academic',
          categoryGu: 'શૈક્ષણિક'
        },
        {
          id: 'evt-3',
          title: 'Annual Sports Meet',
          titleGu: 'વાર્ષિક રમતગમત મહોત્સવ',
          description: 'Three days of inter-class outdoor and indoor sports competitions.',
          descriptionGu: 'ત્રણ દિવસીય આંતર-વર્ગ વિવિધ રમતો અને દોડ સ્પર્ધાઓ.',
          startDate: '2026-11-20T08:00:00Z',
          endDate: '2026-11-22T14:00:00Z',
          location: 'District Sports Complex',
          locationGu: 'જીલ્લા રમતગમત સંકુલ',
          category: 'Sports',
          categoryGu: 'રમતગમત'
        }
      ];
      this.setData('events', events);
    }
  }

  private getDefaultCMS() {
    return {
      principalMessage: 'Education is not just acquiring knowledge but learning how to live life with dignity, integrity, and social responsibility. Welcome to Shree Harshadi High School, where we cultivate tomorrow\'s leaders.',
      principalMessageGu: 'શિક્ષણ એ માત્ર જ્ઞાન મેળવવાનું નથી પરંતુ ગૌરવ, પ્રામાણિકતા અને સામાજિક જવાબદારી સાથે જીવન જીવતા શીખવાનું છે. શ્રી હરષાદી હાઇસ્કૂલમાં આપનું સ્વાગત છે, જ્યાં અમે આવતીકાલના નાગરિકોનું ઘડતર કરીએ છીએ.',
      principalMessageHi: 'शिक्षा केवल ज्ञान प्राप्त करना नहीं है, बल्कि सम्मान, ईमानदारी और सामाजिक जिम्मेदारी के साथ जीवन जीना सीखना है। श्री हर्षदी हाई स्कूल में आपका स्वागत है, जहां हम कल के नेताओं का निर्माण करते हैं।',
      vision: 'To be a center of educational excellence that nurtures responsible, creative, and compassionate citizens who are equipped to meet global challenges while remaining rooted in local cultural values.',
      visionGu: 'એક એવું શૈક્ષણિક કેન્દ્ર બનવું જે જવાબદાર, સર્જનાત્મક અને સંવેદનશીલ નાગરિકોનું ઘડતર કરે, જે સ્થાનિક સાંસ્કૃતિક મૂલ્યોને જાળવી રાખીને વૈશ્વિક પડકારોનો સામનો કરવા સક્ષમ બને.',
      visionHi: 'एक ऐसा शैक्षणिक केंद्र बनना जो जिम्मेदार, रचनात्मक और संवेदनशील नागरिकों का निर्माण करे, जो स्थानीय सांस्कृतिक मूल्यों को बनाए रखते हुए वैश्विक चुनौतियों का सामना करने में सक्षम हों।',
      mission: 'To deliver modern and accessible education, foster critical thinking and practical skills, maintain high GSEB academic standards, and promote holistic development through physical education, community service, and co-curricular programs.',
      missionGu: 'આધુનિક અને સુલભ શિક્ષણ પૂરું પાડવું, વૈજ્ઞાનિક અભિગમ અને પ્રાયોગિક કૌશલ્યો વિકસાવવા, બોર્ડના ઉચ્ચ શૈક્ષણિક ધોરણો જાળવવા અને શારીરિક શિક્ષણ તથા સહ-અભ્યાસિક પ્રવૃત્તિઓ દ્વારા સર્વાંગી વિકાસને પ્રોત્સાહન આપવું.',
      missionHi: 'आधुनिक और सुलभ शिक्षा प्रदान करना, वैज्ञानिक दृष्टिकोण और व्यावहारिक कौशल विकसित करना, बोर्ड के उच्च शैक्षणिक मानकों को बनाए रखना और शारीरिक शिक्षा तथा सह-शैक्षणिक गतिविधियों के माध्यम से सर्वांगीण विकास को बढ़ावा देना।',
      admissionNotice: 'Online Admissions are open for classes 9 to 12 for academic year 2026-27.',
      admissionNoticeGu: 'શૈક્ષણિક વર્ષ ૨૦૨૬-૨૭ માટે ધોરણ ૯ થી ૧૨ ના ઓનલાઇન પ્રવેશ ફોર્મ ભરવાના શરૂ છે.',
      admissionNoticeHi: 'ऑनलाइन प्रवेश शैक्षणिक वर्ष 2026-27 के लिए कक्षा 9 से 12 तक के लिए खुले हैं।'
    };
  }
}
