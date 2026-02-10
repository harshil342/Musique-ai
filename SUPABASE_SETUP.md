# 🔐 Supabase Authentication & Backend Setup

## What is Supabase?

Supabase is a **FREE** open-source alternative to Firebase that provides:
- 🔐 **Authentication** (Email, Google, GitHub, etc.)
- 💾 **PostgreSQL Database** (more powerful than Firebase)
- 📁 **File Storage** (for user uploads, audio files)
- 🔄 **Real-time subscriptions**
- 🚀 **Auto-generated REST APIs**

### Free Tier Includes:
- ✅ 500MB database storage
- ✅ 1GB file storage
- ✅ 50,000 monthly active users
- ✅ Unlimited API requests
- ✅ Social OAuth providers

---

## Step 1: Create Supabase Project

### 1. Sign Up
1. Go to [supabase.com](https://supabase.com)
2. Click **"Start your project"**
3. Sign in with **GitHub** (recommended)

### 2. Create New Project
1. Click **"New Project"**
2. Fill in details:
   - **Name:** `musique-ai`
   - **Database Password:** Create a strong password (save it!)
   - **Region:** Choose closest to your users
   - **Pricing Plan:** Free
3. Click **"Create new project"**
4. Wait 2-3 minutes for setup

### 3. Get Your API Keys
Once project is ready:
1. Go to **Settings** (gear icon) → **API**
2. Copy these values:

```
Project URL: https://xxxxx.supabase.co
anon/public key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
service_role key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... (keep secret!)
```

---

## Step 2: Set Up Database Schema

### Create Users Profile Table

1. Go to **SQL Editor** in Supabase dashboard
2. Click **"New Query"**
3. Paste this SQL:

```sql
-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  username TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read all profiles
CREATE POLICY "Profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

-- Policy: Users can update own profile
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Create function to handle new user
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

4. Click **"Run"**

### Create Tracks Table

```sql
-- Create tracks table for user-generated music
CREATE TABLE tracks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  genre TEXT,
  prompt TEXT,
  audio_url TEXT NOT NULL,
  cover_url TEXT,
  duration TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_public BOOLEAN DEFAULT false
);

-- Enable RLS
ALTER TABLE tracks ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view own tracks
CREATE POLICY "Users can view own tracks"
  ON tracks FOR SELECT
  USING (auth.uid() = user_id OR is_public = true);

-- Policy: Users can insert own tracks
CREATE POLICY "Users can insert own tracks"
  ON tracks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update own tracks
CREATE POLICY "Users can update own tracks"
  ON tracks FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy: Users can delete own tracks
CREATE POLICY "Users can delete own tracks"
  ON tracks FOR DELETE
  USING (auth.uid() = user_id);

-- Create index for faster queries
CREATE INDEX tracks_user_id_idx ON tracks(user_id);
CREATE INDEX tracks_created_at_idx ON tracks(created_at DESC);
```

---

## Step 3: Configure Authentication

### Enable Auth Providers

1. Go to **Authentication** → **Providers**
2. Enable providers you want:

#### Email/Password (Always Enabled)
- Already configured ✅

#### Google OAuth
1. Toggle **Google** ON
2. Follow Supabase instructions to:
   - Create Google OAuth app
   - Add credentials
3. Add redirect URL: `https://your-project.supabase.co/auth/v1/callback`

#### GitHub OAuth
1. Toggle **GitHub** ON
2. Go to GitHub Settings → Developer Settings → OAuth Apps
3. Create new OAuth app:
   - **Homepage URL:** `https://your-app.vercel.app`
   - **Callback URL:** `https://your-project.supabase.co/auth/v1/callback`
4. Copy Client ID and Client Secret to Supabase

---

## Step 4: Install Supabase in Your Project

### 1. Install Dependencies

```powershell
npm install @supabase/supabase-js @supabase/auth-helpers-nextjs
```

### 2. Update Environment Variables

Add to your `.env.local`:

```env
# Existing variables...
SONAUTO_API_KEY_1=your_key
GROQ_API_KEY_1=your_key

# Add Supabase variables
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... (keep secret!)
```

⚠️ **Also add these to Vercel Environment Variables!**

### 3. Create Supabase Client

Create `lib/supabase.ts`:

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types (optional but recommended)
export type Profile = {
  id: string;
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

export type Track = {
  id: string;
  user_id: string;
  title: string;
  genre: string | null;
  prompt: string | null;
  audio_url: string;
  cover_url: string | null;
  duration: string | null;
  created_at: string;
  is_public: boolean;
};
```

---

## Step 5: Implement Authentication

### Create Auth Context

Create `contexts/AuthContext.tsx`:

```typescript
'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithGithub: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName }
      }
    });
    if (error) throw error;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`
      }
    });
    if (error) throw error;
  };

  const signInWithGithub = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`
      }
    });
    if (error) throw error;
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      signIn,
      signUp,
      signOut,
      signInWithGoogle,
      signInWithGithub
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

### Update Root Layout

Update `app/layout.tsx`:

```typescript
import { AuthProvider } from '@/contexts/AuthContext';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
```

### Create Auth Callback Route

Create `app/auth/callback/route.ts`:

```typescript
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');

  if (code) {
    const supabase = createRouteHandlerClient({ cookies });
    await supabase.auth.exchangeCodeForSession(code);
  }

  return NextResponse.redirect(`${requestUrl.origin}/dashboard`);
}
```

---

## Step 6: Update Auth Page

Update `app/auth/page.tsx` to use Supabase:

```typescript
'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { signIn, signUp, signInWithGoogle, signInWithGithub } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await signIn(email, password);
      } else {
        await signUp(email, password, fullName);
      }
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleGithubSignIn = async () => {
    try {
      await signInWithGithub();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    // Your existing auth UI with updated handlers
  );
}
```

---

## Step 7: Save Tracks to Database

Update your music generation to save tracks:

```typescript
// In your music generation function
const saveTrack = async (audioUrl: string, prompt: string) => {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return;

  const { data, error } = await supabase
    .from('tracks')
    .insert({
      user_id: user.id,
      title: `Generated Track ${Date.now()}`,
      genre: 'AI Generated',
      prompt: prompt,
      audio_url: audioUrl,
      duration: '2:00',
      is_public: false
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};
```

---

## Step 8: Deploy to Vercel

### Update Vercel Environment Variables

Add Supabase variables in Vercel:
1. Go to your project in Vercel
2. Settings → Environment Variables
3. Add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

### Redeploy
```powershell
git add .
git commit -m "Added Supabase authentication"
git push
```

Vercel will automatically redeploy with Supabase integrated!

---

## 🎉 You're Done!

Your app now has:
- ✅ User authentication (Email, Google, GitHub)
- ✅ User profiles
- ✅ Database for storing tracks
- ✅ Secure API keys
- ✅ Deployed on Vercel with Supabase

### Next Steps:
- Customize auth UI
- Add user dashboard to view saved tracks
- Implement track sharing
- Add file upload for custom audio
