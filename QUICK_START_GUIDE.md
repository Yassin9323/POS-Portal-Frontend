# 🚀 **QUICK START GUIDE - POS Portal Angular**

---

## ⚡ **FASTEST WAY TO RUN**

### **Option 1: Double-click Batch File (Windows)**
```
📁 E:\github\POS-Portal-Angular\pos-portal\
   └─ start.bat  ← Double-click this!
```

### **Option 2: PowerShell Script**
```powershell
cd E:\github\POS-Portal-Angular\pos-portal
.\start.ps1
```

### **Option 3: Manual Commands**
```bash
cd E:\github\POS-Portal-Angular\pos-portal
npm install
npx ng serve --open
```

---

## 🌐 **ACCESS THE APP**

Once the server starts, your browser will automatically open to:

```
http://localhost:4200
```

Or manually open: **http://localhost:4200**

---

## 📱 **AVAILABLE PAGES**

| Route | Description |
|-------|-------------|
| `/dashboard` | Main EOD Dashboard |
| `/batches/active` | Active Batches |
| `/batches/closed` | Closed Batches |
| `/batches/failed` | Failed Batches |
| `/batches/total` | All Batches |
| `/reports/technical-errors` | J2 Technical Errors |
| `/reports/non-reconciled` | J3 Non-Reconciled |
| `/reports/reporting` | Reports Overview |
| `/merchants/total` | All Merchants |
| `/terminals/total` | All Terminals |
| `/tracking/batch-tracking` | Batch Search & Tracking |
| `/tracking/batch-transactions` | Transaction Details |
| `/transactions/batch-upload` | 1304 Batch Upload |
| `/transactions/offline-upload` | 1304 Offline Upload |

---

## 🛠️ **COMMON COMMANDS**

### **Development:**
```bash
# Start dev server
npx ng serve

# Start and open browser
npx ng serve --open

# Run on different port
npx ng serve --port 4300
```

### **Build for Production:**
```bash
# Production build
npx ng build --configuration production

# Or use batch file
BUILD.bat
```

### **Other:**
```bash
# Install dependencies
npm install

# Check for errors
npx ng lint

# Run tests
npx ng test
```

---

## 🔧 **TROUBLESHOOTING**

### **❌ "ng is not recognized"**
**Solution:** Use `npx ng` instead of `ng`
```bash
npx ng serve --open
```

### **❌ Port 4200 already in use**
**Solution:** Run on different port
```bash
npx ng serve --port 4300
```

### **❌ Module not found errors**
**Solution:** Reinstall dependencies
```bash
npm install
```

### **❌ Browser doesn't open**
**Solution:** Manually open http://localhost:4200

---

## 📦 **PROJECT STRUCTURE**

```
pos-portal/
├── src/
│   ├── app/
│   │   ├── features/        # All page components
│   │   ├── core/            # Services & interceptors
│   │   ├── models/          # TypeScript interfaces
│   │   └── app.routes.ts    # Route configuration
│   ├── assets/
│   │   └── i18n/            # Translations (EN/FR)
│   ├── environments/        # Config (dev/prod)
│   └── styles.scss          # Global styles
├── start.bat                # Quick start (Windows)
├── start.ps1                # Quick start (PowerShell)
└── BUILD.bat                # Production build
```

---

## 🎯 **API CONFIGURATION**

Edit API URL in environment files:

**Development:** `src/environments/environment.ts`
```typescript
apiUrl: 'https://localhost:7062/api/eod'
```

**Production:** `src/environments/environment.prod.ts`
```typescript
apiUrl: 'https://api.paysky.com/api/eod'
```

---

## ✅ **FEATURES INCLUDED**

✅ Search & filtering on all pages  
✅ Pagination for large datasets  
✅ CSV export functionality  
✅ Loading states & error handling  
✅ Responsive design (mobile-friendly)  
✅ Professional Paysky-themed UI  
✅ Multi-language support (EN/FR)  
✅ Type-safe with TypeScript  
✅ Clean, maintainable code  

---

## 🎉 **YOU'RE READY!**

Just run:
```bash
npx ng serve --open
```

**Happy Coding! 🚀**

