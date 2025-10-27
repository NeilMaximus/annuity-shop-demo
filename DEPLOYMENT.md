# How to View Your Annuity Shop Application

Since you're using Claude Code remotely, here are the easiest ways to view your application:

## Option 1: Deploy to Vercel (EASIEST - Takes 2 minutes)

1. **Clone/Pull your GitHub repo to your local machine**
   ```bash
   git clone https://github.com/NeilMaximus/annuity-shop-demo.git
   cd annuity-shop-demo
   git checkout claude/setup-shadcn-ui-011CUXitujYM6GZeLdJGJpjM
   ```

2. **Install Vercel CLI on your local machine**
   ```bash
   npm install -g vercel
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   - Follow the prompts (just press Enter for defaults)
   - You'll get a live URL in seconds!

## Option 2: Run Locally on Your Machine

1. **Clone/Pull the repo**
   ```bash
   git clone https://github.com/NeilMaximus/annuity-shop-demo.git
   cd annuity-shop-demo
   git checkout claude/setup-shadcn-ui-011CUXitujYM6GZeLdJGJpjM
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the dev server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Go to: http://localhost:3000

## Option 3: Deploy to Netlify (Also Easy)

1. Go to https://app.netlify.com/
2. Click "Add new site" → "Import an existing project"
3. Connect your GitHub repo
4. Select the branch: `claude/setup-shadcn-ui-011CUXitujYM6GZeLdJGJpjM`
5. Deploy! (Netlify auto-detects Next.js)

## What You'll See

Your application features:
- 4 life annuity product cards (CPI-Linked, Fixed Escalation, With-Profit, Level)
- Interactive toggle switches to enable/disable products
- Expandable configuration panels with sliders and inputs
- Tab navigation for different configuration sections
- Clean shadcn/ui styling
- Save bar at the bottom

The application is fully functional and ready to use!
