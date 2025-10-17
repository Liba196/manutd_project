# Manchester United Fan Site

Minimal version - requires setup to run.

## Setup Required

1. **Firebase Configuration**
   - Update `src/firebase/config.ts` with your Firebase project credentials

2. **Football Data API** (Optional)
   - The match fixtures/results pages need a data source
   - Update the API routes in `src/app/api/matches/` to connect to your data source

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```

## Features Included

- News articles system with Firebase
- User authentication
- Forum/discussion system
- Admin panel
- Match fixtures display (needs data source)
- Responsive design
