# Privacy Policy — Meeting AI

**Last updated: December 8, 2026**

This Privacy Policy explains how **Meeting AI** (the "App"), published by **Andrea Beyer** ("the Developer", "we", "us"), handles personal data. The App is published on Google Play under the package name `fr.andreabeyer.meetingai`.

Contact: **contact@andrea-beyer.fr**

## 1. Summary

- The App is the free version **1.0.4 (18)** and has **no user account and no Developer-operated servers**. There are no in-app purchases or paid entitlements. Meeting data is stored on your device. When you use an AI feature, the App sends the text or selected file needed for that feature to the Google Gemini API using your API key. If you connect Google Drive, its private backup can be restored; if you enable Auto Sync, supported meeting data and settings are also copied to your private Google Drive.
- The App contains **no advertising and no analytics/tracking SDK**. We do not sell or share personal data for third-party advertising.
- Speech recognition uses the service available on your phone; depending on that service and its settings, audio may be processed on-device or sent to its provider. Gemini features require your API key. Their availability and any charges depend on your Google AI Studio or Cloud project, billing configuration, region, model and current Google terms; the App does not promise that Gemini API use is free. The App no longer downloads Qwen or Whisper models.

## 2. Data stored on your device

The following are stored in the App's private storage and are not uploaded to the Developer:

- Meeting transcripts and summaries, and recordings when retained by the App;
- Meeting names, folders and history;
- Your settings, including your Gemini API key, dark mode and the optional auto-send email address.

Relevant content is sent to Google when you use Gemini-powered features. Google processes it under its own terms and privacy policy.

You can delete any meeting at any time in the App. Uninstalling the App deletes its local data from the device. Copies already synced to Google Drive must be managed or deleted there.

## 3. Data sent to third parties

### 3.1 Speech recognition and Google Gemini

Meeting recording and imported audio transcription use the speech recognition service available on the phone. The service and whether it processes audio online depend on the device's speech provider and settings; the App cannot determine or control that provider's processing. When you request a summary, title or answer to a question, the App sends the relevant transcript and prompt to Gemini.

Depending on the feature you select, Gemini receives text you submit for summarizing, translating or proofreading; meeting transcripts and questions used for summaries and chat; a selected PDF file for PDF extraction and summarization; or a selected image for text extraction. DOCX and ODT documents are extracted locally by the App, then their extracted text is sent. The App does not send ordinary meeting audio recordings to Gemini. The App sends these requests directly to Google using the API key you enter in Options; Google receives the key and the content needed for the requested feature. Google handles this data under its current terms and privacy policy. Gemini API use is not guaranteed to be free: charges or free quotas depend on your project billing status, model, feature, region and Google's current pricing and terms. Google states that unpaid services may use prompts, files and responses to improve its products and may involve human review; do not submit sensitive, confidential or personal information through unpaid services. In the EEA, Google says paid-services data terms apply to Gemini API use, including unpaid quota. Check [Google's current Gemini API terms](https://ai.google.dev/gemini-api/terms) and [pricing](https://ai.google.dev/gemini-api/docs/pricing) before use; they may change.

### 3.2 Google Drive (optional backup)

When you connect Google Drive, the App can restore an existing private backup or create one. If Auto Sync is enabled, changes to supported backup data are uploaded automatically; you can also sync or restore manually. The backup includes meeting names and dates, durations, transcripts, summaries, chat histories, folders, text, PDF, audio and video summary data (including extracted source text), and the dark-mode setting. It excludes original meeting audio recordings and original source files, including PDFs, images, audio and video. The backup is stored in Google's private `appDataFolder`. Google account email is retrieved and shown in the App to identify the connected account; OAuth tokens are stored locally and used to access Drive. Google processes this data under its own terms and privacy policy. The App's use and transfer of Google API data follows the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including Limited Use.

### 3.3 Google Play

Google Play processes app distribution and installation under its own privacy policy. The App has no in-app purchases. If you enable crash reporting at the operating-system level, Google may collect crash logs under its policies; the App itself sends no crash reports.

## 4. Permissions used and why

- **Microphone** (`RECORD_AUDIO` on Android): required to record your meetings.
- **Notifications** (`POST_NOTIFICATIONS`): to show the "recording in progress" notification with a stop button.
- **Foreground service** (`FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_MICROPHONE`, `FOREGROUND_SERVICE_MEDIA_PLAYBACK` on Android): to keep recording when the App goes to the background.

The App does not access your contacts, photos, location or other apps' data.

## 5. Legal bases (GDPR)

- **Consent** (Art. 6(1)(a) GDPR): microphone access and notification permission, which you grant via the OS.
- **Performance of a contract** (Art. 6(1)(b)): processing needed to provide the transcription, backup and summary features you choose.
- **Legitimate interest** (Art. 6(1)(f)): securing and maintaining the App.

## 6. Data retention

- On-device data: kept until you delete it in the App or uninstall the App.
- Speech recognition provider, Google Gemini API, Drive and Google Play: according to their respective retention policies. Gemini file uploads are temporary files managed by Google's API under its current file and service retention rules.

## 7. International data transfers

The speech recognition provider on your phone, Google Gemini API, Google Drive and Google Play may transfer data internationally under their own terms and safeguards. Which Gemini data-use terms apply can depend on region and billing configuration.

## 8. Your rights

Under the GDPR you have the rights of access, rectification, erasure, restriction, portability and objection, and the right to withdraw consent at any time. Under the CCPA/CPRA you have the right to know, delete and correct personal information, and to opt out of its sale or sharing — **we do not sell or share personal data**.

Because the Developer holds **no personal data on its servers**, you can delete local meetings in the App or uninstall the App to erase local app data. Separately manage or delete Google Drive backups in your Google Account. For data processed by Google or your phone's speech provider, please also exercise your rights with them directly.

You may lodge a complaint with the CNIL (France) or with the supervisory authority of your country of residence.

## 9. Children

The App is **not directed at children under 13** (under 16 in the EEA, unless parental consent is given). However, the Google Gemini API terms require API users to be at least 18 and prohibit using the API as part of an app directed towards or likely to be accessed by people under 18. Since Gemini is integrated into this App and the App's declared Play audience may include younger users, this statement may not meet Gemini's terms. We do not knowingly collect personal data from children. The app's target audience declaration in Play Console has not been changed.

## 10. Security

Data on your device is protected by the operating system's app sandbox. Data in transit uses TLS. No security measure is absolute, but we apply industry-standard practices and keep third-party data flows to the minimum necessary.

## 11. Changes to this policy

We may update this Privacy Policy from time to time. The current version is always available in this repository and in the App's store listing. Material changes will be announced in the App or on the store page.

## 12. Contact

**Andrea Beyer** — contact@andrea-beyer.fr
