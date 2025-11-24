# Language Switcher Implementation

I have implemented a language switcher to allow users to toggle between English and Chinese.

## Changes

### 1. Created `LanguageContext`
Created `src/context/LanguageContext.tsx` to manage the language state and provide translations.

### 2. Wrapped App with `LanguageProvider`
Updated `src/main.tsx` to wrap the application with the `LanguageProvider`.

### 3. Updated `Header` Component
- Added a language toggle button next to the refresh button.
- Used `useLanguage` hook to access translations and toggle function.
- Updated the app title and button labels to use translations.

### 4. Updated Components for Internationalization
Refactored the following components to use the `t` function for all text strings:
- `InputCard.tsx`
- `StationCard.tsx`
- `DepartureCard.tsx`
- `FilterPanel.tsx`
- `EmptyState.tsx`
- `App.tsx`

## Verification
- Ran `pnpm build` to ensure type safety and successful build.
- Verified that all hardcoded strings have been replaced with dynamic translations.
