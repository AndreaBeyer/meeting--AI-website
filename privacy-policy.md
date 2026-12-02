# Privacy Policy — Meeting AI

**Last updated: November 20, 2026**

This Privacy Policy explains how **Meeting AI** (the "App"), published by **Andrea Beyer** ("the Developer", "we", "us"), handles personal data. The App is published on Google Play under the package name `fr.andreabeyer.meetingai`.

Contact: **contact@andrea-beyer.fr**

## 1. Summary

- The App has **no user account and no Developer-operated servers**. Meeting data is stored on your device. To create summaries and answer questions, the App sends relevant text and selected source files to the Google Gemini API using your API key. If you enable Google Drive Auto Sync, meeting data and settings are also copied to your private Google Drive.
- The App contains **no advertising and no analytics/tracking SDK**. We do not sell or share personal data for third-party advertising.
- Speech recognition uses the service available on your phone; depending on the service and its settings, audio may be sent to its provider. Summary generation uses Google Gemini and requires an API key. The App no longer downloads Qwen or Whisper models.
- Purchases are processed by **Google Play** and managed by **RevenueCat**; we never see your payment card details.

## 2. Data stored on your device

The following are stored in the App's private storage and are not uploaded to the Developer:

- Meeting transcripts and summaries, and recordings when retained by the App;
- Meeting names, folders and history;
- Your settings, including your Gemini API key, dark mode and the optional auto-send email address.

Relevant content is sent to Google when you use Gemini-powered features. Google processes it under its own terms and privacy policy.

You can delete any meeting at any time in the App. Uninstalling the App deletes its local data from the device. Copies already synced to Google Drive must be managed or deleted there.

## 3. Data processed by third parties

### 3.1 Speech recognition and Google Gemini

Meeting recording and imported audio transcription use the speech recognition service available on the phone. The service and whether it processes audio online depend on the device's speech provider and settings. The App sends the resulting transcript to Gemini when generating a summary, title or answer to a question.

Gemini processes text summaries, meeting summaries, titles, questions and answers. When you summarize a PDF or video, the selected file is uploaded to Google's Gemini API for analysis. The App uses the API key that you enter in Options; Google receives the key and the content needed to provide the requested feature. Google handles this data under its own terms and privacy policy.

Google's published Gemini API pricing page states that content submitted under the free tier may be used to improve Google products, while content submitted under the paid tier is not. Review [Google's current Gemini API terms and pricing](https://ai.google.dev/gemini-api/docs/pricing) before sending sensitive material; these terms may change.

### 3.2 Google Drive (optional backup)

When you connect Google Drive and enable Auto Sync, the App stores a private backup in your Google Drive. It includes meetings, transcripts, summaries, folders, chat histories, tool results and settings. Original audio, video and PDF files are not included. Google processes this data under its own terms and privacy policy.

### 3.3 RevenueCat (in-app purchases)

The App uses the RevenueCat SDK to manage the **lifetime purchase `pro_lifetime_1`**. RevenueCat receives an anonymous user identifier and your purchase receipt in order to validate your entitlement. Payment itself is handled exclusively by Google Play. See RevenueCat's privacy policy at revenuecat.com/privacy.

### 3.4 Google Play

Google Play processes your download, purchase and purchase management under its own privacy policy. If you enable crash reporting at the operating-system level, Google may collect crash logs under its policies; the App itself sends no crash reports.

## 4. Permissions used and why

- **Microphone** (`RECORD_AUDIO` on Android): required to record your meetings.
- **Notifications** (`POST_NOTIFICATIONS`): to show the "recording in progress" notification with a stop button.
- **Foreground service** (`FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_MICROPHONE`, `FOREGROUND_SERVICE_MEDIA_PLAYBACK` on Android): to keep recording when the App goes to the background.

The App does not access your contacts, photos, location or other apps' data.

## 5. Legal bases (GDPR)

- **Consent** (Art. 6(1)(a) GDPR): microphone access and notification permission, which you grant via the OS.
- **Performance of a contract** (Art. 6(1)(b)): processing needed to provide the transcription/summary feature and to validate your purchase.
- **Legitimate interest** (Art. 6(1)(f)): securing and improving the App, fraud prevention for purchases.

## 6. Data retention

- On-device data: kept until you delete it in the App or uninstall the App.
- Google Gemini API, Google speech recognition, Drive, RevenueCat and Google Play: according to their respective retention policies.

## 7. International data transfers

Google Gemini API, Google speech recognition, Google Drive, Google Play and RevenueCat may transfer data internationally under their own terms and safeguards.

## 8. Your rights

Under the GDPR you have the rights of access, rectification, erasure, restriction, portability and objection, and the right to withdraw consent at any time. Under the CCPA/CPRA you have the right to know, delete and correct personal information, and to opt out of its sale or sharing — **we do not sell or share personal data**.

Because the Developer holds **no personal data on its servers**, most requests are fulfilled directly on your device (delete a meeting, or uninstall the App to erase everything). For data held by RevenueCat or Google, please also exercise your rights with them directly.

You may lodge a complaint with the CNIL (France) or with the supervisory authority of your country of residence.

## 9. Children

The App is **not directed at children under 13** (under 16 in the EEA, unless parental consent is given). We do not knowingly collect personal data from children.

## 10. Security

Data on your device is protected by the operating system's app sandbox. Data in transit uses TLS. No security measure is absolute, but we apply industry-standard practices and keep third-party data flows to the minimum necessary.

## 11. Changes to this policy

We may update this Privacy Policy from time to time. The current version is always available in this repository and in the App's store listing. Material changes will be announced in the App or on the store page.

## 12. Contact

**Andrea Beyer** — contact@andrea-beyer.fr
