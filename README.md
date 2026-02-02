# HUMANVERSE - Talk to AI that feels human

A production-ready AI persona conversation platform with 14 distinct personas, each with unique personalities, speaking styles, and boundaries.

## Features

- 🤖 **14 Unique Personas**: From calm listeners to sarcastic companions, career mentors to cultural guides
- 💾 **Memory System**: Conversations are saved and remembered across sessions
- 🔐 **Supabase Authentication**: Email/password authentication with Row Level Security
- 🎨 **Modern UI**: Warm, human-centered design with WhatsApp-style chat interface
- 🧠 **MCP Context Protocol**: Sophisticated context building for human-like responses

## Setup Instructions

### 1. Environment Variables

You need to add the following environment variables to your project:

**Required:**
- `OPENAI_API_KEY` - Your OpenAI API key (get one at https://platform.openai.com/api-keys)

**Already configured (Supabase):**
- SUPABASE_URL
- SUPABASE_ANON_KEY
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY

### 2. Database Setup

The following SQL scripts need to be run (they should run automatically):

1. `scripts/001_create_tables.sql` - Creates users and conversations tables
2. `scripts/002_profile_trigger.sql` - Sets up automatic profile creation

### 3. Getting an OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key and add it as `OPENAI_API_KEY` in your environment variables

Note: OpenAI provides free credits for new accounts. The gpt-4o-mini model is very affordable (~$0.15 per million tokens).

## How It Works

1. **Landing Page**: Users see the value proposition and featured personas
2. **Authentication**: Email/password signup with Supabase
3. **Persona Gallery**: Browse 14 personas organized by category
4. **Chat Interface**: WhatsApp-style messaging with typing indicators
5. **Memory System**: All conversations stored in Supabase with RLS protection

## Architecture

- **Frontend**: Next.js 16 with React Server Components
- **Auth**: Supabase Auth with email confirmation
- **Database**: Supabase PostgreSQL with Row Level Security
- **AI**: Vercel AI SDK with OpenAI GPT-4o-mini
- **Styling**: Tailwind CSS v4 with shadcn/ui components

## Personas

14 personas across 4 categories:

- **Emotional & Social**: Alex (calm listener), Jamie (sarcastic friend), Morgan (empathetic listener)
- **Adult & Life**: Casey (reality check), Sam (burnout buddy), Taylor (mature advisor)
- **Career & Tech**: Jordan (career mentor), Riley (tech interviewer), Avery (startup advisor)
- **India-Specific**: Priya (Indian parent), Arjun (tier-2 college senior), Kavya (middle-class reality)

Each persona has detailed personality traits, speaking styles, conversation patterns, and boundaries.
