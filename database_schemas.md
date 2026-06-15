# Database Schema Suggestions

For production hosting, we recommend either a **Relational SQL Database** (e.g., PostgreSQL/MySQL) or a **Document-based NoSQL Database** (e.g., MongoDB). Below are detailed schemas for both options.

---

## 1. Relational SQL Schema (PostgreSQL / MySQL)

This schema uses traditional normalized tables with foreign keys.

### Users (Authentication)
```sql
CREATE TABLE users (
    id VARCHAR(50) PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'admin', -- 'admin', 'editor', 'teacher'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Students
```sql
CREATE TABLE students (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    name_gu VARCHAR(100) NOT NULL,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    class_name VARCHAR(20) NOT NULL, -- e.g., '10', '12-Science'
    section VARCHAR(10) NOT NULL,    -- e.g., 'A', 'B'
    gender VARCHAR(10) CHECK (gender IN ('Male', 'Female', 'Other')),
    dob DATE NOT NULL,
    parent_name VARCHAR(100) NOT NULL,
    parent_name_gu VARCHAR(100) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    email VARCHAR(100),
    address TEXT NOT NULL,
    address_gu TEXT NOT NULL,
    admission_date DATE NOT NULL,
    status VARCHAR(10) CHECK (status IN ('Active', 'Inactive')) DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Teachers
```sql
CREATE TABLE teachers (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    name_gu VARCHAR(100) NOT NULL,
    qualification VARCHAR(100) NOT NULL,
    qualification_gu VARCHAR(100) NOT NULL,
    department VARCHAR(50) NOT NULL,    -- 'Languages', 'Science & Mathematics'
    department_gu VARCHAR(50) NOT NULL,
    designation VARCHAR(50) NOT NULL,
    designation_gu VARCHAR(50) NOT NULL,
    experience_years INT NOT NULL,
    phone VARCHAR(15) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    join_date DATE NOT NULL,
    status VARCHAR(10) CHECK (status IN ('Active', 'Inactive')) DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Admission Requests
```sql
CREATE TABLE admission_requests (
    id VARCHAR(50) PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    student_name_gu VARCHAR(100) NOT NULL,
    class_name VARCHAR(20) NOT NULL,
    dob DATE NOT NULL,
    gender VARCHAR(10) CHECK (gender IN ('Male', 'Female', 'Other')),
    parent_name VARCHAR(100) NOT NULL,
    parent_name_gu VARCHAR(100) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    email VARCHAR(100),
    address TEXT NOT NULL,
    address_gu TEXT NOT NULL,
    previous_school VARCHAR(150),
    previous_school_gu VARCHAR(150),
    percentage DECIMAL(5,2),
    documents_uploaded JSON,          -- Array of strings: ["Marksheet", "Aadhaar"]
    submitted_date DATE NOT NULL,
    status VARCHAR(15) CHECK (status IN ('Pending', 'Approved', 'Rejected')) DEFAULT 'Pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Student Results
```sql
CREATE TABLE student_results (
    id VARCHAR(50) PRIMARY KEY,
    student_id VARCHAR(50) REFERENCES students(id) ON DELETE CASCADE,
    roll_number VARCHAR(20) NOT NULL,
    class_name VARCHAR(20) NOT NULL,
    exam_name VARCHAR(50) NOT NULL,     -- 'First Terminal', 'Annual Board'
    exam_name_gu VARCHAR(50) NOT NULL,
    academic_year VARCHAR(15) NOT NULL, -- '2025-26'
    total_marks INT NOT NULL,
    obtained_total INT NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    grade VARCHAR(5) NOT NULL,
    result_status VARCHAR(10) CHECK (result_status IN ('Pass', 'Fail')) NOT NULL,
    published_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE subject_marks (
    id SERIAL PRIMARY KEY,
    result_id VARCHAR(50) REFERENCES student_results(id) ON DELETE CASCADE,
    subject_name VARCHAR(50) NOT NULL,
    subject_name_gu VARCHAR(50) NOT NULL,
    max_marks INT NOT NULL,
    obtained_marks INT NOT NULL
);
```

### Notices
```sql
CREATE TABLE notices (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    title_gu VARCHAR(150) NOT NULL,
    content TEXT NOT NULL,
    content_gu TEXT NOT NULL,
    category VARCHAR(20) NOT NULL,      -- 'Examination', 'Sports', etc.
    category_gu VARCHAR(20) NOT NULL,
    target_audience VARCHAR(20) NOT NULL,-- 'All', 'Students', 'Teachers'
    is_important BOOLEAN DEFAULT FALSE,
    publish_date DATE NOT NULL,
    attachment_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Events
```sql
CREATE TABLE events (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    title_gu VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    description_gu TEXT NOT NULL,
    start_date TIMESTAMP NOT NULL,
    end_date TIMESTAMP,
    location VARCHAR(100) NOT NULL,
    location_gu VARCHAR(100) NOT NULL,
    category VARCHAR(20) NOT NULL,      -- 'Academic', 'Holiday', 'Sports'
    category_gu VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 2. NoSQL Document Schema (MongoDB / Mongoose)

This schema embeds sub-documents for direct document queries.

### Students Collection
```json
{
  "_id": "ObjectId",
  "name": "Aarav Rajeshbhai Patel",
  "nameGu": "આરવ રાજેશભાઈ પટેલ",
  "rollNumber": "G10201",
  "className": "10",
  "section": "A",
  "gender": "Male",
  "dob": "2011-04-12T00:00:00.000Z",
  "parentName": "Rajeshbhai Patel",
  "parentNameGu": "રાજેશભાઈ પટેલ",
  "phone": "9876543210",
  "email": "aarav.patel@gmail.com",
  "address": "Main Street, Velvad, Panchmahal",
  "addressGu": "મુખ્ય બજાર, વેલવડ, પંચમહાલ",
  "admissionDate": "2020-06-15T00:00:00.000Z",
  "status": "Active"
}
```

### Results Collection
```json
{
  "_id": "ObjectId",
  "studentId": "ObjectIdRef(Students)",
  "rollNumber": "G10201",
  "className": "10",
  "examName": "First Terminal",
  "examNameGu": "પ્રથમ સત્રાંત પરીક્ષા",
  "academicYear": "2025-26",
  "subjects": [
    { "subjectName": "Gujarati", "subjectNameGu": "ગુજરાતી", "maxMarks": 100, "obtainedMarks": 82 },
    { "subjectName": "Social Science", "subjectNameGu": "સામાજિક વિજ્ઞાન", "maxMarks": 100, "obtainedMarks": 88 },
    { "subjectName": "Science", "subjectNameGu": "વિજ્ઞાન", "maxMarks": 100, "obtainedMarks": 91 },
    { "subjectName": "Mathematics", "subjectNameGu": "ગણિત", "maxMarks": 100, "obtainedMarks": 95 }
  ],
  "totalMarks": 400,
  "obtainedTotal": 356,
  "percentage": 89.00,
  "grade": "A",
  "resultStatus": "Pass",
  "publishedDate": "2025-10-25T00:00:00.000Z"
}
```
