# Deploy to Render - Step by Step Guide

## Prerequisites
- GitHub account
- Render account (free at [render.com](https://render.com))

## Step 1: Push Code to GitHub

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Freight CRM"
   ```

2. **Create a GitHub repository**:
   - Go to [github.com](https://github.com)
   - Click "New repository"
   - Name it: `freight-crm` (or any name you prefer)
   - Don't initialize with README
   - Click "Create repository"

3. **Push your code**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/freight-crm.git
   git branch -M main
   git push -u origin main
   ```
   (Replace `YOUR_USERNAME` with your GitHub username)

## Step 2: Deploy on Render

### A. Create PostgreSQL Database

1. Go to [render.com](https://render.com) and sign up/login
2. Click **"New +"** → **"PostgreSQL"**
3. Configure:
   - **Name**: `freight-crm-db`
   - **Database**: `freight_crm`
   - **User**: `freight_crm_user`
   - **Region**: Choose closest to you
   - **Plan**: Free (or paid if you prefer)
4. Click **"Create Database"**
5. **Copy the Internal Database URL** (you'll need this)

### B. Deploy Web Service

1. In Render dashboard, click **"New +"** → **"Web Service"**
2. Connect your GitHub account (if not already connected)
3. Select your `freight-crm` repository
4. Configure the service:
   - **Name**: `freight-crm`
   - **Region**: Same as database
   - **Branch**: `main`
   - **Root Directory**: (leave empty)
   - **Environment**: `Node`
   - **Build Command**: `npm install && npx prisma generate && npm run build`
   - **Start Command**: `npm start`
5. Click **"Advanced"** and add Environment Variables:
   - **Key**: `DATABASE_URL`
   - **Value**: Paste the PostgreSQL connection string from Step 2A
   - **Key**: `NODE_ENV`
   - **Value**: `production`
6. Click **"Create Web Service"**

### C. Update Prisma Schema for PostgreSQL

After the first deployment attempt, you'll need to update the schema:

1. In your local project, copy `prisma/schema.postgresql.prisma` to `prisma/schema.prisma`
2. Or manually change `provider = "sqlite"` to `provider = "postgresql"` in `prisma/schema.prisma`
3. Commit and push:
   ```bash
   git add prisma/schema.prisma
   git commit -m "Switch to PostgreSQL for Render"
   git push
   ```

### D. Run Database Migrations

1. In Render dashboard, go to your web service
2. Click **"Shell"** tab
3. Run:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

## Step 3: Verify Deployment

1. Wait for deployment to complete (5-10 minutes)
2. Your app will be available at: `https://freight-crm.onrender.com` (or your custom domain)
3. Test the app:
   - Add a carrier
   - Add contacts
   - Verify all features work

## Troubleshooting

### Build Fails
- Check build logs in Render dashboard
- Ensure `DATABASE_URL` is set correctly
- Verify Prisma schema uses `postgresql` provider

### Database Connection Issues
- Verify `DATABASE_URL` environment variable
- Check database is running in Render dashboard
- Ensure you're using the Internal Database URL (not External)

### App Crashes
- Check logs in Render dashboard
- Verify all environment variables are set
- Ensure database migrations ran successfully

## Environment Variables Summary

Make sure these are set in Render:
- `DATABASE_URL` - PostgreSQL connection string
- `NODE_ENV` - `production`

## After Deployment

Your app will be live at: `https://your-app-name.onrender.com`

**Note**: Free tier on Render spins down after 15 minutes of inactivity. First request after spin-down may take 30-60 seconds.

## Custom Domain (Optional)

1. In Render dashboard → Your service → Settings
2. Add your custom domain
3. Follow DNS configuration instructions

---

**Ready to deploy?** Follow the steps above and your CRM will be live!

