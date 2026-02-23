# ✨ Kate's Cleanup Routine

![Kate's Cleanup Routine](https://imgix.cosmicjs.com/bbc39af0-1051-11f1-9a97-616c084fbf00-photo-1505693416388-ac5ce068fe85-1771807863714.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A fun, interactive website that helps kids (around 9 years old) learn to clean and maintain their rooms on a daily basis. Cleaning becomes a game — earn stars ⭐ for completing tasks and unlock awesome rewards! 🏆

## Features

- 🧹 **Interactive Cleaning Tasks** — Check off chores and earn star points
- ⭐ **Star Points System** — Track earned stars with localStorage persistence
- 🏆 **Rewards Store** — Redeem stars for fun rewards like extra screen time
- 📊 **Progress Tracking** — Visual progress bar toward the next reward
- 🎉 **Celebrations** — Confetti animation when tasks are completed
- 📱 **Fully Responsive** — Works beautifully on tablets, phones, and desktops
- 🎨 **Kid-Friendly Design** — Bright colors, large fonts, and playful emojis
- 💡 **Pro Tips** — Each task includes helpful tips with markdown support

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=699ba4162e9f5db1144512fc&clone_repository=699badec2e9f5db114451423)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "A website to help kids 9yrs old to clean and maintain their room on a daily basis."

### Code Generation Prompt

> "Based on the content model I created for 'A website to help kids 9yrs old to clean and maintain their room on a daily basis.', now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [React 19](https://react.dev/) — UI library
- [Tailwind CSS 3](https://tailwindcss.com/) — Utility-first CSS framework
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS for content management
- [TypeScript](https://www.typescriptlang.org/) — Type safety
- [react-markdown](https://github.com/remarkjs/react-markdown) — Render task tips

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with the Kate's Cleanup Routine bucket

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd kates-cleanup-routine

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Cosmic credentials

# Run the development server
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Environment Variables

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

### Fetching Cleaning Tasks

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: tasks } = await cosmic.objects
  .find({ type: 'cleaning-tasks' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Rewards

```typescript
const { objects: rewards } = await cosmic.objects
  .find({ type: 'rewards' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app uses two Cosmic object types:

### 🧹 Cleaning Tasks
| Field | Type | Description |
|-------|------|-------------|
| task_name | text | Name of the cleaning task |
| description | textarea | Fun, kid-friendly description |
| icon | emoji | Visual emoji icon |
| time_needed | select-dropdown | 2, 5, 10, or 15 minutes |
| difficulty | radio-buttons | Easy Peasy 🟢, Medium 🟡, Challenge 🟠 |
| points | number | Stars earned for completing |
| tips | markdown | Helpful tips for the task |
| task_image | file | Visual image of the task |

### 🏆 Rewards
| Field | Type | Description |
|-------|------|-------------|
| reward_name | text | Name of the reward |
| description | textarea | Description of the reward |
| icon | emoji | Visual emoji icon |
| points_required | number | Stars needed to unlock |
| reward_image | file | Visual image of the reward |

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect the repo to [Vercel](https://vercel.com)
3. Add environment variables in the Vercel dashboard
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Connect the repo to [Netlify](https://netlify.com)
3. Set build command to `bun run build`
4. Add environment variables in Netlify settings
5. Deploy!

<!-- README_END -->