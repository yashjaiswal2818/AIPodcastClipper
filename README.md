# AI Podcast Clipper

An AI-powered SaaS platform that automatically generates short-form social media clips from long-form podcast videos. The system uses advanced AI models to transcribe videos, identify engaging moments, detect active speakers, and create optimized vertical videos with subtitles.

## Overview

AI Podcast Clipper transforms lengthy podcast episodes into shareable 30-60 second clips optimized for social media platforms. The platform handles the entire pipeline from video upload to final clip delivery, using state-of-the-art AI models for transcription, content analysis, and video processing.

## Features

- **Automated Video Processing**: Upload podcast videos and automatically generate multiple clips
- **AI-Powered Transcription**: Word-level accurate transcription using WhisperX
- **Smart Moment Detection**: Identifies Q&A segments and engaging stories using Google Gemini
- **Active Speaker Detection**: Tracks and focuses on the active speaker using LR-ASD model
- **Vertical Video Generation**: Creates optimized 9:16 format (1080x1920) videos for social media
- **Automatic Subtitles**: Adds styled subtitles with proper timing and formatting
- **Credit-Based System**: Simple pay-per-clip model with credit packs
- **User Dashboard**: Manage uploads, view processing status, and download clips
- **Secure Authentication**: User accounts with secure authentication system

## Technology Stack

### Frontend

- **Framework**: Next.js 15.3 (App Router)
- **Language**: TypeScript
- **UI Components**: Tailwind CSS, shadcn/ui, Radix UI
- **Animations**: Framer Motion
- **Authentication**: NextAuth.js
- **Database ORM**: Prisma
- **Background Jobs**: Inngest
- **Payments**: Stripe
- **Storage**: AWS S3

### Backend

- **Platform**: Modal.com (Serverless GPU)
- **Framework**: FastAPI
- **Language**: Python 3.12
- **Transcription**: WhisperX (Whisper large-v2)
- **AI Analysis**: Google Gemini 2.5 Flash
- **Active Speaker Detection**: LR-ASD (Lightweight and Robust Active Speaker Detection)
- **Video Processing**: FFmpeg, OpenCV
- **Machine Learning**: PyTorch, Transformers

### Infrastructure

- **Database**: PostgreSQL
- **Cloud Storage**: AWS S3
- **Payment Processing**: Stripe
- **Job Queue**: Inngest
- **GPU Compute**: Modal.com (L40S GPUs)

## Project Structure

```
ai-podcast-clipper/
├── ai-podcast-clipper-frontend/    # Next.js frontend application
│   ├── src/
│   │   ├── app/                    # Next.js app router pages
│   │   ├── components/             # React components
│   │   ├── actions/                # Server actions
│   │   ├── inngest/                # Background job definitions
│   │   ├── lib/                    # Utility functions
│   │   └── server/                 # Server-side utilities
│   └── prisma/                     # Database schema
│
└── ai-podcast-clipper-backend/     # Python processing service
    ├── main.py                     # Modal.com FastAPI application
    ├── requirements.txt            # Python dependencies
    └── asd/                        # Active Speaker Detection module
        ├── model/                  # LR-ASD model implementation
        └── weight/                 # Pre-trained model weights
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Python 3.12+
- PostgreSQL database
- AWS account with S3 bucket
- Stripe account
- Modal.com account
- Google Cloud account (for Gemini API)
- Inngest account

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd ai-podcast-clipper-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables. Create a `.env` file with the following:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/podcast_clipper"

# Authentication
AUTH_SECRET="your-auth-secret-here"

# AWS S3
AWS_ACCESS_KEY_ID="your-aws-access-key"
AWS_SECRET_ACCESS_KEY="your-aws-secret-key"
AWS_REGION="us-east-1"
S3_BUCKET_NAME="your-s3-bucket-name"

# Backend API
PROCESS_VIDEO_ENDPOINT="https://your-modal-endpoint.com"
PROCESS_VIDEO_ENDPOINT_AUTH="your-api-auth-token"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SMALL_CREDIT_PACK="price_..."
STRIPE_MEDIUM_CREDIT_PACK="price_..."
STRIPE_LARGE_CREDIT_PACK="price_..."

# Application
BASE_URL="http://localhost:3000"
NODE_ENV="development"
```

4. Set up the database:
```bash
npm run db:push
```

5. Generate Prisma client:
```bash
npm run db:generate
```

6. Run the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`.

### Backend Setup

1. Navigate to the backend directory:
```bash
cd ai-podcast-clipper-backend
```

2. Install Modal CLI:
```bash
pip install modal
```

3. Set up Modal secrets:
```bash
modal secret create ai-podcast-clipper-secret \
  AUTH_TOKEN="your-api-auth-token" \
  GEMINI_API_KEY="your-gemini-api-key"
```

4. Deploy the Modal application:
```bash
modal deploy main.py
```

5. Update the frontend `.env` with the Modal endpoint URL.

### Environment Variables Reference

#### Frontend Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `AUTH_SECRET` | Secret for NextAuth.js | Yes |
| `AWS_ACCESS_KEY_ID` | AWS access key for S3 | Yes |
| `AWS_SECRET_ACCESS_KEY` | AWS secret key for S3 | Yes |
| `AWS_REGION` | AWS region | Yes |
| `S3_BUCKET_NAME` | S3 bucket name | Yes |
| `PROCESS_VIDEO_ENDPOINT` | Modal.com API endpoint | Yes |
| `PROCESS_VIDEO_ENDPOINT_AUTH` | API authentication token | Yes |
| `STRIPE_SECRET_KEY` | Stripe secret key | Yes |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret | Yes |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | Yes |
| `STRIPE_SMALL_CREDIT_PACK` | Stripe price ID for small pack | Yes |
| `STRIPE_MEDIUM_CREDIT_PACK` | Stripe price ID for medium pack | Yes |
| `STRIPE_LARGE_CREDIT_PACK` | Stripe price ID for large pack | Yes |
| `BASE_URL` | Application base URL | Yes |

#### Backend Environment Variables (Modal Secrets)

| Variable | Description | Required |
|----------|-------------|----------|
| `AUTH_TOKEN` | API authentication token | Yes |
| `GEMINI_API_KEY` | Google Gemini API key | Yes |

## How It Works

### Processing Pipeline

1. **Video Upload**: User uploads a podcast video file (MP4, max 500MB) through the web interface
2. **Storage**: Video is stored in AWS S3 with a unique identifier
3. **Job Queue**: Inngest schedules the processing job
4. **Transcription**: WhisperX transcribes the video with word-level timestamps
5. **Moment Identification**: Google Gemini analyzes the transcript to identify Q&A segments and engaging moments (30-60 seconds each)
6. **Clip Generation**: For each identified moment:
   - Video segment is extracted
   - Active speaker detection tracks who's speaking
   - Vertical video (9:16) is created with smart cropping around the speaker
   - Subtitles are overlaid with proper styling
   - Final clip is uploaded to S3
7. **Database Update**: Clip metadata is stored in PostgreSQL
8. **Credit Deduction**: User credits are deducted (1 credit per clip)
9. **User Notification**: User can view and download clips from the dashboard

### Active Speaker Detection

The system uses the LR-ASD (Lightweight and Robust Active Speaker Detection) model to:
- Detect faces in each frame
- Track faces across frames
- Determine which face corresponds to the active speaker
- Score speaker activity based on audio-visual synchronization
- Crop video frames to focus on the active speaker

### Credit System

- New users receive 10 free credits
- Credits are purchased through Stripe in packs:
  - Small: 50 credits
  - Medium: 150 credits
  - Large: 500 credits
- 1 credit = 1 generated clip
- Credits never expire
- Credits are deducted only after successful clip generation

## Development

### Frontend Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run type checking
npm run typecheck

# Run linter
npm run lint

# Format code
npm run format:write

# Database studio
npm run db:studio
```

### Backend Development

```bash
# Install dependencies
pip install -r requirements.txt

# Deploy to Modal
modal deploy main.py

# Run local tests
modal run main.py::main
```

## Deployment

### Frontend Deployment

The frontend can be deployed to any Next.js-compatible hosting platform:
- Vercel (recommended)
- Netlify
- AWS Amplify
- Docker container

Ensure all environment variables are set in your hosting platform.

### Backend Deployment

The backend is deployed on Modal.com:
1. Install Modal CLI
2. Authenticate: `modal token new`
3. Create required secrets
4. Deploy: `modal deploy main.py`

### Database

Set up a PostgreSQL database on:
- AWS RDS
- Supabase
- Railway
- Vercel Postgres
- Or any PostgreSQL provider

Run migrations:
```bash
npm run db:migrate
```

### Inngest Setup

1. Create an Inngest account
2. Set up the Inngest sync endpoint in your Next.js app
3. Configure the Inngest dashboard for monitoring

## API Reference

### Backend Endpoint

**POST** `/process-video`

Processes a video file and generates clips.

**Headers:**
```
Authorization: Bearer <AUTH_TOKEN>
Content-Type: application/json
```

**Request Body:**
```json
{
  "s3_key": "path/to/video.mp4"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Video processing initiated"
}
```

## Contributing

This is a private project. For issues or feature requests, please contact the maintainers.

## License

Proprietary - All rights reserved

## Acknowledgments

- WhisperX for transcription capabilities
- Google Gemini for AI analysis
- LR-ASD team for active speaker detection model
- Modal.com for GPU infrastructure
- Next.js and the T3 Stack community


