# ✨ Interactive Wall Calendar

A stunning, feature-rich wall calendar application built with Next.js 14, React 18, TypeScript, and Tailwind CSS. Experience beautiful page-flip animations, dynamic seasonal themes, holiday markers, and a powerful notes system.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?style=flat-square&logo=tailwind-css)

---

## 🎯 Features

### 📅 Core Calendar
- **Beautiful Hero Images** - Stunning seasonal photos for each month from Unsplash
- **Date Range Selection** - Click to select start date, click again for end date
- **Single Date Selection** - Double-click any date to select it individually
- **Hover Preview** - Visual preview of date range while selecting
- **Today Indicator** - Current date highlighted with themed ring

### 🎨 Visual Enhancements
- **Page Flip Animation** - Smooth 3D flip effect when navigating months
- **12 Seasonal Themes** - Unique color schemes for each month:
  | Month | Theme Name | Colors |
  |-------|-----------|--------|
  | January | Winter Frost | Blue/Cyan |
  | February | Valentine | Pink/Rose |
  | March | Spring Awakening | Green/Lime |
  | April | April Showers | Teal/Cyan |
  | May | May Flowers | Purple/Pink |
  | June | Summer Sun | Amber/Orange |
  | July | Ocean Breeze | Sky/Cyan |
  | August | August Heat | Red/Orange |
  | September | Golden Harvest | Amber/Yellow |
  | October | Spooky Season | Orange/Violet |
  | November | Autumn Leaves | Amber/Brown |
  | December | Winter Wonderland | Red/Green |

### 🌙 Dark Mode
- **Full Dark Theme Support** - Toggle between light and dark modes
- **Smooth Transitions** - Animated theme switching
- **Persistent Preference** - Saves your choice in localStorage
- **System Preference Detection** - Auto-detects OS dark mode setting

### 📝 Notes System
Three types of notes with tabbed interface:
- **📅 Month Notes** - General notes for the entire month (lined paper style)
- **📌 Date Notes** - Specific notes attached to individual dates
- **📆 Range Notes** - Notes for date ranges (trips, events, projects)

Features:
- Auto-switch tabs based on selection
- Note count badges on tabs
- Delete individual notes
- Visual indicators (dots) on dates with notes

### 🎉 Holiday System
- **US Holiday Markers** - Emoji icons on holiday dates
- **Holiday Tooltips** - Hover to see holiday name
- **Holiday Countdown** - Shows days until next 3 holidays
- **Confetti Effect** - Celebration animation when clicking holidays

Included holidays:
- New Year's Day, Valentine's Day, St. Patrick's Day
- Easter (calculated), Mother's Day, Memorial Day
- Father's Day, Independence Day, Labor Day
- Indigenous Peoples Day, Halloween, Thanksgiving
- Christmas Eve, Christmas Day, New Year's Eve

### ⌨️ Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `←` | Previous month |
| `→` | Next month |
| `T` | Go to today |
| `D` | Toggle dark mode |
| `Escape` | Clear selection |

### 📱 Mobile Support
- **Fully Responsive** - Works on all screen sizes
- **Touch Optimized** - 44px minimum touch targets
- **Swipe Gestures** - Swipe left/right to change months

### 💾 Data Export
- **Export to JSON** - Download all notes as a JSON file
- **Timestamped Files** - Automatic date in filename

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or navigate to the project:**
   ```bash
   cd wall-calendar
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint for code quality |

---

## 🏗️ Project Structure

```
wall-calendar/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Main page component
│   │   └── globals.css         # Global styles & animations
│   │
│   ├── components/
│   │   ├── WallCalendar.tsx    # Main calendar orchestrator
│   │   ├── CalendarHero.tsx    # Hero image with flip animation
│   │   ├── MonthHeader.tsx     # Navigation controls
│   │   ├── DateGrid.tsx        # Date cells grid
│   │   ├── DayCell.tsx         # Individual day cell
│   │   ├── NotesPanel.tsx      # Tabbed notes interface
│   │   ├── Toolbar.tsx         # Today, export, dark mode buttons
│   │   ├── HolidayCountdown.tsx # Upcoming holidays widget
│   │   └── Confetti.tsx        # Celebration animation
│   │
│   ├── hooks/
│   │   ├── useCalendar.ts      # Main state management (useReducer)
│   │   ├── useDarkMode.ts      # Dark mode toggle & persistence
│   │   └── useSwipeGesture.ts  # Touch swipe detection
│   │
│   ├── types/
│   │   └── calendar.ts         # TypeScript interfaces
│   │
│   └── utils/
│       ├── dateUtils.ts        # Date helpers & hero images
│       ├── holidays.ts         # Holiday calculations
│       ├── themes.ts           # Month theme definitions
│       ├── exportNotes.ts      # JSON export functionality
│       └── cn.ts               # Class name utility
│
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
└── postcss.config.js
```

---

## 🎮 How to Use

### Selecting Dates
1. **Date Range**: Click a start date → Click an end date
2. **Single Date**: Double-click any date
3. **Clear**: Press `Escape` or click outside

### Adding Notes
1. **Month Notes**: Select "Month" tab → Type in textarea
2. **Date Notes**: Double-click a date → Type in input → Click "Add"
3. **Range Notes**: Select a range → Type in input → Click "Add"

### Navigation
- Click `◀` / `▶` buttons to flip months
- Press `←` / `→` arrow keys
- Swipe left/right on mobile
- Click "Today" button to jump to current month

### Exporting
- Click the download icon (↓) in toolbar
- JSON file downloads with all your notes

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework with App Router |
| **React 18** | UI library with hooks |
| **TypeScript 5** | Type safety |
| **Tailwind CSS 3** | Utility-first styling |
| **date-fns** | Date manipulation |
| **clsx + tailwind-merge** | Dynamic class names |

---

## 🎨 Customization

### Custom Hero Images
Pass custom images per month:
```tsx
const myImages = {
  0: '/images/january.jpg',
  1: '/images/february.jpg',
  // ... 2-11
};

<WallCalendar heroImages={myImages} />
```

### Range Selection Callback
```tsx
<WallCalendar 
  onRangeSelect={(range) => {
    console.log('Selected:', range.startDate, 'to', range.endDate);
  }} 
/>
```

### Modify Themes
Edit `src/utils/themes.ts` to customize colors:
```ts
MONTH_THEMES[0] = {
  name: 'My Custom Theme',
  primary: '#FF5733',
  // ...
};
```

### Add Holidays
Edit `src/utils/holidays.ts`:
```ts
const FIXED_HOLIDAYS = {
  // month-day format (0-indexed month)
  '6-14': { name: 'Bastille Day', emoji: '🇫🇷', type: 'cultural' },
};
```

---

## 📄 License

MIT License - feel free to use in your projects!

---

## 🙏 Credits

- Hero images from [Unsplash](https://unsplash.com)
- Icons are inline SVGs
- Built with ❤️ using Next.js

---

## 📞 Support

If you encounter issues:
1. Clear browser cache and localStorage
2. Run `npm install` to ensure dependencies
3. Check browser console for errors

---

**Enjoy your beautiful calendar! 📅✨**
