# Quick Deploy to Render - 5 Steps

## ✅ What's Already Done
- ✅ Git repository initialized
- ✅ Render configuration file created (`render.yaml`)
- ✅ PostgreSQL schema prepared
- ✅ Build scripts configured
- ✅ All code committed

## 🚀 Deploy in 5 Steps

### Step 1: Push to GitHub
```bash
# Create a new repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/freight-crm.git
git branch -M main
git push -u origin main
```

### Step 2: Sign Up on Render
- Go to [render.com](https://render.com)
- Sign up with GitHub (easiest)

### Step 3: Create PostgreSQL Database
1. Click **"New +"** → **"PostgreSQL"**
2. Name: `freight-crm-db`
3. Plan: **Free**
4. Click **"Create Database"**
5. **Copy the Internal Database URL** (starts with `postgresql://`)

### Step 4: Deploy Web Service
1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repo: `freight-crm`
3. Settings:
   - **Name**: `freight-crm`
   - **Build Command**: `npm install && npx prisma generate && npm run build`
   - **Start Command**: `npm start`
4. **Environment Variables**:
   - `DATABASE_URL` = (paste the PostgreSQL URL from Step 3)
   - `NODE_ENV` = `production`
5. Click **"Create Web Service"**

### Step 5: Switch to PostgreSQL Schema
After first deployment, update the schema:

**Option A: Use the script** (recommended):
```bash
npm run prepare:render
git add prisma/schema.prisma
git commit -m "Switch to PostgreSQL"
git push
```

**Option B: Manual**:
1. Copy `prisma/schema.postgresql.prisma` content
2. Replace `prisma/schema.prisma` content
3. Change `provider = "sqlite"` to `provider = "postgresql"`
4. Commit and push

Then in Render dashboard → Your service → **Shell**:
```bash
npx prisma db push
npx prisma db seed
```

## 🎉 Done!

Your app will be live at: `https://freight-crm.onrender.com`

**Full instructions**: See `RENDER_DEPLOYMENT.md` for detailed steps.

---

**Need help?** Check the troubleshooting section in `RENDER_DEPLOYMENT.md`

