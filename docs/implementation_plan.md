# Implementation Plan - Phase 1: Foundation & Auth

## Goal Description
Initialize the "Chez Moi" PWA, a chef-centric meal planning assistant. The app facilitates a workflow where a designated "Chef" receives smart meal suggestions, filters them, and optionally initiates a voting session for the family.

## User Review Required
- **Firebase Config**: I will create a placeholder configuration file. You will need to populate it with your actual Firebase project keys.
- **Tag List**: Confirming the final list: Base, Side, Logistics, Restrictions, Style.

## Proposed Changes

### Data Architecture (Firestore)
- **families**: `{ id, name, memberIds, currentChefId }`
- **dishes**: `{ id, name, tags: { base, side, logistics, restrictions, style }, lastServedDate }`
- **sessions**: `{ id, familyId, status: 'suggesting'|'voting'|'decided', candidateDishId, votes: { userId: 'yes'|'no' } }`

### Project Setup
#### [NEW] [package.json](file:///c:/AntiGravity%20Project%20PB/PRJT_Chez_Moi/package.json)
- Core dependencies: React, TypeScript, Vite, TailwindCSS, Firebase, React Router, Vite PWA plugin.

#### [NEW] [vite.config.ts](file:///c:/AntiGravity%20Project%20PB/PRJT_Chez_Moi/vite.config.ts)
- Configuration for Vite and the PWA plugin (manifest, icons, service worker).

#### [NEW] [tailwind.config.js](file:///c:/AntiGravity%20Project%20PB/PRJT_Chez_Moi/tailwind.config.js)
- Custom color palette (Premium/Elegant) and typography.

### Authentication & Family
#### [NEW] [src/lib/firebase.ts](file:///c:/AntiGravity%20Project%20PB/PRJT_Chez_Moi/src/lib/firebase.ts)
- Firebase app initialization and export of Auth and Firestore instances.

#### [NEW] [src/contexts/AuthContext.tsx](file:///c:/AntiGravity%20Project%20PB/PRJT_Chez_Moi/src/contexts/AuthContext.tsx)
- React Context provider for managing user authentication state.

#### [NEW] [src/contexts/FamilyContext.tsx](file:///c:/AntiGravity%20Project%20PB/PRJT_Chez_Moi/src/contexts/FamilyContext.tsx)
- React Context to handle family data, including `currentChefId` management.

#### [NEW] [src/types/index.ts](file:///c:/AntiGravity%20Project%20PB/PRJT_Chez_Moi/src/types/index.ts)
- TypeScript definitions for `Family`, `Dish`, `Session`, `User`, and `Tag` types.

## Verification Plan
### Automated Tests
- `npm run build`: Verify the project builds without errors.
- `npm run lint`: Check for code quality issues.

### Manual Verification
- **Local Launch**: Verify the app runs locally (`npm run dev`).
- **PWA Check**: Verify the browser detects the app as installable.
- **Data Structure**: Verify Firestore writes match the new schema (via console logs or Firestore emulator if available).
