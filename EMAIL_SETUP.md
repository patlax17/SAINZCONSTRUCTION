# 📧 Email Notification Setup Instructions

## Quick Setup (5 minutes)

### Step 1: Create a Resend Account
1. Go to [resend.com](https://resend.com)
2. Sign up for a free account (no credit card required)
3. Verify your email address

### Step 2: Get Your API Key
1. Log into Resend dashboard
2. Go to **API Keys** section
3. Click **Create API Key**
4. Give it a name like "Sainz Construction Website"
5. Copy the API key (starts with `re_`)

### Step 3: Add API Key to Your Project
1. In your project folder, create a file named `.env.local`
2. Add this line (replace with your actual key):
   ```
   RESEND_API_KEY=re_your_actual_api_key_here
   ```
3. Save the file

### Step 4: Restart Your Dev Server
1. Stop the running server (Ctrl+C in terminal)
2. Start it again: `npm run dev`

### Step 5: Test It!
1. Go to your contact page: http://localhost:3000/contact
2. Fill out the form and submit
3. Check **sainzconstruction1@gmail.com** for the notification email

---

## 📊 What Happens Now

When someone fills out the contact form:
1. ✅ Their info is sent to `/api/lead`
2. ✅ An email is sent to **sainzconstruction1@gmail.com**
3. ✅ The email includes:
   - Client's name, phone, and email
   - Service they need
   - Project details (type, timeline, zip code)
   - Any additional notes they provided

---

## 🎯 Free Tier Limits

Resend's free tier includes:
- **100 emails per day**
- **3,000 emails per month**
- Perfect for a construction business website!

---

## 🔧 Troubleshooting

**Not receiving emails?**
1. Check spam/junk folder
2. Verify `RESEND_API_KEY` is set in `.env.local`
3. Make sure you restarted the dev server after adding the key
4. Check the terminal console for error messages

**Want to use a custom domain?**
- Resend's free tier uses `onboarding@resend.dev` as the sender
- To use `contact@sainzconstruction.com`, you'll need to:
  1. Verify your domain in Resend
  2. Update the `from` field in `/app/api/lead/route.ts`

---

## 📞 Current Contact Info on Site

- **Phone:** (347) 372-7852
- **Email:** sainzconstruction1@gmail.com

These are now displayed throughout the website!
