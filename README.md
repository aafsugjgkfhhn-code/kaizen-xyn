# KAIZEN SHADOW

React Native / Expo Android application with real OnSpace Cloud authentication, persistent PostgreSQL content, private storage, and owner-only write policies.

## Owner activation — required

No account becomes an owner automatically. Register your account in the app using email, a password of at least six characters, and the four-digit email OTP. In Cloud → Users, copy your account UUID. In Cloud → Data → kaizen_owners, add one row with `user_id` set to that UUID. Only the workspace administrator can assign this role. Do not add ordinary members to this table. The owner dashboard appears after refresh or within 20 seconds. An owner email was not provided during setup, so no owner has been pre-authorized.

## Publishing

Use Settings → Owner dashboard to create/edit/delete Roblox Studio scripts, publish video links or MP4 files, preview and upload backgrounds, enable backgrounds, and set Discord and music URLs. Multiple enabled backgrounds rotate when slideshow is enabled in Settings. Media storage is private; authenticated sessions obtain expiring signed URLs, refreshed through content polling.

Member reads require authentication. All content writes and media uploads are protected by PostgreSQL and storage RLS using the server-side `kaizen_is_owner()` function. Owner role assignment is not available through the client. Content updates propagate through polling every 20 seconds or pull-to-refresh. No placeholder scripts or simulated accounts are supplied.

## Media limits and playback

Images: up to 20 MB in the picker. MP4 videos: up to 100 MB. Native uploads use base64-arraybuffer conversion; web uploads use Blob. Use direct MP4 or HLS URLs for in-app video playback with native audio/fullscreen controls. YouTube links open externally. Video quality follows the source and native player capabilities; a separate manual rendition selector is not implemented. Thumbnail images are currently configured by URL. Music accepts a direct audio URL and supports pause/play, mute, volume, and looping. No default music is supplied.

The Arabic interface uses per-component right-aligned text and reversed task rows; English switches immediately without a restart. No global I18nManager forced restart is required. Preferences persist on the device.

## Verification and APK

Test account creation and email OTP delivery, owner assignment, member/owner RLS, script clipboard, edits/deletions, media uploads, video playback and background audio on a real Android device. This editor has not executed an Android build or device tests. Download → Android APK in OnSpace generates an installable APK; the app code alone is not an APK. Keep the generated app identity and signing configuration consistent before store publication.

Generated artwork: `assets/images/shadow-hero.webp`.
