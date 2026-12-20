# LAWNCHER (Android — Kotlin / Jetpack Compose)

Minimalist Niagara-inspired Android launcher restored from the original Kotlin/Compose codebase (`10ec42e88d002488fb3fa294960b1ff746587bc6`) with selected non-UI security fixes (`PinHasher` PBKDF2 hashing, backup exclusion rules, valid `data_extraction_rules.xml`, portrait orientation lock).

## Key Features Implemented on Branch `restore-original-lawncher`

1. **Three Distinct Selectable Visual Design Systems (One APK)**
   - **UI 1 — Hume Glass (Default)**: Nocturnal obsidian translucent glass panels, crisp hairline borders, warm ember-orange (`#FF5A14`) accents.
   - **UI 2 — Zest Charcoal**: Matte charcoal bento cards, vivid amber-yellow (`#F7C52B`) hero card with circular progress ring, soft botanical mint (`#BFE8C4`) secondary accent.
   - **UI 3 — DoMORE Lime**: High-contrast near-black canvas, electric lime (`#C5F135`) banners & controls, crisp coral (`#F4655D`) alert accents, tracked uppercase micro-labels.
   - Switching updates the live `LocalLawncherVisuals` token system and `MaterialTheme` across Home, Left Wing, App Drawer, A–Z bar, Widgets, Music Card, and Customize Studios immediately — without resetting any user data.
   - Legacy saved UI surface values migrate safely via `LauncherUiSurface.fromPersisted(...)`.

2. **Left Wing (Widget Closet & App Folders)**
   - Preserves all original Left Wing widgets, app clusters/folders, add dialog, rearrange mode, quick actions, and swipe-left-to-close gesture.
   - **Customize** action is clearly labeled and accessible inside the Left Wing header (`left_panel_customize_btn`).
   - **Main wing & Left Wing gesture**: Across all 3 UIs, the main wing stays blank with just the wallpaper, clock, A–Z index, and the themed quick-access button (no widgets or media cards). Tap anywhere on the wallpaper, then within **1 second** perform a **separate horizontal swipe LEFT or RIGHT** starting anywhere on the wallpaper to open the Left Wing.

3. **Right Wing & App Drawer**
   - Original direct leftward swipe (without a preceding tap in the last 1 second) continues to open the Right Wing App Drawer.
   - **All 26 letters `A`–`Z` are permanently visible** in both Home and App Drawer (empty letters handled safely via `resolveNearestIndex`).
   - **No search bar** in the App Drawer.

4. **Performance Optimizations (Mid-Range Android 12 / Snapdragon 720G)**
   - Zero main-thread disk decoding in `InstalledAppsRepository.getCachedIcon(...)`.
   - Downsampled (`inSampleSize`) custom icon URI prewarming off the main thread (`Dispatchers.IO`) with bounded `LruCache` and cooperative `yield()`.
   - Existing `rapids_launcher.db`, `rapids_launcher_settings`, and `applicationId` (`com.aistudio.rapidslauncher.rpdxkp`) preserved with zero destructive migrations.

## Building & Downloading `LAWNCHER-DEBUG-APK.apk`

```bash
chmod +x gradlew
./gradlew :app:testDebugUnitTest
./gradlew :app:assembleDebug
```

Or push this branch to GitHub (`main` or `restore-original-lawncher`) — `.github/workflows/android.yml` runs unit/Robolectric tests, compiles the debug APK, packages `dist-apk/LAWNCHER-DEBUG-APK.apk`, and uploads the `LAWNCHER-DEBUG-APK` artifact automatically.
