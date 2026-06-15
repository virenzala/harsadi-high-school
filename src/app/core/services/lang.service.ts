import { Injectable, signal, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type LangType = 'en' | 'gu' | 'hi';

@Injectable({
  providedIn: 'root'
})
export class LangService {
  private platformId = inject(PLATFORM_ID);
  currentLang = signal<LangType>('gu'); // Default to Gujarati as requested for GSEB Gujarati Medium

  private translations: Record<LangType, Record<string, string>> = {
    en: {
      'school.name': 'Shree Harshadi High School',
      'school.location': 'Velvad, Panchmahal, Gujarat',
      'school.shortLocation': 'Velvad, Gujarat',
      'school.board': 'GSEB (Guj. Board)',
      'school.medium': 'Gujarati Medium',
      'school.level': 'Secondary & Higher Secondary',
      'school.type': 'Co-Educational',
      'school.established': 'Established in 1984',
      
      // Nav Menu
      'nav.home': 'Home',
      'nav.about': 'About Us',
      'nav.academics': 'Academics',
      'nav.admissions': 'Admissions',
      'nav.faculty': 'Faculty',
      'nav.studentCorner': 'Student Corner',
      'nav.gallery': 'Gallery',
      'nav.news': 'News & Circulars',
      'nav.media': 'Media & Gallery',
      'nav.contact': 'Contact Us',
      'nav.admin': 'Admin Panel',
      'nav.login': 'Admin Login',
      'nav.logout': 'Logout',

      // General Buttons / Labels
      'btn.applyNow': 'Apply for Admission',
      'btn.learnMore': 'Learn More',
      'btn.viewAll': 'View All',
      'btn.submit': 'Submit',
      'btn.loading': 'Processing...',
      'btn.reset': 'Reset',
      'btn.back': 'Back',
      'btn.approve': 'Approve',
      'btn.reject': 'Reject',
      'btn.edit': 'Edit',
      'btn.delete': 'Delete',
      'btn.save': 'Save Changes',
      'btn.add': 'Add New',
      'btn.search': 'Search',
      'label.actions': 'Actions',
      'label.status': 'Status',
      'label.date': 'Date',

      // Home Page
      'hero.title': 'Shaping Bright Futures Since 1984',
      'hero.subtitle': 'Empowering students at Shree Harshadi High School, Velvad, with values, knowledge, and excellence under the GSEB curriculum.',
      'hero.cta': 'Admissions Open 2026-27',
      'home.intro.title': 'Welcome to Our Institution',
      'home.intro.text': 'Shree Harshadi High School, located in the peaceful setting of Velvad, Panchmahal, has been a beacon of quality education since 1984. Dedicated to secondary and higher secondary education in the Gujarati medium, we focus on intellectual growth, moral character, and overall excellence.',
      'home.principal.title': 'Principal\'s Message',
      'home.principal.name': 'Shri J. M. Patel (M.Sc., B.Ed.)',
      'home.principal.quote': 'Education is not just acquiring knowledge but learning how to live life with dignity, integrity, and social responsibility. Welcome to Shree Harshadi High School, where we cultivate tomorrow\'s leaders.',
      'home.stats.years': 'Years of Heritage',
      'home.stats.students': 'Active Students',
      'home.stats.teachers': 'Expert Teachers',
      'home.stats.results': 'Board Passing Rate',
      'home.events.title': 'Upcoming Events',
      'home.announcements.title': 'Latest Notices',
      
      // About Page
      'about.history.title': 'Our History',
      'about.history.desc': 'Founded in 1984, Shree Harshadi High School was established to provide affordable, high-quality Gujarati medium education to the rural and semi-urban communities of Panchmahal. Over the last four decades, the school has expanded its infrastructure and academic offerings, producing hundreds of graduates who serve society in diverse professions.',
      'about.philosophy.title': 'Academic Philosophy',
      'about.philosophy.desc': 'Our philosophy centers on student-centric, holistic growth. We believe in providing a strong conceptual foundation in science, mathematics, and languages while encouraging sports and cultural arts to build teamwork, discipline, and ethical values.',
      'about.vision.title': 'Our Vision',
      'about.vision.desc': 'To be a center of educational excellence that nurtures responsible, creative, and compassionate citizens who are equipped to meet global challenges while remaining rooted in local cultural values.',
      'about.mission.title': 'Our Mission',
      'about.mission.desc': 'To deliver modern and accessible education, foster critical thinking and practical skills, maintain high GSEB academic standards, and promote holistic development through physical education, community service, and co-curricular programs.',
      'about.infra.title': 'Our Infrastructure',
      'about.infra.labs': 'Science & Computer Laboratories',
      'about.infra.labs.desc': 'Fully equipped science labs for physics, chemistry, and biology practicals, and a modern computer lab with internet connectivity.',
      'about.infra.library': 'Resourceful Library',
      'about.infra.library.desc': 'A library housing thousands of textbooks, reference guides, Gujarati literature, and educational journals.',
      'about.infra.playground': 'Sports Ground',
      'about.infra.playground.desc': 'Spacious playground for cricket, volleyball, kabaddi, kho-kho, and track-and-field events.',
      'about.management.title': 'Management Team',
      
      // Academics Page
      'academics.curriculum.title': 'GSEB Curriculum',
      'academics.curriculum.desc': 'We strictly follow the Gujarat Secondary and Higher Secondary Education Board (GSEB) curriculum. Our classroom instructions, assignments, and evaluations are aligned with state education board guidelines.',
      'academics.secondary.title': 'Secondary Education (Class 9 & 10)',
      'academics.secondary.desc': 'Core subjects: Gujarati, Social Science, Science & Technology, Mathematics, English, Sanskirt, and Computer Studies.',
      'academics.higher.title': 'Higher Secondary Education (Class 11 & 12)',
      'academics.higher.streams': 'We offer two streams at the higher secondary level:',
      'academics.higher.science': 'Science Stream (Group A & B): Physics, Chemistry, Mathematics, Biology, English, Gujarati, and Computer.',
      'academics.higher.general': 'General Stream (Commerce/Arts): Accounts, Commerce, Economics, SP, Gujarati, English, Psychology, and Sociology.',
      'academics.calendar.title': 'Academic Calendar',
      'academics.exams.title': 'Examination System',
      'academics.exams.desc': 'We assess student progress through continuous evaluation, including two terminal internal exams and final annual/board exams. Board preparation exams and weekly tests are conducted for Class 10 and 12 students.',

      // Admissions Page
      'admissions.process.title': 'Admission Process',
      'admissions.process.step1': 'Fill and submit the online application form below or visit the school office in person.',
      'admissions.process.step2': 'Submit required documents along with the printed application form.',
      'admissions.process.step3': 'Verification of documents and interaction with the student and parents.',
      'admissions.process.step4': 'Confirmation of admission and payment of nominal fees.',
      'admissions.eligibility.title': 'Eligibility Criteria',
      'admissions.eligibility.secondary': 'Secondary (Class 9-10): Completion of Class 8 from a recognized GSEB or equivalent board.',
      'admissions.eligibility.higher': 'Higher Secondary (Class 11-12): Valid GSEB Class 10 marksheet meeting cut-off criteria for Science/General stream.',
      'admissions.documents.title': 'Required Documents',
      'admissions.documents.lc': 'Original School Leaving Certificate (L.C.)',
      'admissions.documents.marksheet': 'Previous Class Marksheet (Attested copy)',
      'admissions.documents.aadhaar': 'Student Aadhaar Card copy',
      'admissions.documents.caste': 'Caste Certificate (for reserved categories)',
      'admissions.documents.photo': '3 Passport size photographs',
      'admissions.form.title': 'Online Admission Form',
      'admissions.form.success': 'Admission application submitted successfully! Our administration will contact you shortly.',

      // Faculty Page
      'faculty.title': 'Meet Our Educators',
      'faculty.subtitle': 'Our staff is committed to fostering a supportive, challenging, and engaging learning environment.',

      // Student Corner
      'student.title': 'Student Corner',
      'student.timetable': 'Daily Class Timetable',
      'student.materials': 'Free Study Materials & Notes',
      'student.results': 'Results Portal',
      'student.results.subtitle': 'Enter your student ID or Board Seat Number to retrieve your marksheet.',
      'student.results.placeholder': 'Enter Seat / Roll Number (e.g. G10204)',
      'student.results.btn': 'Get Result',
      'student.results.error': 'No record found. Please verify your number.',
      
      // Gallery Page
      'gallery.title': 'School Gallery',
      'gallery.subtitle': 'Visual highlights of our campus life, cultural celebrations, sports events, and annual functions.',
      'gallery.all': 'All Images',
      'gallery.campus': 'Campus & Facilities',
      'gallery.sports': 'Sports Activities',
      'gallery.cultural': 'Cultural & Festivals',
      'gallery.annual': 'Annual Day & Functions',

      // Contact Page
      'contact.title': 'Get In Touch',
      'contact.info': 'Contact Information',
      'contact.form': 'Send Us a Message',
      'contact.name': 'Your Name',
      'contact.email': 'Your Email',
      'contact.subject': 'Subject',
      'contact.message': 'Message',
      'contact.success': 'Thank you! Your message has been sent successfully.',
      'contact.phone': 'Phone Number',
      'contact.address': 'School Address',
      
      // Admin Dashboard
      'admin.dashboard': 'Dashboard Overview',
      'admin.totalStudents': 'Total Students',
      'admin.totalTeachers': 'Total Teachers',
      'admin.pendingAdmissions': 'Pending Admissions',
      'admin.activeNotices': 'Active Notices',
      'admin.enrollmentChart': 'Student Enrollment Trend (1984 - Present)',
      'admin.performanceChart': 'Academic Performance (GSEB Pass %)',
      'admin.quickActions': 'Quick Actions',
      
      // Settings Page
      'settings.title': 'System Settings',
      'settings.theme': 'System Theme',
      'settings.language': 'Default Language',
      'settings.seo': 'SEO Configuration',
      'settings.maintenance': 'Maintenance Mode'
    },
    gu: {
      'school.name': 'શ્રી હરષાદી હાઇસ્કૂલ',
      'school.location': 'વેલવડ, પંચમહાલ, ગુજરાત',
      'school.shortLocation': 'વેલવડ, ગુજરાત',
      'school.board': 'GSEB (ગુજરાત બોર્ડ)',
      'school.medium': 'ગુજરાતી માધ્યમ',
      'school.level': 'માધ્યમિક અને ઉચ્ચતર માધ્યમિક',
      'school.type': 'સહ-શિક્ષણ',
      'school.established': 'સ્થાપના વર્ષ ૧૯૮૪',

      // Nav Menu
      'nav.home': 'જાવું હોમ પર',
      'nav.about': 'શાળા પરિચય',
      'nav.academics': 'અભ્યાસક્રમ',
      'nav.admissions': 'પ્રવેશ પ્રક્રિયા',
      'nav.faculty': 'શિક્ષકો',
      'nav.studentCorner': 'વિદ્યાર્થીઓ માટે',
      'nav.gallery': 'ગેલેરી',
      'nav.news': 'સમાચાર અને પરિપત્રો',
      'nav.media': 'ગેલેરી અને સમાચારો',
      'nav.contact': 'સંપર્ક કરો',
      'nav.admin': 'એડમિન પેનલ',
      'nav.login': 'એડમિન લોગિન',
      'nav.logout': 'લોગઆઉટ',

      // General Buttons / Labels
      'btn.applyNow': 'પ્રવેશ ફોર્મ ભરો',
      'btn.learnMore': 'વધુ માહિતી',
      'btn.viewAll': 'બધું જુઓ',
      'btn.submit': 'સબમિટ કરો',
      'btn.loading': 'પ્રક્રિયા ચાલુ છે...',
      'btn.reset': 'રીસેટ કરો',
      'btn.back': 'પાછા જાઓ',
      'btn.approve': 'મંજૂર કરો',
      'btn.reject': 'નામંજૂર કરો',
      'btn.edit': 'સુધારો',
      'btn.delete': 'રદ કરો',
      'btn.save': 'ફેરફાર સાચવો',
      'btn.add': 'નવું ઉમેરો',
      'btn.search': 'શોધો',
      'label.actions': 'ક્રિયાઓ',
      'label.status': 'સ્થિતિ',
      'label.date': 'તારીખ',

      // Home Page
      'hero.title': '૧૯૮૪ થી ઉજ્જવળ ભવિષ્યનું નિર્માણ',
      'hero.subtitle': 'શ્રી હરષાદી હાઇસ્કૂલ, વેલવડમાં GSEB અભ્યાસક્રમ હેઠળ સંસ્કાર, જ્ઞાન અને શ્રેષ્ઠતા દ્વારા વિદ્યાર્થીઓનું સશક્તિકરણ.',
      'hero.cta': 'પ્રવેશ ચાલુ ૨૦૨૬-૨૭',
      'home.intro.title': 'અમારી સંસ્થામાં આપનું સ્વાગત છે',
      'home.intro.text': 'પંચમહાલના વેલવડના શાંત વાતાવરણમાં આવેલી શ્રી હરષાદી હાઇસ્કૂલ ૧૯૮૪ થી ગુણવત્તાયુક્ત શિક્ષણનું કેન્દ્ર રહી છે. ગુજરાતી માધ્યમમાં માધ્યમિક અને ઉચ્ચતર માધ્યમિક શિક્ષણ માટે સમર્પિત, અમે વિદ્યાર્થીઓના બૌદ્ધિક વિકાસ, નૈતિક ચારિત્ર્ય અને સર્વાંગી વિકાસ પર ધ્યાન કેન્દ્રિત કરીએ છીએ.',
      'home.principal.title': 'આચાર્યશ્રીનો સંદેશ',
      'home.principal.name': 'શ્રી જે. એમ. પટેલ (M.Sc., B.Ed.)',
      'home.principal.quote': 'શિક્ષણ એ માત્ર જ્ઞાન મેળવવાનું નથી પરંતુ ગૌરવ, પ્રામાણિકતા અને સામાજિક જવાબદારી સાથે જીવન જીવતા શીખવાનું છે. શ્રી હરષાદી હાઇસ્કૂલમાં આપનું સ્વાગત છે, જ્યાં અમે આવતીકાલના નાગરિકોનું ઘડતર કરીએ છીએ.',
      'home.stats.years': 'વર્ષોનો વારસો',
      'home.stats.students': 'સક્રિય વિદ્યાર્થીઓ',
      'home.stats.teachers': 'તજજ્ઞ શિક્ષકો',
      'home.stats.results': 'બોર્ડ પરિણામ દર',
      'home.events.title': 'આગામી કાર્યક્રમો',
      'home.announcements.title': 'નવીનતમ સૂચનાઓ',

      // About Page
      'about.history.title': 'અમારો ઇતિહાસ',
      'about.history.desc': '૧૯૮૪ માં સ્થપાયેલી, શ્રી હરષાદી હાઇસ્કૂલની સ્થાપના પંચમહાલના ગ્રામીણ અને અર્ધ-શહેરી વિસ્તારોના બાળકોને પોસાય તેવા ભાવે ઉચ્ચ ગુણવત્તાયુક્ત ગુજરાતી માધ્યમનું શિક્ષણ આપવા માટે કરવામાં આવી હતી. છેલ્લા ચાર દાયકાઓમાં, શાળાએ તેના માળખાકીય સુવિધાઓ અને શૈક્ષણિક વિષયોનો વિકાસ કર્યો છે, અને સમાજને વિવિધ ક્ષેત્રોમાં ઉત્કૃષ્ટ સ્નાતકો આપ્યા છે.',
      'about.philosophy.title': 'શૈક્ષણિક ફિલસૂફી',
      'about.philosophy.desc': 'અમારી ફિલસૂફી વિદ્યાર્થી કેન્દ્રિત સર્વાંગી વિકાસ પર કેન્દ્રિત છે. અમે વિજ્ઞાન, ગણિત અને ભાષાઓના પાયાના સિદ્ધાંતો મજબૂત કરવા સાથે રમતગમત અને સાંસ્કૃતિક પ્રવૃતિઓ દ્વારા ટીમવર્ક, શિસ્ત અને નૈતિક મૂલ્યોના વિકાસમાં માનીએ છીએ.',
      'about.vision.title': 'અમારો દ્રષ્ટિકોણ',
      'about.vision.desc': 'એક એવું શૈક્ષણિક કેન્દ્ર બનવું જે જવાબદાર, સર્જનાત્મક અને સંવેદનશીલ નાગરિકોનું ઘડતર કરે, જે સ્થાનિક સાંસ્કૃતિક મૂલ્યોને જાળવી રાખીને વૈશ્વિક પડકારોનો સામનો કરવા સક્ષમ બને.',
      'about.mission.title': 'અમારું ધ્યેય',
      'about.mission.desc': 'આધુનિક અને સુલભ શિક્ષણ પૂરું પાડવું, વૈજ્ઞાનિક અભિગમ અને પ્રાયોગિક કૌશલ્યો વિકસાવવા, બોર્ડના ઉચ્ચ શૈક્ષણિક ધોરણો જાળવવા અને શારીરિક શિક્ષણ તથા સહ-અભ્યાસિક પ્રવૃત્તિઓ દ્વારા સર્વાંગી વિકાસને પ્રોત્સાહન આપવું.',
      'about.infra.title': 'અમારી સુવિધાઓ',
      'about.infra.labs': 'વિજ્ઞાન અને કોમ્પ્યુટર પ્રયોગશાળા',
      'about.infra.labs.desc': 'ભૌતિક વિજ્ઞાન, રસાયણ વિજ્ઞાન અને જીવ વિજ્ઞાનના પ્રેક્ટિકલ માટે સાધનોથી સજ્જ પ્રયોગશાળા, તેમજ ઇન્ટરનેટ સુવિધા સાથેની આધુનિક કોમ્પ્યુટર લેબ.',
      'about.infra.library': 'સમૃદ્ધ પુસ્તકાલય',
      'about.infra.library.desc': 'હજારો પાઠ્યપુસ્તકો, સંદર્ભ ગ્રંથો, ગુજરાતી સાહિત્ય અને શૈક્ષણિક સામયિકો ધરાવતું પુસ્તકાલય.',
      'about.infra.playground': 'રમતગમતનું મેદાન',
      'about.infra.playground.desc': 'ક્રિકેટ, વોલીબોલ, કબડ્ડી, ખો-ખો અને એથ્લેટિક્સ માટે મોટું અને વ્યવસ્થિત મેદાન.',
      'about.management.title': 'વહીવટી સમિતિ',

      // Academics Page
      'academics.curriculum.title': 'GSEB અભ્યાસક્રમ',
      'academics.curriculum.desc': 'અમે ગુજરાત માધ્યમિક અને ઉચ્ચતર માધ્યમિક શિક્ષણ બોર્ડ (GSEB) ના અભ્યાસક્રમનું ચુસ્તપણે પાલન કરીએ છીએ. અમારા વર્ગખંડોનું શિક્ષણ અને મૂલ્યાંકન રાજ્ય શિક્ષણ બોર્ડની માર્ગદર્શિકા મુજબ જ હોય છે.',
      'academics.secondary.title': 'માધ્યમિક વિભાગ (ધોરણ ૯ અને ૧૦)',
      'academics.secondary.desc': 'મુખ્ય વિષયો: ગુજરાતી, સામાજિક વિજ્ઞાન, વિજ્ઞાન અને ટેકનોલોજી, ગણિત, અંગ્રેજી, સંસ્કૃત, અને કોમ્પ્યુટર પરિચય.',
      'academics.academics.higher.title': 'ઉચ્ચતર માધ્યમિક વિભાગ (ધોરણ ૧૧ અને ૧૨)',
      'academics.higher.streams': 'અમે ઉચ્ચતર માધ્યમિક સ્તરે બે પ્રવાહો ઓફર કરીએ છીએ:',
      'academics.higher.science': 'વિજ્ઞાન પ્રવાહ (Group A & B): ભૌતિક વિજ્ઞાન, રસાયણ વિજ્ઞાન, ગણિત, જીવ વિજ્ઞાન, અંગ્રેજી, ગુજરાતી અને કોમ્પ્યુટર.',
      'academics.higher.general': 'સામાન્ય પ્રવાહ (કોમર્સ/આર્ટ્સ): નામાના મૂળતત્વો, વાણિજ્ય વ્યવસ્થા, અર્થશાસ્ત્ર, એસ.પી., ગુજરાતી, અંગ્રેજી, મનોવિજ્ઞાન, અને સમાજશાસ્ત્ર.',
      'academics.calendar.title': 'શૈક્ષણિક કેલેન્ડર',
      'academics.exams.title': 'પરીક્ષા પદ્ધતિ',
      'academics.exams.desc': 'અમે સત્રાંત આંતરિક પરીક્ષાઓ અને અંતિમ વાર્ષિક/બોર્ડ પરીક્ષાઓ દ્વારા વિદ્યાર્થીઓની પ્રગતિનું મૂલ્યાંકન કરીએ છીએ. ધોરણ ૧૦ અને ૧૨ ના વિદ્યાર્થીઓ માટે બોર્ડ પરીક્ષા પહેલા પૂર્વ-તૈયારી પરીક્ષા અને સાપ્તાહિક કસોટીઓ લેવામાં આવે છે.',

      // Admissions Page
      'admissions.process.title': 'પ્રવેશ પ્રક્રિયા',
      'admissions.process.step1': 'નીચે આપેલ ઓનલાઇન અરજી ફોર્મ ભરો અથવા શાળાની ઓફિસનો રૂબરૂ સંપર્ક કરો.',
      'admissions.process.step2': 'ઓનલાઇન ફોર્મની પ્રિન્ટ સાથે જરૂરી દસ્તાવેજો શાળા કાર્યાલયમાં જમા કરાવો.',
      'admissions.process.step3': 'દસ્તાવેજોની ચકાસણી અને વિદ્યાર્થી તેમજ વાલી સાથે રૂબરૂ મુલાકાત.',
      'admissions.process.step4': 'પ્રવેશની પુષ્ટિ અને નિયમ અનુસાર નજીવી ફી ભરવી.',
      'admissions.eligibility.title': 'પ્રવેશ યોગ્યતા',
      'admissions.eligibility.secondary': 'માધ્યમિક (ધોરણ ૯-૧૦): માન્ય બોર્ડમાંથી ધોરણ ૮ પાસ કરેલ હોવું જોઈએ.',
      'admissions.eligibility.higher': 'ઉચ્ચતર માધ્યમિક (ધોરણ ૧૧-૧૨): વિજ્ઞાન/સામાન્ય પ્રવાહના કટ-ઓફ માપદંડ મુજબ ધોરણ ૧૦ ની ગુણપત્રક.',
      'admissions.documents.title': 'જરૂરી દસ્તાવેજો',
      'admissions.documents.lc': 'શાળા છોડ્યાનું અસલ પ્રમાણપત્ર (L.C.)',
      'admissions.documents.marksheet': 'છેલ્લી પરીક્ષાની ગુણપત્રક (પ્રમાણિત નકલ)',
      'admissions.documents.aadhaar': 'વિદ્યાર્થીના આધાર કાર્ડની નકલ',
      'admissions.documents.caste': 'જરૂરી જ્ઞાતિનું પ્રમાણપત્ર (અનામત વર્ગો માટે)',
      'admissions.documents.photo': '૩ પાસપોર્ટ સાઇઝ ફોટોગ્રાફ્સ',
      'admissions.form.title': 'ઓનલાઇન પ્રવેશ ફોર્મ',
      'admissions.form.success': 'પ્રવેશ અરજી સફળતાપૂર્વક સબમિટ થઈ ગઈ છે! શાળા વહીવટી વિભાગ ટૂંક સમયમાં તમારો સંપર્ક કરશે.',

      // Faculty Page
      'faculty.title': 'અમારા શિક્ષકોને મળો',
      'faculty.subtitle': 'અમારો સ્ટાફ એક સહાયક, પડકારરૂપ અને આકર્ષક શિક્ષણ વાતાવરણ પૂરું પાડવા માટે કટિબદ્ધ છે.',

      // Student Corner
      'student.title': 'વિદ્યાર્થી વિભાગ',
      'student.timetable': 'દૈનિક સમયપત્રક',
      'student.materials': 'મફત અભ્યાસ સામગ્રી અને નોટ્સ',
      'student.results': 'પરિણામ પોર્ટલ',
      'student.results.subtitle': 'તમારું પરિણામ મેળવવા માટે તમારો રોલ નંબર અથવા બોર્ડ બેઠક ક્રમાંક દાખલ કરો.',
      'student.results.placeholder': 'બેઠક ક્રમાંક દાખલ કરો (દા.ત. G10204)',
      'student.results.btn': 'પરિણામ જુઓ',
      'student.results.error': 'માહિતી મળી નથી. કૃપા કરીને દાખલ કરેલ નંબર ચકાસો.',

      // Gallery Page
      'gallery.title': 'શાળા ગેલેરી',
      'gallery.subtitle': 'અમારા શાળા જીવન, સાંસ્કૃતિક ઉત્સવો, રમતગમતની પ્રવૃત્તિઓ અને વાર્ષિક ઉત્સવોની ઝાંખી.',
      'gallery.all': 'બધી તસવીરો',
      'gallery.campus': 'કેમ્પસ અને સુવિધાઓ',
      'gallery.sports': 'રમતગમત પ્રવૃત્તિઓ',
      'gallery.cultural': 'સાંસ્કૃતિક અને તહેવારો',
      'gallery.annual': 'વાર્ષિક મહોત્સવ અને ફંક્શન',

      // Contact Page
      'contact.title': 'સંપર્ક કરો',
      'contact.info': 'સંપર્ક માહિતી',
      'contact.form': 'સંદેશ મોકલો',
      'contact.name': 'તમારું નામ',
      'contact.email': 'તમારું ઈમેલ',
      'contact.subject': 'વિષય',
      'contact.message': 'સંદેશ',
      'contact.success': 'આભાર! તમારો સંદેશ સફળતાપૂર્વક મોકલવામાં આવ્યો છે.',
      'contact.phone': 'ફોન નંબર',
      'contact.address': 'શાળાનું સરનામું',

      // Admin Dashboard
      'admin.dashboard': 'એડમિન ડેશબોર્ડ',
      'admin.totalStudents': 'કુલ વિદ્યાર્થીઓ',
      'admin.totalTeachers': 'કુલ શિક્ષકો',
      'admin.pendingAdmissions': 'બાકી પ્રવેશ અરજીઓ',
      'admin.activeNotices': 'સક્રિય નોટિસો',
      'admin.enrollmentChart': 'વિદ્યાર્થી નોંધણી પ્રવાહ (૧૯૮૪ - વર્તમાન)',
      'admin.performanceChart': 'શૈક્ષણિક પરિણામ (GSEB ઉત્તીર્ણ %)',
      'admin.quickActions': 'ઝડપી લિંક્સ',

      // Settings Page
      'settings.title': 'સિસ્ટમ સેટિંગ્સ',
      'settings.theme': 'થીમ સેટિંગ્સ',
      'settings.language': 'મૂળભૂત ભાષા',
      'settings.seo': 'SEO ગોઠવણી',
      'settings.maintenance': 'મેન્ટેનન્સ મોડ'
    },
    hi: {
      'school.name': 'श्री हर्षदी हाई स्कूल',
      'school.location': 'वेलवड, पंचमहाल, गुजरात',
      'school.shortLocation': 'वेलवड, गुजरात',
      'school.board': 'GSEB (गुजरात बोर्ड)',
      'school.medium': 'गुजराती माध्यम',
      'school.level': 'माध्यमिक एवं उच्चतर माध्यमिक',
      'school.type': 'सह-शिक्षा',
      'school.established': 'स्थापना वर्ष 1984',

      // Nav Menu
      'nav.home': 'होम',
      'nav.about': 'परिचय',
      'nav.academics': 'पाठ्यक्रम',
      'nav.admissions': 'प्रवेश प्रक्रिया',
      'nav.faculty': 'शिक्षकगण',
      'nav.studentCorner': 'छात्र कोना',
      'nav.gallery': 'गैलरी',
      'nav.news': 'समाचार और परिपत्र',
      'nav.media': 'गैलरी और समाचार',
      'nav.contact': 'संपर्क करें',
      'nav.admin': 'एडमिन पैनल',
      'nav.login': 'एडमिन लॉगिन',
      'nav.logout': 'लॉगआउट',

      // General Buttons / Labels
      'btn.applyNow': 'आवेदन करें',
      'btn.learnMore': 'अधिक जानें',
      'btn.viewAll': 'सभी देखें',
      'btn.submit': 'सबमिट करें',
      'btn.loading': 'प्रक्रिया जारी है...',
      'btn.reset': 'रीसेट करें',
      'btn.back': 'वापस जाएं',
      'btn.approve': 'स्वीकृत करें',
      'btn.reject': 'अस्वीकृत करें',
      'btn.edit': 'संशोधित करें',
      'btn.delete': 'हटाएं',
      'btn.save': 'परिवर्तन सहेजें',
      'btn.add': 'नया जोड़ें',
      'btn.search': 'खोजें',
      'label.actions': 'क्रियाएं',
      'label.status': 'स्थिति',
      'label.date': 'तिथि',

      // Home Page
      'hero.title': '1984 से उज्जवल भविष्य का निर्माण',
      'hero.subtitle': 'श्री हर्षदी हाई स्कूल, वेलवड में GSEB पाठ्यक्रम के अंतर्गत संस्कारों, ज्ञान और उत्कृष्टता द्वारा छात्रों का सशक्तिकरण।',
      'hero.cta': 'प्रवेश प्रारंभ 2026-27',
      'home.intro.title': 'हमारी संस्था में आपका स्वागत है',
      'home.intro.text': 'पंचमहाल के वेलवड के शांत वातावरण में स्थित श्री हर्षदी हाई स्कूल 1984 से गुणवत्तापूर्ण शिक्षा का केंद्र रहा है। गुजराती माध्यम में माध्यमिक और उच्चतर माध्यमिक शिक्षा के लिए समर्पित, हम छात्रों के बौद्धिक विकास, नैतिक चरित्र और सर्वांगीण विकास पर ध्यान केंद्रित करते हैं।',
      'home.principal.title': 'प्राचार्य का संदेश',
      'home.principal.name': 'श्री जे. एम. पटेल (M.Sc., B.Ed.)',
      'home.principal.quote': 'शिक्षा केवल ज्ञान प्राप्त करना नहीं है, बल्कि सम्मान, ईमानदारी और सामाजिक जिम्मेदारी के साथ जीवन जीना सीखना है। श्री हर्षदी हाई स्कूल में आपका स्वागत है, जहां हम कल के नेताओं का निर्माण करते हैं।',
      'home.stats.years': 'वर्षों की विरासत',
      'home.stats.students': 'सक्रिय छात्र',
      'home.stats.teachers': 'विशेषज्ञ शिक्षक',
      'home.stats.results': 'बोर्ड परीक्षा परिणाम दर',
      'home.events.title': 'आगामी कार्यक्रम',
      'home.announcements.title': 'नवीनतम सूचनाएं',

      // About Page
      'about.history.title': 'हमारा इतिहास',
      'about.history.desc': '1984 में स्थापित, श्री हर्षदी हाई स्कूल की स्थापना पंचमहाल के ग्रामीण और अर्ध-शहरी क्षेत्रों के बच्चों को किफायती मूल्य पर उच्च गुणवत्ता वाली गुजराती माध्यम की शिक्षा प्रदान करने के लिए की गई थी। पिछले चार दशकों में, स्कूल ने अपने बुनियादी ढांचे और शैक्षणिक विषयों का विकास किया है, और समाज को विभिन्न क्षेत्रों में उत्कृष्ट स्नातक दिए हैं।',
      'about.philosophy.title': 'शैक्षणिक दर्शन',
      'about.philosophy.desc': 'हमारा दर्शन छात्र-केंद्रित सर्वांगीण विकास पर आधारित है। हम विज्ञान, गणित और भाषाओं के बुनियादी सिद्धांतों को मजबूत करने के साथ-साथ खेलकूद और सांस्कृतिक गतिविधियों के माध्यम से टीम वर्क, अनुशासन और नैतिक मूल्यों के विकास में विश्वास करते हैं।',
      'about.vision.title': 'हमारा दृष्टिकोण',
      'about.vision.desc': 'एक ऐसा शैक्षणिक केंद्र बनना जो जिम्मेदार, रचनात्मक और संवेदनशील नागरिकों का निर्माण करे, जो स्थानीय सांस्कृतिक मूल्यों को बनाए रखते हुए वैश्विक चुनौतियों का सामना करने में सक्षम हों।',
      'about.mission.title': 'हमारा ध्येय',
      'about.mission.desc': 'आधुनिक और सुलभ शिक्षा प्रदान करना, वैज्ञानिक दृष्टिकोण और व्यावहारिक कौशल विकसित करना, बोर्ड के उच्च शैक्षणिक मानकों को बनाए रखना और शारीरिक शिक्षा तथा सह-शैक्षणिक गतिविधियों के माध्यम से सर्वांगीण विकास को बढ़ावा देना।',
      'about.infra.title': 'हमारी सुविधाएं',
      'about.infra.labs': 'विज्ञान और कंप्यूटर प्रयोगशाला',
      'about.infra.labs.desc': 'भौतिकी, रसायन विज्ञान और जीव विज्ञान के प्रयोगात्मक कार्यों के लिए उपकरणों से सुसज्जित प्रयोगशाला, साथ ही इंटरनेट सुविधा के साथ आधुनिक कंप्यूटर लैब।',
      'about.infra.library': 'समृद्ध पुस्तकालय',
      'about.infra.library.desc': 'हजारों पाठ्यपुस्तकों, संदर्भ ग्रंथों, गुजराती साहित्य और शैक्षणिक पत्रिकाओं से समृद्ध पुस्तकालय।',
      'about.infra.playground': 'खेल का मैदान',
      'about.infra.playground.desc': 'क्रिकेट, वॉलीबॉल, कबड्डी, खो-खो और एथलेटिक्स के लिए बड़ा और व्यवस्थित खेल का मैदान।',
      'about.management.title': 'प्रबंधन समिति',

      // Academics Page
      'academics.curriculum.title': 'GSEB पाठ्यक्रम',
      'academics.curriculum.desc': 'हम गुजरात माध्यमिक और उच्चतर माध्यमिक शिक्षा बोर्ड (GSEB) के पाठ्यक्रम का कड़ाई से पालन करते हैं। हमारे वर्गखंडों का शिक्षण और मूल्यांकन राज्य शिक्षा बोर्ड के दिशानिर्देशों के अनुसार ही होता है।',
      'academics.secondary.title': 'माध्यमिक अनुभाग (कक्षा 9 और 10)',
      'academics.secondary.desc': 'मुख्य विषय: गुजराती, सामाजिक विज्ञान, विज्ञान और प्रौद्योगिकी, गणित, अंग्रेजी, संस्कृत और कंप्यूटर परिचय।',
      'academics.academics.higher.title': 'उच्चतर माध्यमिक अनुभाग (कक्षा 11 और 12)',
      'academics.higher.streams': 'हम उच्चतर माध्यमिक स्तर पर दो स्ट्रीम प्रदान करते हैं:',
      'academics.higher.science': 'विज्ञान स्ट्रीम (ग्रुप ए और बी): भौतिकी, रसायन विज्ञान, गणित, जीव विज्ञान, अंग्रेजी, गुजराती और कंप्यूटर।',
      'academics.higher.general': 'सामान्य स्ट्रीम (कॉमर्स/आर्ट्स): बहीखाता, वाणिज्य संगठन, अर्थशास्त्र, एसपी, गुजराती, अंग्रेजी, मनोविज्ञान और समाजशास्त्र।',
      'academics.calendar.title': 'शैक्षणिक कैलेंडर',
      'academics.exams.title': 'परीक्षा प्रणाली',
      'academics.exams.desc': 'हम सत्रांत आंतरिक परीक्षाओं और अंतिम वार्षिक/बोर्ड परीक्षाओं के माध्यम से छात्रों की प्रगति का मूल्यांकन करते हैं। कक्षा 10 और 12 के छात्रों के लिए बोर्ड परीक्षा से पहले पूर्व-तैयारी परीक्षा और साप्ताहिक परीक्षाएं आयोजित की जाती हैं।',

      // Admissions Page
      'admissions.process.title': 'प्रवेश प्रक्रिया',
      'admissions.process.step1': 'नीचे दिया गया ऑनलाइन आवेदन फॉर्म भरें या स्कूल कार्यालय से व्यक्तिगत रूप से संपर्क करें.',
      'admissions.process.step2': 'ऑनलाइन फॉर्म के प्रिंट के साथ आवश्यक दस्तावेज स्कूल कार्यालय में जमा करें.',
      'admissions.process.step3': 'दस्तावेजों का सत्यापन और छात्र तथा अभिभावक के साथ व्यक्तिगत साक्षात्कार.',
      'admissions.process.step4': 'प्रवेश की पुष्टि और नियमों के अनुसार मामूली शुल्क का भुगतान.',
      'admissions.eligibility.title': 'प्रवेश पात्रता',
      'admissions.eligibility.secondary': 'माध्यमिक (कक्षा 9-10): किसी मान्यता प्राप्त बोर्ड से कक्षा 8 उत्तीर्ण होना आवश्यक है.',
      'admissions.eligibility.higher': 'उच्चतर माध्यमिक (कक्षा 11-12): विज्ञान/सामान्य स्ट्रीम के कट-ऑफ मानदंडों के अनुसार कक्षा 10 की अंकतालिका.',
      'admissions.documents.title': 'आवश्यक दस्तावेज',
      'admissions.documents.lc': 'मूल स्थानांतरण प्रमाणपत्र (L.C.)',
      'admissions.documents.marksheet': 'पिछली परीक्षा की अंकतालिका (प्रमाणित प्रति)',
      'admissions.documents.aadhaar': 'छात्र के आधार कार्ड की प्रति',
      'admissions.documents.caste': 'जाति प्रमाण पत्र (आरक्षित श्रेणियों के लिए)',
      'admissions.documents.photo': '3 पासपोर्ट साइज फोटो',
      'admissions.form.title': 'ऑनलाइन प्रवेश फॉर्म',
      'admissions.form.success': 'प्रवेश आवेदन सफलतापूर्वक सबमिट हो गया है! स्कूल प्रशासन जल्द ही आपसे संपर्क करेगा।',

      // Faculty Page
      'faculty.title': 'हमारे शिक्षकों से मिलें',
      'faculty.subtitle': 'हमारा स्टाफ एक सहायक, चुनौतीपूर्ण और आकर्षक शिक्षण वातावरण प्रदान करने के लिए प्रतिबद्ध है।',

      // Student Corner
      'student.title': 'छात्र अनुभाग',
      'student.timetable': 'दैनिक समय सारिणी',
      'student.materials': 'मुफ्त अध्ययन सामग्री और नोट्स',
      'student.results': 'परिणाम पोर्टल',
      'student.results.subtitle': 'अपना परिणाम प्राप्त करने के लिए अपना रोल नंबर या बोर्ड परीक्षा सीट नंबर दर्ज करें।',
      'student.results.placeholder': 'सीट नंबर दर्ज करें (जैसे G10204)',
      'student.results.btn': 'परिणाम देखें',
      'student.results.error': 'कोई रिकॉर्ड नहीं मिला। कृपया अपने नंबर की जांच करें।',

      // Gallery Page
      'gallery.title': 'स्कूल गैलरी',
      'gallery.subtitle': 'हमारे स्कूल जीवन, सांस्कृतिक उत्सवों, खेलकूद गतिविधियों और वार्षिक समारोहों की झलकियां।',
      'gallery.all': 'सभी तस्वीरें',
      'gallery.campus': 'परिसर और सुविधाएं',
      'gallery.sports': 'खेलकूद गतिविधियां',
      'gallery.cultural': 'सांस्कृतिक और त्योहार',
      'gallery.annual': 'वार्षिक महोत्सव और समारोह',

      // Contact Page
      'contact.title': 'संपर्क करें',
      'contact.info': 'संपर्क जानकारी',
      'contact.form': 'संदेश भेजें',
      'contact.name': 'आपका नाम',
      'contact.email': 'आपका ईमेल',
      'contact.subject': 'विषय',
      'contact.message': 'संदेश',
      'contact.success': 'धन्यवाद! आपका संदेश सफलतापूर्वक भेज दिया गया है।',
      'contact.phone': 'फोन नंबर',
      'contact.address': 'स्कूल का पता',

      // Admin Dashboard
      'admin.dashboard': 'एडमिन डैशबोर्ड',
      'admin.totalStudents': 'कुल छात्र',
      'admin.totalTeachers': 'कुल शिक्षक',
      'admin.pendingAdmissions': 'लंबित प्रवेश आवेदन',
      'admin.activeNotices': 'सक्रिय सूचनाएं',
      'admin.enrollmentChart': 'छात्र नामांकन प्रवृत्ति (1984 - वर्तमान)',
      'admin.performanceChart': 'शैक्षणिक परिणाम (जीएसईबी उत्तीर्ण %)',
      'admin.quickActions': 'त्वरित लिंक',

      // Settings Page
      'settings.title': 'सिस्टम सेटिंग्स',
      'settings.theme': 'थीम सेटिंग्स',
      'settings.language': 'डिफ़ॉल्ट भाषा',
      'settings.seo': 'एसईओ कॉन्फ़िगरेशन',
      'settings.maintenance': 'रखरखाव मोड'
    }
  };

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const savedLang = localStorage.getItem('lang') as LangType | null;
      if (savedLang) {
        this.currentLang.set(savedLang);
      }
    }

    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('lang', this.currentLang());
      }
    });
  }

  setLanguage(lang: LangType) {
    this.currentLang.set(lang);
  }

  translate(key: string): string {
    const lang = this.currentLang();
    return this.translations[lang][key] || key;
  }
}
