# 🏗️ System Architecture Diagram

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        INTERNET / CLIENT                     │
└──────────────────────────┬──────────────────────────────────┘
                           │
                      Port 80 (HTTP)
                           │
                ┌──────────▼──────────┐
                │   NGINX PROXY       │
                │  (Load Balancer)    │
                │                     │
                │ ◾ Serves static    │
                │ ◾ Proxies /api/     │
                └──────────┬──────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
    Port 80            Port :5000        (Internal)
(Static Files)       (API Proxy)         (DNS)
        │                  │                  │
        │                  │                  │
  ┌─────▼─────┐      ┌─────▼──────┐        │
  │   React   │      │   Flask    │        │
  │   App     │      │  Backend   │        │
  │(index.html)      │   (API)    │        │
  │  (JS)     │      │            │        │
  │  (CSS)    │      │ ◾ /login  │        │
  │  (Assets) │      │ ◾ /upload  │        │
  └───────────┘      │ ◾ /stats   │        │
                     │ ◾ /admin   │        │
                     └─────┬──────┘        │
                           │               │
                      Port :3306           │
                      (MySQL)              │
                           │               │
                     ┌─────▼──────┐        │
                     │   MySQL    │◄───────┘
                     │  Database  │   (Internal DNS: db)
                     │            │
                     │ ◾ users    │
                     │ ◾ records  │
                     └────────────┘

                Volumes (Persistent Storage)
                ┌──────────────┐  ┌────────────────┐
                │  db_data/    │  │ audio_uploads/ │
                │ (MySQL)      │  │ (User files)   │
                └──────────────┘  └────────────────┘
```

---

## Docker Compose Services

```
┌─────────────────────────────────────────────────────────────┐
│              Docker Compose (call_center_network)            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────┐  ┌──────────────────┐                 │
│  │  db (MySQL 8.0)  │  │ backend (Flask)  │  ┌────────────┐ │
│  │                  │  │                  │  │ frontend   │ │
│  │ container: db    │  │ container:       │  │ (Nginx)    │ │
│  │ port: 3306       │  │ backend          │  │            │ │
│  │ (internal only)  │  │ port: 5000       │  │ ports:     │ │
│  │                  │  │ (internal only)  │  │ 80:80      │ │
│  │ vol: db_data:/   │  │                  │  │            │ │
│  │ var/lib/mysql    │  │ vol:             │  │ vol:       │ │
│  │                  │  │ audio_uploads:/  │  │ (none)     │ │
│  │ healthcheck: on  │  │ app/audio_...    │  │            │ │
│  │                  │  │ healthcheck: on  │  │ healthchk: │ │
│  │ depends_on: none │  │ depends_on: db   │  │ on         │ │
│  │                  │  │ restart: always  │  │ restart:   │ │
│  │ restart: always  │  │                  │  │ always     │ │
│  └──────────────────┘  └──────────────────┘  └────────────┘ │
│                                                              │
└─────────────────────────────────────────────────────────────┘
         Network Bridge: call_center_network
    DNS Names: db, backend, frontend (internal)
```

---

## Frontend Architecture (React Components)

```
┌──────────────────────────────────┐
│          App.jsx                 │
│   (Main Container Component)     │
├──────────────────────────────────┤
│                                  │
│  ┌─ Not Authenticated ────────┐  │
│  │  LoginComponent             │  │
│  │  ├─ Username input         │  │
│  │  ├─ Password input         │  │
│  │  └─ Login button           │  │
│  └────────────────────────────┘  │
│                                  │
│  ┌─ Authenticated (user) ──────┐ │
│  │  UserDashboard              │ │
│  │  ├─ StatsPanel              │ │
│  │  │  ├─ Total card           │ │
│  │  │  ├─ Pass card            │ │
│  │  │  └─ Fail card            │ │
│  │  │                          │ │
│  │  ├─ TextUploadPanel         │ │
│  │  │  ├─ Textarea             │ │
│  │  │  ├─ Counter              │ │
│  │  │  └─ Upload button        │ │
│  │  │                          │ │
│  │  └─ AudioUploadPanel        │ │
│  │     ├─ File input           │ │
│  │     ├─ Progress bar         │ │
│  │     └─ Upload button        │ │
│  └────────────────────────────┘  │
│                                  │
│  ┌─ Authenticated (admin) ─────┐ │
│  │  AdminPanel                 │ │
│  │  ├─ Stats cards (3x)       │ │
│  │  ├─ Records table          │ │
│  │  │  ├─ ID column           │ │
│  │  │  ├─ Uploader col        │ │
│  │  │  ├─ Snippet col         │ │
│  │  │  ├─ Status col          │ │
│  │  │  ├─ Time col            │ │
│  │  │  └─ Review btn          │ │
│  │  │                         │ │
│  │  └─ ReviewModal            │ │
│  │     ├─ Status radio (P/F)  │ │
│  │     ├─ Reason textarea     │ │
│  │     └─ Submit btn          │ │
│  └────────────────────────────┘  │
│                                  │
└──────────────────────────────────┘
```

---

## Backend API Request Flow

```
Frontend (React)
    │
    │ POST /api/auth/login
    │ Body: { username, password }
    │
    ▼
Nginx (Proxy)
    │
    │ proxy_pass http://backend:5000/api/
    │
    ▼
Flask App (app.py)
    │
    ├─ @app.route('/api/auth/login')
    │   │
    │   ├─ Get JSON body
    │   ├─ Query users table
    │   ├─ Check password hash
    │   │
    │   └─ Return { username, role, user_id }
    │
    │ POST /api/user/upload
    │ Headers: X-Username
    │ Body: FormData { audio_data, bangla_transcript }
    │
    ├─ @app.route('/api/user/upload')
    │   │
    │   ├─ Get user from header
    │   ├─ Validate file type
    │   ├─ Save file to disk
    │   ├─ Insert record to DB
    │   │
    │   └─ Return { record_id }
    │
    │ GET /api/admin/records
    │ Headers: X-Username
    │
    ├─ @app.route('/api/admin/records')
    │   │
    │   ├─ Verify admin role
    │   ├─ Query all records
    │   │
    │   └─ Return [ records ]
    │
    │ POST /api/admin/check/<id>
    │ Headers: X-Username
    │ Body: { status, fail_reason }
    │
    └─ @app.route('/api/admin/check/<id>')
        │
        ├─ Verify admin role
        ├─ Get record by ID
        ├─ Update status
        ├─ Save admin info
        │
        └─ Return { msg }

Database (MySQL)
    │
    ├─ users table
    │   ├─ user_id (PK)
    │   ├─ username
    │   ├─ password_hash
    │   ├─ role
    │   └─ created_at
    │
    └─ audio_records table
        ├─ record_id (PK)
        ├─ user_id (FK)
        ├─ audio_file_path
        ├─ bangla_transcript
        ├─ upload_timestamp
        ├─ status
        ├─ admin_checked_by
        └─ fail_reason
```

---

## File Upload Flow

```
User Browser
    │
    │ [File Input Dialog]
    │
    ▼
Select Audio File
    │ (WAV/MP3/OGG)
    │
    ▼
JavaScript (React)
    │
    ├─ Validate file type
    ├─ Create FormData
    └─ Submit to /api/user/upload
    │
    ▼
Axios (HTTP Client)
    │
    ├─ Add X-Username header
    ├─ Show progress bar
    │ (onUploadProgress)
    │
    ▼
Nginx Proxy
    │
    │ proxy_pass http://backend:5000/api/user/upload
    │
    ▼
Flask Backend
    │
    ├─ Extract file from request
    ├─ Validate file extension
    ├─ Generate unique filename
    │ {user_id}_{random}_{filename}
    │
    ▼
Save File
    │
    ├─ Write to /app/audio_uploads/
    │ (Docker volume mount)
    │
    ▼
Database Insert
    │
    ├─ Create AudioRecord object
    ├─ user_id = current user
    ├─ audio_file_path = filename
    ├─ bangla_transcript = from form
    ├─ status = 'pass'
    ├─ Commit to MySQL
    │
    ▼
Return Response
    │
    ├─ record_id = generated ID
    ├─ msg = "Upload successful"
    │
    ▼
Frontend Receives
    │
    ├─ Hide progress bar
    ├─ Show success message
    ├─ Reset form
    ├─ Refresh stats
    │
    ▼
User Sees
    │
    └─ "✅ Upload successful! Record #123"
```

---

## Data Persistence Model

```
┌─────────────────────────────────────┐
│      Docker Container Volume        │
├─────────────────────────────────────┤
│                                     │
│  db_data/ (MySQL Data)             │
│  ├─ ib_logfile0                    │
│  ├─ ib_logfile1                    │
│  ├─ ibdata1                        │
│  └─ call_center_data_db/           │
│     ├─ users.ibd                   │
│     ├─ users.frm                   │
│     ├─ audio_records.ibd           │
│     └─ audio_records.frm           │
│                                     │
│  Persists: ✅                       │
│  - After container restart         │
│  - After host reboot               │
│  - Until volume deleted            │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  audio_uploads/ (User Files)       │
│  ├─ 1_abc123def_meeting.mp3        │
│  ├─ 2_xyz789abc_call.wav           │
│  ├─ 3_def456xyz_audio.ogg          │
│  └─ ...                            │
│                                     │
│  Persists: ✅                       │
│  - After container restart         │
│  - After host reboot               │
│  - Until volume deleted            │
│                                     │
└─────────────────────────────────────┘

All data survives container lifecycle!
```

---

## Authentication & Authorization Flow

```
User Visits App
    │
    ▼
Frontend (React)
    │
    ├─ Check localStorage['username']
    │
    └─ If empty → Show Login Panel
        │
        ▼
    User Enters Credentials
        │
        ├─ username: "superadmin"
        └─ password: "****"
        │
        ▼
    POST /api/auth/login
        │
        ▼
    Backend (Flask)
        │
        ├─ Query: SELECT * FROM users 
        │         WHERE username = 'superadmin'
        │
        ├─ Hash check: 
        │   check_password_hash(
        │     db.password_hash,
        │     submitted_password
        │   )
        │
        └─ If match:
            │
            ▼
        Return JSON:
            {
              "username": "superadmin",
              "role": "admin",
              "user_id": 1
            }
            │
            ▼
        Frontend
            │
            ├─ Save to localStorage
            ├─ Store in currentUser state
            ├─ Show AdminPanel
            │
            ▼
        On Every API Call
            │
            └─ Add header: X-Username: superadmin
                │
                ▼
            Backend validates:
                │
                ├─ Extract header
                ├─ Query DB: SELECT * FROM users 
                │           WHERE username = 'superadmin'
                ├─ Check role
                │
                └─ If admin → Allow
                   Else → Return 403 Forbidden

Logout
    │
    ├─ Remove localStorage['username']
    ├─ Clear currentUser state
    ├─ Show Login Panel
    │
    └─ Session ends
```

---

## Deployment Lifecycle

```
┌──────────────────────┐
│  Development Mode    │
├──────────────────────┤
│ npm run dev          │
│ python app.py        │
│ No Docker            │
│ Hot reload enabled   │
│ Easy debugging       │
└──────────────────────┘
         │
         │ docker-compose build
         ▼
┌──────────────────────┐
│ Build Docker Images  │
├──────────────────────┤
│ ├─ Build backend:    │
│ │  Dockerfile.backend│
│ │  → backend:latest  │
│ │                    │
│ ├─ Build frontend:   │
│ │  Dockerfile.frontend
│ │  → frontend:latest │
│ │                    │
│ └─ Build db:         │
│    mysql:8.0 (pull)  │
└──────────────────────┘
         │
         │ docker-compose up
         ▼
┌──────────────────────┐
│ Run Production       │
├──────────────────────┤
│ ├─ Start DB         │
│ ├─ Start Backend    │
│ ├─ Start Frontend   │
│ ├─ Check health     │
│ └─ Ready for users! │
└──────────────────────┘
         │
         │ Open http://localhost
         ▼
┌──────────────────────┐
│ User Access          │
├──────────────────────┤
│ ├─ Login             │
│ ├─ Upload            │
│ ├─ Admin Review      │
│ └─ Success!          │
└──────────────────────┘
```

---

## Data Model Relationships

```
users (1)
    │ └─ has many ─────┐
    │                  │
    │                audio_records (Many)
    │                  │
    │    ┌─────────────┴─────────────┐
    │    │                           │
    │ user_id (FK)          admin_checked_by (FK)
    │    │                           │
    └────┴───────────────────────────┘


users Table
┌────────┬──────────┬───────────────┬───────┬───────────┐
│user_id │ username │password_hash  │ role  │created_at │
├────────┼──────────┼───────────────┼───────┼───────────┤
│   1    │superadmin│scrypt...     │admin  │2025-11-20 │
│   2    │tester_u1 │scrypt...     │regular│2025-11-20 │
│   3    │john_doe  │scrypt...     │regular│2025-11-20 │
└────────┴──────────┴───────────────┴───────┴───────────┘
            ▲                                      
            │ (1-to-Many relationship)
            │
audio_records Table
┌─────────┬────────┬──────────────┬──────────────┬─────────────┬──────────────┬─────────────┬──────────┐
│record_id│user_id │audio_file    │bangla_trans  │upload_ts    │status        │admin_by(FK) │reason    │
├─────────┼────────┼──────────────┼──────────────┼─────────────┼──────────────┼─────────────┼──────────┤
│    1    │   2    │1_abc...mp3   │আমি ভাত খাই  │2025-11-20..│pass          │   NULL      │ NULL     │
│    2    │   3    │3_xyz...wav   │হ্যালো বিশ্ব │2025-11-20..│fail          │     1       │too short │
│    3    │   2    │2_def...ogg   │নমস্কার সবাই │2025-11-20..│pass          │   NULL      │ NULL     │
└─────────┴────────┴──────────────┴──────────────┴─────────────┴──────────────┴─────────────┴──────────┘
            ▲                                                          ▲
            │                                                          │
            └──────────── Foreign Key Relationships ──────────────────┘
```

---

## Network Connectivity Map

```
┌─────────────────────────────────────┐
│    Docker Bridge Network             │
│   (call_center_network)              │
├─────────────────────────────────────┤
│                                     │
│  Frontend Container                 │
│  ├─ Hostname: frontend             │
│  ├─ IP: 172.19.0.3                 │
│  ├─ Port: 80 (exposed to host)     │
│  ├─ Services:                       │
│  │  └─ Nginx (listens on 0.0.0.0)  │
│  └─ Can reach:                      │
│     ├─ backend:5000 ✅             │
│     └─ db:3306 ❌ (blocked)         │
│                                     │
│  Backend Container                  │
│  ├─ Hostname: backend              │
│  ├─ IP: 172.19.0.2                 │
│  ├─ Port: 5000 (internal)          │
│  ├─ Services:                       │
│  │  └─ Flask (listens on 0.0.0.0)  │
│  └─ Can reach:                      │
│     ├─ frontend ✅ (but doesn't)   │
│     └─ db:3306 ✅                  │
│                                     │
│  Database Container                 │
│  ├─ Hostname: db                   │
│  ├─ IP: 172.19.0.4                 │
│  ├─ Port: 3306 (internal)          │
│  ├─ Services:                       │
│  │  └─ MySQL                        │
│  └─ Can reach:                      │
│     └─ backend ❌ (doesn't connect) │
│                                     │
└─────────────────────────────────────┘

External Users:
    │
    └─ Can reach: frontend:80 ✅
    └─ Cannot reach: backend, db ❌
```

---

**This architecture provides:**
- ✅ **Isolation**: Services isolated from each other
- ✅ **Security**: Only frontend exposed
- ✅ **Scalability**: Easy to add more backends
- ✅ **Persistence**: Data survives restarts
- ✅ **Monitoring**: Health checks for each service
