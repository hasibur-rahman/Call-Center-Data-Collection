# ⚡ Quick Start - React Frontend

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

**Output:**
```
VITE v5.0.8  ready in X ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

### Step 3: Open in Browser
Go to `http://localhost:3000` and you're done! ✅

---

## 📝 What You Can Do

### Regular User
1. Login with `superadmin` or `tester_user1`
2. View your upload statistics
3. Upload just text (Bangla transcript)
4. Upload just audio (WAV/MP3/OGG)

### Admin User
1. Login with `superadmin` (admin role)
2. See all uploaded records
3. Review each record
4. Mark as Pass or Fail with reason

---

## 🐳 Docker Deployment

```bash
# Build and run all services
docker-compose up

# Frontend at: http://localhost
# Backend at: http://localhost/api
# MySQL at: localhost:3306 (internal)
```

---

## 📦 Production Build

```bash
npm run build     # Creates dist/ folder
npm run preview   # Test production build locally
```

---

## 🎨 UI Highlights

- **Modern Design**: Gradient backgrounds, smooth animations
- **Responsive**: Works on mobile, tablet, desktop
- **Real-time Feedback**: Upload progress, error messages
- **Separated Uploads**: Choose text-only or audio-only
- **Admin Dashboard**: Review all submissions

---

## 🤔 Common Questions

### Q: How do I stop the dev server?
A: Press `Ctrl+C` in the terminal

### Q: Where are my changes saved?
A: Vite has Hot Module Replacement (HMR) - changes show instantly!

### Q: Can I use this in production?
A: Yes! Run `npm run build` and deploy the `dist/` folder

### Q: What if I get CORS errors?
A: Make sure backend is running and Nginx proxy is configured

### Q: How do I upload files?
A: Choose "Upload Audio Only" or "Upload Text Only" tabs

### Q: Can I see the API calls?
A: Open DevTools (F12) → Network tab → check requests

---

## 🔧 Troubleshooting

### Port 3000 already in use?
```bash
npm run dev -- --port 3001
```

### Dependencies won't install?
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Styles look broken?
```bash
# Make sure Tailwind is processing
npm run dev
# Check browser console for errors (F12)
```

### API calls failing?
```
Backend must be running!
Check docker-compose status: docker-compose ps
```

---

## 📂 File Structure

```
frontend/
├── src/
│   ├── App.jsx          ← All components here
│   ├── main.jsx         ← React entry point
│   └── index.css        ← Tailwind styles
├── package.json         ← Dependencies
├── vite.config.js       ← Vite config
└── index.html           ← HTML template
```

---

## 🎯 Next Steps

1. ✅ Install: `npm install`
2. ✅ Run: `npm run dev`
3. ✅ Login: Use demo credentials
4. ✅ Test: Upload text and audio
5. ✅ Build: `npm run build`
6. ✅ Deploy: `docker-compose up`

---

## 💬 Need Help?

- Check `frontend/README.md` for full documentation
- Read `FRONTEND_REFACTOR.md` for detailed changes
- Check browser console (F12) for errors
- Review backend logs: `docker-compose logs backend`

---

**Happy Coding! 🎉**
