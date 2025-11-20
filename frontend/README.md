# 📞 Call Center Frontend - React + Vite

## Project Overview

A modern, responsive React-based frontend for the Call Center Data Collection system. Built with **Vite**, **React 18**, **Tailwind CSS**, and **Axios**.

### Key Features

✨ **Separate Upload Modes**
- 📝 **Text-Only Upload**: Submit Bangla transcripts without audio
- 🎵 **Audio-Only Upload**: Submit audio files with auto-generated transcript metadata
- 📊 **Combined View**: Users can choose their preferred submission method

🎨 **Modern Design**
- Beautiful gradient backgrounds and smooth animations
- Responsive grid layouts (mobile, tablet, desktop)
- Real-time upload progress bars
- Intuitive icon-based navigation

🔐 **Secure & User-Friendly**
- Role-based access (Admin/Regular User)
- Clear authentication with demo credentials
- Session management via localStorage
- Error handling with user-friendly messages

📱 **Admin Dashboard**
- View all uploaded records in a filterable table
- Review individual records with modal interface
- Mark records as Pass/Fail with optional notes
- Real-time statistics (Total, Pending, Failed)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Development

```bash
cd frontend
npm install
npm run dev
```

The app will run at `http://localhost:3000`

### Production Build

```bash
npm run build
npm run preview
```

---

## 📂 Project Structure

```
frontend/
├── src/
│   ├── main.jsx           # React entry point
│   ├── App.jsx            # Main app component (all features in one file)
│   └── index.css          # Global styles + Tailwind
├── index.html             # HTML template
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS plugins
├── package.json           # Dependencies
└── .gitignore             # Git ignore rules
```

---

## 🛠️ Technology Stack

| Technology | Purpose |
|-----------|---------|
| **React 18** | UI framework |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Utility-first styling |
| **Axios** | HTTP client |
| **Lucide React** | Icons library |

---

## 🎨 Component Architecture

### Single File App (`App.jsx`)

The app is organized with multiple sub-components for clarity:

```javascript
App (main container)
├── Login (authentication panel)
├── UserDashboard (regular user features)
│   ├── StatsPanel (upload statistics)
│   ├── TextUploadPanel (text submission)
│   └── AudioUploadPanel (audio submission)
├── AdminPanel (admin features)
│   └── ReviewModal (record review interface)
└── Header (logout button)
```

### Key Components

#### 1. **Login Component**
- Username/password authentication
- Error display with icons
- Demo credentials display

#### 2. **UserDashboard Component**
- Tab-based navigation (Stats, Text Upload, Audio Upload)
- Role-based rendering
- Real-time stats refresh

#### 3. **TextUploadPanel Component**
- Textarea for Bangla text input
- Character count display
- Automatic file handling

#### 4. **AudioUploadPanel Component**
- Drag-and-drop file input
- File type validation (WAV, MP3, OGG)
- Real-time progress bar
- Upload size limit (50MB)

#### 5. **AdminPanel Component**
- Summary statistics cards
- Records table with sorting
- Modal-based review interface
- Status update functionality

#### 6. **StatsPanel Component**
- Three statistic cards (Total, Pass, Fail)
- Refresh button
- Real-time data from backend

---

## 🎯 API Integration

All API calls use relative paths (`/api`) and rely on Nginx proxy for routing.

### Endpoints Used

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/auth/login` | User authentication |
| GET | `/api/user/stats` | Get user upload stats |
| POST | `/api/user/upload` | Submit text or audio |
| GET | `/api/admin/records` | Get all records (admin) |
| POST | `/api/admin/check/<id>` | Review/approve record (admin) |

### Request Headers

```javascript
{
  'X-Username': currentUser.username,
  'Content-Type': 'application/json' or 'multipart/form-data'
}
```

---

## 🎨 Styling System

### Tailwind CSS Custom Config

```javascript
colors: {
  primary: '#0066cc',
  secondary: '#00cc99',
  danger: '#ff3333',
  success: '#00cc00',
  warning: '#ffaa00',
}

animations: {
  fadeIn: 'fade in 0.5s ease-in',
  slideUp: 'slide up 0.5s ease-out'
}
```

### Responsive Breakpoints

- **Mobile**: < 640px (default)
- **Tablet**: md (768px)
- **Desktop**: lg (1024px) and above

---

## 🔄 State Management

Uses React hooks for local state:

- `currentUser`: Stores logged-in user info
- `activeTab`: Tab navigation state
- `records`: Admin records list
- `uploadProgress`: File upload progress
- `message`: Temporary notifications

---

## 📦 Building for Docker

The frontend is built in a multi-stage Docker build:

```dockerfile
Stage 1: Build React app with Vite
Stage 2: Serve with Nginx
```

See `Dockerfile.frontend` for details.

---

## 🐛 Debugging

### Local Development

```bash
# Enable debug mode (already enabled in vite.config.js)
npm run dev -- --host 0.0.0.0

# Check API calls in browser DevTools (Network tab)
```

### Common Issues

| Issue | Solution |
|-------|----------|
| CORS errors | Check Nginx proxy configuration |
| Upload fails | Ensure `client_max_body_size` in Nginx is 50M+ |
| Styles not loading | Run `npm install` and check Tailwind config |
| API 401 errors | Check X-Username header is being sent |

---

## 📚 Dependencies

### Production Dependencies
- `react` (18.2.0) - UI library
- `react-dom` (18.2.0) - React DOM rendering
- `axios` (1.6.0) - HTTP client
- `lucide-react` (0.344.0) - Icon library

### Dev Dependencies
- `vite` (5.0.8) - Build tool
- `@vitejs/plugin-react` (4.2.1) - React plugin for Vite
- `tailwindcss` (3.3.6) - CSS framework
- `postcss` (8.4.32) - CSS processing
- `autoprefixer` (10.4.16) - CSS vendor prefixes

---

## 🚀 Deployment

### Docker Compose

The frontend is deployed via Docker Compose as the `frontend` service:

```yaml
frontend:
  build:
    context: .
    dockerfile: Dockerfile.frontend
  restart: always
  ports:
    - "80:80"
  depends_on:
    - backend
```

### Build Command

```bash
docker build -f Dockerfile.frontend -t call-center-frontend .
```

### Run Command

```bash
docker run -p 80:80 call-center-frontend
```

---

## 📝 Notes

- The app is a **Single Page Application (SPA)** - all routing happens in React
- Authentication is session-based via `localStorage` (not production-ready for sensitive apps)
- The backend validates all requests using the `X-Username` header
- Admin users see additional review features automatically

---

## 🔮 Future Enhancements

- [ ] Add JWT token-based authentication
- [ ] Implement Redux/Zustand for complex state
- [ ] Add file preview before upload
- [ ] Export records as CSV/PDF
- [ ] Dark mode toggle
- [ ] Internationalization (i18n)
- [ ] Real-time WebSocket updates

---

## 📄 License

Same as parent project
