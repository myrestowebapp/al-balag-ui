# അൽബലാഗ് (Al-Balagh) ഡിജിറ്റൽ മാസിക പ്ലാറ്റ്‌ഫോം
## Phase 1 – Product & Technical Functional Specification

**Document type:** Product Requirements & Technical Implementation Blueprint  
**Project:** Al-Balagh Malayalam Digital Magazine  
**Organization:** Al Kawthar Ulama Council  
**Prepared for:** Development planning and AI-assisted implementation  
**Version:** 1.0  
**Date:** 09 December 2026  
**Scope:** Phase 1  
**Status:** Development planning baseline

---

# 1. രേഖയുടെ ഉദ്ദേശ്യം

ഈ രേഖ അൽബലാഗ് മലയാളം ഡിജിറ്റൽ മാസികയുടെ Phase 1 നിർമ്മാണത്തിനുള്ള സമഗ്രമായ Product, Functional, UX, Technical, Integration, Security, Testing, Deployment മാർഗ്ഗരേഖയാണ്.

ഇത് താഴെപ്പറയുന്നവ നിർമ്മിക്കുന്നതിനുള്ള അടിസ്ഥാന പ്രമാണമായി ഉപയോഗിക്കണം:

1. Android Reader Mobile Application.
2. Public Website and Web Reader.
3. Public Writer / Article Submission Portal.
4. Admin Panel.
5. Editorial and Magazine Publishing Workflow.
6. Subscription and Payment Management.
7. Accounts and Finance Management.
8. WhatsApp Notification Automation.
9. Background Processing and Scheduled Publishing.

**ഈ രേഖയിൽ Database Schema ഉൾപ്പെടുത്തിയിട്ടില്ല.** Database tables, columns, relations, indexes, migrations എന്നിവ പിന്നീട് പ്രത്യേകം തയ്യാറാക്കുന്ന Database Design Document-ൽ നിർവചിക്കണം. എന്നാൽ ആവശ്യമായ ഡാറ്റാ ഘടകങ്ങളും അവയുടെ പ്രവർത്തനപരമായ ബന്ധങ്ങളും ഈ രേഖയിൽ വിവരിക്കുന്നുണ്ട്.

---

# 2. പ്രോജക്റ്റ് പശ്ചാത്തലവും ലക്ഷ്യവും

അൽബലാഗ് (Al-Balagh) മലയാളത്തിൽ പ്രസിദ്ധീകരിച്ചുവരുന്ന മാസികയുടെ അച്ചടി പ്രസിദ്ധീകരണ രീതിയിൽ നിന്ന് ആധുനിക ഡിജിറ്റൽ പ്രസിദ്ധീകരണ സംവിധാനത്തിലേക്കുള്ള മാറ്റമാണ് ഈ പ്രോജക്റ്റ്.

പരമ്പരാഗത DTP/PDF അധിഷ്ഠിത പ്രവൃത്തിപദ്ധതിയെ ആശ്രയിക്കാതെ ലേഖനങ്ങൾ Unicode Malayalam Text ആയി തയ്യാറാക്കുകയും എഡിറ്റ് ചെയ്യുകയും മാസികാ ലക്കങ്ങളായി ക്രമീകരിക്കുകയും പ്രസിദ്ധീകരിക്കുകയും വേണം.

## 2.1 പ്രധാന ലക്ഷ്യങ്ങൾ

- മാസികയുടെ ലേഖന സമർപ്പണം മുതൽ പ്രസിദ്ധീകരണം വരെയുള്ള പ്രവർത്തനങ്ങൾ ഡിജിറ്റലൈസ് ചെയ്യുക.
- മൊബൈൽ സ്ക്രീനിൽ വായിക്കാൻ അനുയോജ്യമായ മലയാളം വായനാനുഭവം നൽകുക.
- Android ആപ്പിലൂടെ വായനക്കാർക്ക് മാസിക ലഭ്യമാക്കുക.
- ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യാത്തവർക്കും OTP വഴി Web Reader ഉപയോഗിച്ച് വായിക്കാൻ അവസരം നൽകുക.
- വരിക്കാരെ, സബ്‌സ്‌ക്രിപ്ഷനുകൾ, Single Issue Purchases എന്നിവ നിയന്ത്രിക്കുക.
- ഓൺലൈൻ പേയ്‌മെന്റുകൾ സ്വീകരിക്കുകയും സ്ഥിരീകരിക്കുകയും ചെയ്യുക.
- എഡിറ്റോറിയൽ ടീമിന് ലേഖനങ്ങൾ പരിശോധിച്ച് അംഗീകരിച്ച് ലക്കങ്ങളിൽ ഉൾപ്പെടുത്താൻ സൗകര്യം നൽകുക.
- പുതിയ ലക്കം പ്രസിദ്ധീകരിക്കുമ്പോൾ അർഹരായ വായനക്കാർക്ക് WhatsApp അറിയിപ്പ് അയയ്ക്കുക.
- വരുമാനം, ചെലവ്, Payment Gateway Fees, Notification Costs എന്നിവ നിരീക്ഷിക്കുക.
- ഭാവിയിൽ iOS, AI Search, Agency Portal എന്നിവ ചേർക്കാൻ കഴിയുന്ന ഘടന നിലനിർത്തുക.

## 2.2 പ്രധാന പ്ലാറ്റ്‌ഫോമുകൾ

| Platform | Primary users | Purpose |
|---|---|---|
| Android Mobile App | Readers / Subscribers | Magazine discovery, purchase, reading, offline access |
| Admin Panel | Admins, Editors, Accountants | Publishing, users, subscriptions, finance, reports |
| Public Website | Visitors, writers, readers | Organization information, previews, article submission |
| Web Reader | Subscribers / eligible readers | Browser-based magazine reading |
| Background Worker | System | Scheduled publishing, WhatsApp delivery, retries |

---

# 3. Phase 1 Scope

## 3.1 Phase 1-ൽ ഉൾപ്പെടുന്നവ

- Phone number authentication and OTP verification.
- Reader profile management.
- Public landing website.
- Public article submission portal.
- Editorial review workflow.
- Rich-text Malayalam article editor.
- Magazine issue creation and management.
- Issue builder with article ordering.
- Scheduled and manual publishing.
- Android Reader App.
- Web Reader.
- Reader library / magazine rack.
- Annual subscription.
- Single issue purchase.
- Payment gateway integration.
- Subscriber management.
- Accounts and finance dashboard.
- WhatsApp issue notifications.
- Keyword search.
- Offline reading for entitled issues.
- Basic content protection.
- Reports and audit trail.
- Role-based admin access.

## 3.2 Phase 1-ൽ ഉൾപ്പെടാത്തവ

ഇവ Phase 2 അല്ലെങ്കിൽ പ്രത്യേകം അംഗീകരിക്കുന്ന വികസന ഘട്ടത്തിൽ പരിഗണിക്കണം:

- AI Chat Assistant.
- RAG-based semantic search.
- AI-generated article recommendations.
- iOS App Store release (architecture iOS-ready ആയിരിക്കണം).
- Agency / Distributor Portal.
- Advanced commission management.
- Advanced accounting / statutory accounting integrations.
- Full DRM guaranteeing prevention of all copying.
- Social networking or reader-to-reader messaging.

---

# 4. User Roles and Permission Model

സിസ്റ്റത്തിൽ ഓരോ ഉപയോക്താവിനും ആവശ്യമായ പ്രവർത്തനങ്ങൾ മാത്രം അനുവദിക്കണം. UI-ൽ മാത്രം നിയന്ത്രണം മതിയാകില്ല; എല്ലാ protected API പ്രവർത്തനങ്ങളിലും server-side authorization നിർബന്ധമാണ്.

## 4.1 Reader

- Phone number ഉപയോഗിച്ച് രജിസ്റ്റർ ചെയ്യുക, login ചെയ്യുക.
- Profile കാണുക, തിരുത്തുക.
- Published issue-കൾ browse ചെയ്യുക.
- Subscription plans കാണുക.
- Annual plan വാങ്ങുക.
- Single issue വാങ്ങുക.
- Payment history കാണുക.
- വാങ്ങിയതും subscription വഴി ലഭിച്ചതുമായ issue-കൾ My Library-ൽ കാണുക.
- അനുവദിച്ച issue-കൾ വായിക്കുക.
- Offline reading-നായി അനുവദിച്ച content sync ചെയ്യുക.
- Article search നടത്തുക.
- Notification history കാണുക.
- Logout ചെയ്യുക.

## 4.2 Writer / Contributor

- Phone number + OTP വഴി account സൃഷ്ടിക്കുക.
- സ്വന്തം profile വിവരങ്ങൾ നൽകുക.
- ലേഖനം സമർപ്പിക്കുക.
- ലേഖനത്തിന്റെ വിഷയം, ലക്ഷ്യമിടുന്ന issue/month, editor note എന്നിവ നൽകുക.
- Draft ആയി സൂക്ഷിക്കാൻ സാധിക്കുന്നതാണെങ്കിൽ പിന്നീട് പൂർത്തിയാക്കുക.
- സമർപ്പിച്ച ലേഖനങ്ങളുടെ status കാണുക.
- Editor feedback ലഭ്യമെങ്കിൽ കാണുക.
- ആവശ്യപ്പെട്ട തിരുത്തലുകൾ നടത്തി വീണ്ടും സമർപ്പിക്കുക.
- സ്വന്തം ലേഖനങ്ങൾ മാത്രം കാണുക, തിരുത്തുക (workflow അനുവദിക്കുന്ന ഘട്ടങ്ങളിൽ).

## 4.3 Editor

- Article submission inbox കാണുക.
- ലേഖനങ്ങൾ വായിക്കുക.
- Malayalam rich-text content തിരുത്തുക.
- Spelling, formatting, paragraph structure എന്നിവ ശരിയാക്കുക.
- ചിത്രങ്ങൾ ചേർക്കുക.
- ലേഖനം print-friendly view-ൽ പരിശോധിക്കുക.
- Under Review, Approved, Rejected തുടങ്ങിയ status മാറ്റുക.
- Writer-ന് correction note നൽകുക.
- Issue Builder-ൽ approved articles ചേർക്കുക.
- ലക്കത്തിനുള്ളിൽ ലേഖനങ്ങളുടെ ക്രമം മാറ്റുക.
- Publish ചെയ്യുന്നതിന് മുമ്പ് preview പരിശോധിക്കുക.
- Publishing അധികാരം നൽകിയിട്ടുണ്ടെങ്കിൽ issue publish ചെയ്യുക.

## 4.4 Administrator

- Reader, Writer, Editor അക്കൗണ്ടുകൾ നിയന്ത്രിക്കുക.
- Subscriber വിവരങ്ങൾ കാണുക, തിരയുക.
- Subscription status പരിശോധിക്കുക.
- ആവശ്യമായ അധികാരത്തോടെ manual subscription / issue entitlement നൽകുക.
- Issue, article, category എന്നിവ നിയന്ത്രിക്കുക.
- Subscription plans, pricing എന്നിവ ക്രമീകരിക്കുക.
- Payment transactions പരിശോധിക്കുക.
- Finance dashboard കാണുക.
- Notification logs പരിശോധിക്കുക.
- Reports കാണുക.
- Admin roles, permissions എന്നിവ നിയന്ത്രിക്കുക.

## 4.5 Accountant

- Income entries കാണുക, ചേർക്കുക.
- Expense entries കാണുക, ചേർക്കുക.
- Payment transactions പരിശോധിക്കുക.
- Payment gateway charges രേഖപ്പെടുത്തുക / പരിശോധിക്കുക.
- WhatsApp notification costs രേഖപ്പെടുത്തുക.
- Monthly and annual finance reports കാണുക.
- Financial exports ലഭ്യമാക്കുക.
- Article publishing അല്ലെങ്കിൽ user role മാറ്റാനുള്ള അധികാരം സ്വതവേ ഉണ്ടാകരുത്.

## 4.6 Super Admin

- എല്ലാ modules-ലും full access.
- Admin user creation and deactivation.
- Role and permission management.
- Global settings.
- Subscription pricing configuration.
- Payment and notification integration settings.
- Audit logs.
- System-level operational controls.

---

# 5. Mobile Application – Functional Requirements

## 5.1 Mobile App ലക്ഷ്യം

Android ആണ് ആദ്യ release platform. React Native ഉപയോഗിച്ച് native mobile application നിർമ്മിക്കണം. Expo framework ഉപയോഗിക്കാതെ React Native Community CLI workflow ആണ് ലക്ഷ്യം. Android first ആയിരിക്കുമ്പോഴും iOS support പിന്നീട് ചേർക്കാൻ കഴിയുന്ന രീതിയിൽ platform-specific code വേർതിരിക്കണം.

## 5.2 App Navigation

പ്രധാന bottom navigation:

1. Home
2. Library / Rack
3. Search
4. Notifications
5. Profile

Navigation labels English ആയിരിക്കാം. Magazine titles, article titles, author names, article content എന്നിവ മലയാളത്തിലായിരിക്കണം.

## 5.3 Splash Screen

- BALAG logo.
- App name.
- Brand colors.
- Loading state.
- App initialization.
- Existing valid session ഉണ്ടെങ്കിൽ Home-ലേക്ക്; ഇല്ലെങ്കിൽ Login-ലേക്ക്.

## 5.4 Login and Registration

- Country code default +91.
- Mobile number input.
- Phone number validation.
- Send OTP action.
- OTP entry screen.
- Resend OTP with cooldown.
- OTP expiry and invalid OTP feedback.
- Successful verification ശേഷം profile incomplete ആണെങ്കിൽ profile completion.
- Existing account ആണെങ്കിൽ നേരിട്ട് Home.
- Login failure-ന് വ്യക്തമായ error message.
- OTP rate limiting and abuse protection.

OTP delivery provider SMS അല്ലെങ്കിൽ WhatsApp OTP ആയി തിരഞ്ഞെടുക്കാം. Provider integration configuration വഴി നിയന്ത്രിക്കണം. OTP value ഒരിക്കലും client-side hardcode ചെയ്യരുത്; development-only mock mode production-ൽ പ്രവർത്തിക്കരുത്.

## 5.5 Reader Profile

Profile fields:

- Full name.
- Mobile number (verified).
- Place / location (optional).
- Email (optional).
- Profile image (optional).

Functions:

- View profile.
- Edit permitted fields.
- Save changes.
- Logout.
- Account deletion / support request process (organization policy അനുസരിച്ച്).

## 5.6 Home Screen

Home screen-ൽ:

- Greeting and reader name.
- Latest published issue.
- Latest issue cover.
- Issue month and year.
- Read Now action (access check കഴിഞ്ഞ്).
- Purchase / Subscribe action (access ഇല്ലെങ്കിൽ).
- Recently added articles or featured articles.
- Library shortcut.
- Subscription status summary.
- Notification indicator.
- Public information / announcement area.

Published അല്ലാത്ത issue-കൾ Reader App-ൽ കാണിക്കരുത്; preview അനുവദിച്ചാൽ അതിന്റെ പരിധി വ്യക്തമായി നിയന്ത്രിക്കണം.

## 5.7 Magazine Rack / My Library

- Year-wise grouping.
- Year തുറക്കുമ്പോൾ month-wise issues.
- Issue cover thumbnail.
- Malayalam issue title.
- Publication date.
- Access state: Available, Purchased, Subscription Access, Locked.
- Read / Continue Reading action.
- Purchased issue-കൾ library-യിൽ സ്ഥിരമായി ലഭ്യമാക്കുന്ന business rule വ്യക്തമാക്കണം.
- Annual subscription കാലാവധി കഴിഞ്ഞാൽ ആ subscription-ന്റെ entitlement അവസാനിക്കണം; എന്നാൽ പ്രത്യേകം വാങ്ങിയ single issue-ന്റെ access policy പ്രത്യേകം നിർവചിക്കണം.
- Pagination / lazy loading ഉപയോഗിക്കുക.

## 5.8 Issue Details

- Cover image.
- Malayalam title.
- Month and year.
- Volume / issue number.
- Short description.
- Article count.
- Article index.
- Purchase price (not entitled ആണെങ്കിൽ).
- Read Issue action.
- Buy Issue action.
- Subscription action.
- Access explanation.

## 5.9 Native Article Reader

ഇതാണ് Mobile App-ലെ പ്രധാന അനുഭവം.

Features:

- Malayalam Unicode article title.
- Subtitle.
- Author name.
- Publication / issue information.
- Featured image.
- Structured article body.
- Paragraphs, headings, quotations, lists, inline images.
- Font size increase / decrease.
- Light / dark reading theme.
- Reading progress indicator.
- Bookmark (Phase 1-ൽ ഉൾപ്പെടുത്തുന്നുവെങ്കിൽ).
- Previous / next article navigation.
- Back to issue index.
- Restore reading position.
- Share action policy: organization അനുവദിക്കുന്ന metadata/link മാത്രം share ചെയ്യുക; protected article content നേരിട്ട് export ചെയ്യരുത്.

Malayalam rendering-നായി Noto Sans Malayalam പോലുള്ള അനുയോജ്യമായ font ഉപയോഗിക്കുക. Line height, paragraph spacing, punctuation, mixed English/Malayalam content എന്നിവ ശരിയായി render ചെയ്യണം.

## 5.10 Offline Reading

- Reader-ന് access ഉള്ള issue-കളുടെ content മാത്രം offline cache ചെയ്യുക.
- Issue download / sync action.
- Download progress.
- Storage usage indication.
- Offline available badge.
- Network ഇല്ലാത്തപ്പോൾ cached content വായിക്കുക.
- Network ലഭിക്കുമ്പോൾ entitlement status, reading library എന്നിവ sync ചെയ്യുക.
- Logout ചെയ്യുമ്പോൾ local protected content-ന്റെ handling സുരക്ഷിതമായി നിർവചിക്കുക.
- മറ്റൊരു device-ൽ login ചെയ്താൽ server library അനുസരിച്ച് വീണ്ടും sync ചെയ്യുക.

Offline access expiry policy വ്യക്തമാക്കണം. Subscription കാലാവധി കഴിഞ്ഞാൽ previously cached content തുടർന്നും വായിക്കാമോ എന്നത് business rule ആയി അംഗീകരിക്കണം.

## 5.11 Content Protection

Android-ൽ `FLAG_SECURE` ഉപയോഗിച്ച് supported screens-ൽ screenshot / screen recording തടയാൻ ശ്രമിക്കാം.

കൂടുതൽ നിയന്ത്രണങ്ങൾ:

- Protected content app-private storage-ൽ സൂക്ഷിക്കുക.
- Public direct file URL ഒഴിവാക്കുക.
- Short-lived signed URLs അല്ലെങ്കിൽ authenticated content delivery.
- API entitlement check.
- Rooted / compromised device detection ഭാവിയിൽ പരിഗണിക്കാം.

**പരിധി:** Screenshot blocking, DRM എന്നിവ എല്ലാ ഉപകരണങ്ങളിലും എല്ലാ രീതിയിലുള്ള copying-ഉം പൂർണ്ണമായി തടയുമെന്ന് ഉറപ്പുനൽകാനാവില്ല. മറ്റൊരു ക്യാമറ ഉപയോഗിച്ച് screen പകർത്തുന്നത് തടയാനാവില്ല. ഈ ഫീച്ചറുകൾ deterrence/security controls ആയി കാണണം.

## 5.12 Legacy PDF Support

പഴയ ലക്കങ്ങൾ Unicode text ആക്കി മാറ്റുന്നതുവരെ PDF fallback അനുവദിക്കാം.

- PDF viewer app-നുള്ളിൽ.
- Access entitlement check.
- Direct download button ഇല്ല.
- Supported Android devices-ൽ screenshot restriction.
- PDF file R2-ൽ.
- Short-lived access URL / protected delivery.
- PDF unavailable ആണെങ്കിൽ വ്യക്തമായ error.

## 5.13 Search

- Article title search.
- Author search.
- Keyword search.
- Malayalam Unicode search.
- Search results-ൽ article title, author, issue, publication date.
- Search result തുറക്കുമ്പോൾ entitlement check.
- Search results pagination.
- Empty and no-results states.

Phase 1-ൽ keyword/full-text search മാത്രം. Semantic AI search Phase 2.

## 5.14 Subscription and Purchase

Mobile App-ൽ കുറഞ്ഞത് രണ്ട് purchase types:

1. Annual Subscription.
2. Single Issue Purchase.

Custom duration plan പിന്നീട് configuration വഴി ഉൾപ്പെടുത്താമെങ്കിലും Phase 1 pricing policy അംഗീകരിച്ചശേഷം മാത്രം UI-യിൽ കാണിക്കുക.

Subscription screen:

- Available plan.
- Price.
- Validity period.
- Benefits.
- Terms.
- Continue / Subscribe button.

Single issue purchase:

- Issue title and cover.
- Price.
- Purchase confirmation.
- Payment initiation.
- Success / failure state.

## 5.15 Payment Flow

1. Reader plan അല്ലെങ്കിൽ issue തിരഞ്ഞെടുക്കുന്നു.
2. App backend-ൽ payment order create ചെയ്യുന്നു.
3. Gateway checkout തുറക്കുന്നു.
4. Reader payment പൂർത്തിയാക്കുന്നു.
5. Gateway webhook server-ലേക്ക് അയയ്ക്കുന്നു.
6. Server-side signature verification നടത്തുന്നു.
7. Transaction success സ്ഥിരീകരിക്കുന്നു.
8. Subscription / issue entitlement activate ചെയ്യുന്നു.
9. App payment status refresh ചെയ്ത് confirmation കാണിക്കുന്നു.

Client-side success callback മാത്രം ആശ്രയിച്ച് entitlement activate ചെയ്യരുത്.

Payment statuses:

- Pending.
- Success.
- Failed.
- Cancelled.
- Refunded (gateway capability അനുസരിച്ച്).

Duplicate webhook, repeated callback, network retry എന്നിവയിൽ double subscription / duplicate entitlement ഉണ്ടാകരുത്.

## 5.16 My Subscription and Payment History

- Current plan.
- Start date.
- End date.
- Active / Expired status.
- Purchased issue history.
- Payment history.
- Transaction reference.
- Amount.
- Payment status.
- Renewal / purchase action.

## 5.17 Notifications

- New issue published.
- Subscription confirmation.
- Payment confirmation.
- Subscription expiry reminder (policy അംഗീകരിച്ചാൽ).
- Important system announcements.

Push notifications Phase 1-ൽ നിർബന്ധമല്ലെങ്കിൽ WhatsApp + in-app notification മതിയാകും. Push notifications പിന്നീട് ചേർക്കാവുന്ന വിധം architecture തയ്യാറാക്കണം.

## 5.18 Error, Empty and Loading States

ഓരോ പ്രധാന screen-നും:

- Loading skeleton / indicator.
- Network error.
- Unauthorized / session expired.
- No content.
- No subscription.
- Payment pending.
- Payment failed.
- Offline mode.
- Retry action.

---

# 6. Public Website and Web Reader

## 6.1 Public Landing Website

- BALAG introduction.
- Al Kawthar Ulama Council / publication information (approved copy only).
- Latest issue preview.
- App download link.
- Subscription information.
- Contact and support details.
- Public article submission entry point.
- SEO metadata.
- Responsive design.

## 6.2 Public Article Submission Portal

Writer / contributor-ന്:

- Mobile number + OTP registration.
- Profile completion.
- Article title.
- Subtitle (optional).
- Article category / subject.
- Intended issue or month.
- Rich-text Malayalam article content.
- Optional cover / inline images.
- Note to editor.
- Save draft (if enabled).
- Submit for review.
- Submission confirmation.
- Submission history.
- Status tracking.
- Editor feedback display, if provided.

Submission form-ൽ spam protection, validation, file type and size limits എന്നിവ വേണം.

## 6.3 Web Reader

App ഇല്ലാത്ത വായനക്കാർക്കുള്ള browser reading experience.

Flow:

1. WhatsApp Read link അല്ലെങ്കിൽ website issue link തുറക്കുക.
2. Issue/article information കാണിക്കുക.
3. Login ഇല്ലെങ്കിൽ mobile number നൽകുക.
4. OTP verify ചെയ്യുക.
5. Server entitlement check നടത്തുക.
6. Access ഉണ്ടെങ്കിൽ reader open ചെയ്യുക.
7. Access ഇല്ലെങ്കിൽ subscription / purchase page കാണിക്കുക.

Web Reader requirements:

- Responsive layout.
- Malayalam typography.
- Article index.
- Reading progress.
- Font size controls.
- Light / dark theme (if included).
- Previous / next article.
- Protected content delivery.
- Session expiry handling.

---

# 7. Admin Panel – Functional Requirements

## 7.1 Admin UI Principles

- Desktop-first, responsive layout.
- English admin interface.
- Malayalam content preview and editing.
- Sidebar navigation.
- Role-aware menu visibility.
- Search, filters, pagination.
- Confirmation dialogs for destructive actions.
- Clear success / error feedback.
- Audit trail for sensitive actions.

## 7.2 Admin Dashboard

Dashboard widgets:

- Total registered readers.
- Active subscribers.
- Expired subscribers.
- Annual subscribers.
- Single issue purchasers.
- New registrations for selected period.
- Published issues count.
- Articles awaiting review.
- Draft / scheduled issues.
- Total gross collections.
- Refunds.
- Gateway charges.
- WhatsApp notification cost.
- Net collection / balance summary.

Dashboard filters:

- Today.
- This week.
- This month.
- Custom date range.

Dashboard values must be based on actual server data, not hardcoded sample values.

## 7.3 Article Submission Inbox

- List all incoming submissions.
- Filter by status.
- Search by title, author, phone, category.
- View submission details.
- Open article content.
- Review submitted images.
- Assign to editor (if required).
- Add internal notes.
- Send correction feedback.
- Change status.
- Reject with reason.
- Approve for issue building.

Statuses:

- DRAFT.
- SUBMITTED.
- UNDER_REVIEW.
- CORRECTION_REQUESTED.
- APPROVED.
- REJECTED.
- PUBLISHED.

Status transitions must be controlled. For example, a rejected article should not be included in an issue unless it is resubmitted and approved.

## 7.4 Article Editor

Use Tiptap or another maintained rich-text editor suitable for Unicode Malayalam.

Editor capabilities:

- Title and subtitle.
- Author selection / author details.
- Paragraph.
- Heading levels.
- Bold / italic / underline.
- Ordered and unordered lists.
- Blockquote.
- Links.
- Inline image.
- Image caption / alternative text.
- Undo / redo.
- Draft save.
- Preview.
- Print-friendly view.
- Plain-text extraction for search.
- Content validation.

Image upload must use server-authorized upload flow to Cloudflare R2. Do not expose R2 secret keys in browser code.

## 7.5 Print-Friendly View

Editors need a clean print view for proofreading.

- Hide admin navigation and editing controls.
- Display title, author, date, and article content.
- Use print-safe typography.
- Avoid unnecessary background colors.
- Page-break handling for images and headings.
- Browser print action.

This is a proofreading aid, not a DTP replacement in Phase 1.

## 7.6 Issue Management

Admin can:

- Create new issue.
- Set Malayalam issue title.
- Set month and year.
- Set volume and issue number.
- Upload cover image.
- Add short description.
- Configure single issue price.
- Set issue visibility / status.
- Edit issue metadata.
- Preview issue.
- Archive an issue (with appropriate access rules).

Issue uniqueness and publication rules must be enforced by backend validation.

## 7.7 Issue Builder

- View approved articles.
- Search and filter approved articles.
- Select articles for an issue.
- Drag and drop ordering.
- Set article order.
- Preview complete issue.
- Remove article from issue (without deleting original article).
- Prevent unapproved articles from being published.
- Validate issue completeness before publish.

## 7.8 Publishing and Scheduling

Issue states:

- DRAFT.
- READY_FOR_REVIEW.
- SCHEDULED.
- PUBLISHED.
- ARCHIVED.

Functions:

- Save draft.
- Preview as reader.
- Publish now.
- Schedule publication date and time.
- Edit scheduled time.
- Cancel scheduled publication.
- Publish with permission check.
- Record who published and when.
- Trigger notification job only after successful publication.

Publishing should be idempotent. Repeated scheduler execution must not publish the same issue repeatedly or enqueue duplicate notifications.

## 7.9 Subscriber Management

- Subscriber directory.
- Search by name / mobile number.
- Filter active / expired.
- Filter by subscription type.
- View profile.
- View subscription history.
- View purchased issues.
- View payment history.
- View entitlement status.
- Add manual subscription (permission controlled).
- Extend / correct subscription (with reason and audit record).
- Export permitted subscriber data.
- Avoid exposing full personal data to roles that do not need it.

## 7.10 Subscription Plan Management

- View available plans.
- Enable / disable a plan.
- Configure display name and description.
- Configure amount.
- Configure validity rule.
- Configure plan availability.
- Configure single issue pricing policy.
- Display pricing clearly to readers.

Pricing changes must not silently alter historical transactions. The amount charged at purchase time must remain available as a transaction record.

## 7.11 Payment Management

- Payment transaction list.
- Search by transaction / order ID.
- Filter by status and date.
- View reader details.
- View gateway response references.
- Verify webhook processing status.
- View failed payments.
- View refunds where supported.
- Reconciliation support.
- Export payment report.

Manual payment status override must be restricted to authorized users and require a reason. It must not bypass audit logging.

## 7.12 Accounts and Finance

The finance module is an operational management ledger for magazine-related income and expenses.

Income categories may include:

- Annual subscription.
- Single issue purchase.
- Other approved income.

Expense categories may include:

- Printing / publishing.
- Editorial / content.
- Hosting / infrastructure.
- Payment gateway charges.
- WhatsApp / SMS costs.
- Operational expenses.
- Other expenses.

Functions:

- Add income entry.
- Add expense entry.
- Edit permitted entries.
- Categorize transactions.
- Attach reference / note.
- Filter by date and category.
- Monthly summary.
- Annual summary.
- Gross collections.
- Gateway charges.
- Refunds.
- Net received amount.
- Total expenses.
- Net balance.
- Export reports.

Clarification: this module is not automatically a full statutory accounting or double-entry accounting system. That would require a separately approved scope.

## 7.13 WhatsApp Notification Management

- Configure WhatsApp Business integration.
- Store credentials securely server-side.
- Select eligible subscriber audience.
- Use approved message templates.
- Send issue announcement after publication.
- Include deep link / web reader link.
- Track queued, sent, delivered, read, failed statuses where provider supplies them.
- Retry temporary failures with limits.
- Avoid sending duplicates.
- View delivery logs.
- Track estimated / actual notification costs where available.
- Support manual resend for authorized admins.

A WhatsApp message should not contain the full protected magazine content. It should contain a concise announcement and a secure Read link.

## 7.14 Reports

Reports:

- Subscriber growth.
- Active vs expired subscribers.
- Annual subscriptions.
- Single issue purchases.
- Issue-wise sales.
- Payment status report.
- Revenue by period.
- Expense by category.
- Gateway fee summary.
- Notification delivery report.
- Article submission and editorial status report.
- Publishing history.

Export options can include CSV initially. PDF exports may be added if required.

## 7.15 User and Role Management

- Create admin/editor/accountant users.
- Assign roles.
- Enable / disable account.
- Reset / revoke sessions as supported.
- Permission matrix.
- Audit log.
- Prevent self-escalation of permissions.
- Super Admin-only sensitive settings.

## 7.16 Settings

- Magazine name and branding.
- Logo and app assets.
- Contact details.
- Support information.
- Default language / locale.
- Subscription configuration.
- Payment gateway configuration status.
- WhatsApp integration status.
- OTP provider configuration status.
- Terms and privacy policy links.
- Publishing defaults.

Secret keys must be managed through environment variables or secure secret management, not stored as readable settings values.

---

# 8. Subscription Business Rules

The product supports two core purchase models in Phase 1.

## 8.1 Annual Subscription

- Reader purchases an annual plan.
- Payment must be verified server-side.
- Subscription validity begins according to the approved start-date policy.
- Eligible issues within the validity period become readable.
- Expired subscription does not grant access to future issues.
- Renewal creates a new transaction and entitlement period.
- Renewal overlap / extension rules must be defined.

## 8.2 Single Issue Purchase

- Reader selects a specific published issue.
- Payment is verified.
- Entitlement is granted for that issue.
- The issue appears in My Library.
- The business must decide whether single-issue access is permanent or time-limited. Recommended default: permanent access to the purchased issue, subject to the platform's published terms.

## 8.3 Access Control

Every protected issue/article request must be checked server-side.

Access may be granted through:

- Active annual subscription covering the issue.
- Successful single issue purchase.
- Explicit administrator-granted entitlement (audited).

Do not rely on hidden buttons or client-side flags for access control.

## 8.4 Pricing Decisions Requiring Approval

The initial proposal mentioned monthly, custom-duration and annual plans, while the supplied Phase 1 blueprint specifically defines Annual Subscription and Single Issue Purchase. Final production pricing and plan types must be confirmed by the organization before implementation.

The system should support configurable pricing rather than hardcoding prices in the mobile app.

---

# 9. Payment and Financial Integrity

## 9.1 Payment Provider

Razorpay or Cashfree may be selected after account, fee, settlement, webhook and mobile checkout requirements are reviewed.

Payment methods expected:

- UPI.
- Debit / credit cards.
- Net banking.
- Other methods supported by the selected gateway.

## 9.2 Payment Processing Rules

- Create order only on backend.
- Never expose gateway secret keys to client.
- Verify webhook signature.
- Verify amount and currency.
- Match gateway order to internal purchase.
- Make webhook processing idempotent.
- Activate entitlement only after verified success.
- Record failed and cancelled attempts.
- Handle delayed webhook delivery.
- Support reconciliation.

## 9.3 Financial Reporting

Show separately:

- Gross payment amount.
- Gateway fee.
- Refund amount.
- Net settlement (where settlement data is available).
- Other income.
- Operating expenses.
- Net balance.

Do not treat gateway payment success as identical to bank settlement.

---

# 10. WhatsApp and Background Processing

## 10.1 Event-driven workflow

When an issue is published:

1. Validate issue state and publishing permission.
2. Mark issue as published.
3. Record publication timestamp.
4. Create a notification job.
5. Identify eligible subscribers.
6. Generate secure reader links.
7. Send approved WhatsApp template messages.
8. Process delivery callbacks.
9. Record results.
10. Retry temporary failures under controlled limits.

## 10.2 Background Worker Responsibilities

A separate Node.js worker process in the same TypeScript codebase should handle:

- Scheduled issue publishing.
- WhatsApp message queue.
- Retry failed notification jobs.
- Subscription expiry reminders (if approved).
- Cleanup / maintenance jobs.
- Other non-interactive tasks.

Do not depend on a user visiting a page to execute scheduled publishing. Use a reliable scheduler / cron trigger that invokes an authenticated job endpoint or worker task.

## 10.3 Reliability Requirements

- Job idempotency.
- Retry with exponential backoff where suitable.
- Maximum retry count.
- Dead-letter / failed job visibility.
- Delivery status tracking.
- Duplicate prevention.
- Operational logs.

---

# 11. Technical Architecture

## 11.1 Recommended Architecture

The preferred Phase 1 architecture is a TypeScript-first stack:

- Next.js App Router for Admin Panel, Public Website, Web Reader and server-side application logic.
- Next.js Route Handlers for versioned REST API used by the mobile app and external integrations.
- React Native Community CLI (without Expo) for the Android-first mobile app.
- Neon PostgreSQL as the primary application database.
- Neon Auth / Better Auth as the authentication option, subject to Indian phone OTP provider and React Native compatibility verification.
- Cloudflare R2 for images, magazine covers and legacy PDF files.
- Node.js background worker for scheduled and asynchronous processing.
- Razorpay or Cashfree for payments.
- Meta WhatsApp Business Cloud API for notifications.

## 11.2 Full Next.js – Responsibilities

Next.js handles:

- Admin UI.
- Public website.
- Web Reader.
- Server Components.
- Server-side data access.
- Route Handlers / REST API.
- Authentication integration.
- Authorization checks.
- Business service orchestration.
- Upload authorization and signed URL generation.
- Payment order creation.
- Payment webhook endpoints.
- Publishing commands.
- Integration with background job system.

Server Components should call server-side service functions directly rather than making unnecessary HTTP calls to the same application's own API. Route Handlers should expose the API needed by mobile and external clients.

## 11.3 React Native – Responsibilities

- Native Android application.
- iOS-ready project structure.
- API communication with Next.js REST endpoints.
- Authentication session management.
- Secure token storage.
- Native reading interface.
- Offline content cache.
- Android screenshot / recording deterrence.
- Payment gateway mobile checkout integration as supported by the chosen provider.
- App navigation and deep links.

React Native Community CLI is the selected approach; Expo is not required. Native build configuration and dependency compatibility must be managed explicitly.

## 11.4 Database and Authentication

Primary database: Neon PostgreSQL.

Authentication choice must be finalized after a proof of concept covering:

- Indian +91 phone number support.
- OTP delivery provider integration.
- OTP expiry and resend rules.
- React Native client integration.
- Next.js server integration.
- Session and token verification.
- Logout and token revocation.
- Admin role support.

Neon Auth / Better Auth may be evaluated. If managed Neon Auth does not meet the required phone OTP delivery and client integration needs, use Better Auth with a suitable SMS provider or another approved authentication provider. Do not select a provider based only on the existence of a phone-number plugin.

## 11.5 File Storage

Cloudflare R2 is intended for:

- Magazine cover images.
- Article images.
- Author images (if used).
- Legacy PDF files.
- Other approved media.

Requirements:

- Private/public access policy by file type.
- Signed upload URLs.
- File type and size validation.
- Image optimization.
- Secure read access for protected documents.
- No R2 secret keys in browser or mobile app.
- Store object references in application records; do not store large files inside PostgreSQL.

## 11.6 API Design

Use versioned REST endpoints.

Illustrative endpoint groups:

### Authentication

- `POST /api/v1/auth/send-otp`
- `POST /api/v1/auth/verify-otp`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/session`

### Profile

- `GET /api/v1/profile`
- `PATCH /api/v1/profile`

### Issues and Reader

- `GET /api/v1/issues`
- `GET /api/v1/issues/:issueId`
- `GET /api/v1/issues/:issueId/articles`
- `GET /api/v1/articles/:articleId`
- `GET /api/v1/library`
- `GET /api/v1/search`

### Subscriptions and Payments

- `GET /api/v1/subscription-plans`
- `GET /api/v1/subscriptions/me`
- `POST /api/v1/purchases/issue`
- `POST /api/v1/payments/create-order`
- `POST /api/v1/payments/webhook`
- `GET /api/v1/payments/:paymentId`

### Writer Portal

- `POST /api/v1/writer/articles`
- `GET /api/v1/writer/articles`
- `PATCH /api/v1/writer/articles/:articleId`
- `POST /api/v1/writer/articles/:articleId/submit`

### Admin

- `GET /api/v1/admin/dashboard`
- `GET /api/v1/admin/submissions`
- `PATCH /api/v1/admin/articles/:articleId/status`
- `POST /api/v1/admin/issues`
- `PATCH /api/v1/admin/issues/:issueId`
- `POST /api/v1/admin/issues/:issueId/publish`
- `POST /api/v1/admin/issues/:issueId/schedule`
- `GET /api/v1/admin/subscribers`
- `GET /api/v1/admin/payments`
- `GET /api/v1/admin/finance`
- `GET /api/v1/admin/notifications`

These are functional API contracts to guide implementation; final request and response payloads must be documented separately. Do not expose admin endpoints without server-side role checks.

## 11.7 API Response and Validation Standards

- Consistent success response format.
- Consistent error response format.
- Input validation on server.
- Request size limits.
- Pagination.
- Filtering and sorting allowlists.
- Rate limiting.
- Request correlation ID.
- Structured server logs.
- No sensitive secrets in logs.
- API versioning.

## 11.8 Suggested Web Libraries

Final library versions should be checked at implementation time.

- Next.js App Router.
- TypeScript.
- Tailwind CSS.
- shadcn/ui.
- React Hook Form.
- Zod.
- Tiptap.
- TanStack Table where appropriate.
- A maintained chart library for finance dashboards.
- Prisma or another approved PostgreSQL data-access approach, selected after a small proof of concept.

## 11.9 Suggested Mobile Libraries

Final compatibility must be verified with the chosen React Native version.

- React Native Community CLI.
- TypeScript.
- React Navigation.
- TanStack Query.
- React Hook Form.
- Zod.
- Secure token storage compatible with native platforms.
- SQLite or MMKV for local cache, based on offline data needs.
- Native PDF viewer only for legacy PDF support.
- Native screenshot protection module / Android `FLAG_SECURE` integration.

## 11.10 Monorepo and Code Sharing

Use a single Git repository with separate application directories.

Suggested structure:

```text
al-balagh-platform/
├── apps/
│   ├── web/
│   │   ├── app/
│   │   │   ├── (public)/
│   │   │   ├── (reader)/
│   │   │   ├── admin/
│   │   │   └── api/v1/
│   │   ├── components/
│   │   ├── features/
│   │   ├── server/
│   │   └── package.json
│   │
│   └── mobile/
│       ├── android/
│       ├── ios/
│       ├── src/
│       │   ├── navigation/
│       │   ├── screens/
│       │   ├── components/
│       │   ├── features/
│       │   ├── services/
│       │   ├── storage/
│       │   └── theme/
│       └── package.json
│
├── workers/
│   └── background/
│       ├── src/
│       │   ├── jobs/
│       │   ├── queues/
│       │   └── integrations/
│       └── package.json
│
├── packages/
│   ├── api-client/
│   ├── shared-types/
│   ├── validation/
│   └── design-tokens/
│
├── docs/
│   ├── product/
│   ├── architecture/
│   ├── api/
│   ├── testing/
│   └── operations/
│
├── package.json
├── pnpm-workspace.yaml
└── README.md
```

Share only platform-neutral types, validation rules and API client code. Do not import Next.js server-only modules into React Native.

---

# 12. Security, Privacy and Access Control

Security must be implemented at API and service layers, not only in the UI.

## 12.1 Authentication

- OTP verification.
- Secure session / token handling.
- Token expiry.
- Logout.
- Session revocation where supported.
- OTP rate limits.
- Brute-force protection.
- Secure storage on mobile.

## 12.2 Authorization

- Role-based permissions.
- Resource ownership checks.
- Subscriber entitlement checks.
- Admin route protection.
- Accountant access limited to finance functions.
- Editor access limited to editorial functions unless separately granted.

## 12.3 Payments

- Server-side webhook signature verification.
- Idempotent processing.
- No client-side secret keys.
- Amount and currency validation.
- Audit trail for manual overrides.

## 12.4 Content Protection

- Private storage for protected files.
- Short-lived signed URLs.
- Entitlement check before delivery.
- No direct public URLs for paid content.
- Screenshot deterrence on Android.
- Clear statement that technical controls cannot prevent every form of copying.

## 12.5 Privacy

- Collect only required user data.
- Restrict personal data visibility.
- Protect phone numbers and payment references.
- Define retention and deletion policy.
- Provide privacy policy and terms.
- Avoid logging OTP values, access tokens or payment secrets.

---

# 13. UX, Branding and Language Requirements

## 13.1 Language Rules

- Admin Panel UI: English.
- Mobile App UI: English labels are acceptable.
- Magazine identity: Malayalam.
- Issue titles: Malayalam.
- Article titles and content: Malayalam.
- Author names: as supplied by the publication.
- Public website content: Malayalam-first, with English labels where needed.

## 13.2 Typography

- Malayalam: Noto Sans Malayalam or another verified Malayalam font.
- English: Poppins or a comparable clean sans-serif.
- Verify conjuncts, chillus, vowel signs, punctuation and mixed-language rendering.
- Avoid clipped text and overly tight line height.

## 13.3 Reading Experience

- Distraction-free.
- Comfortable line length.
- Adjustable text size.
- Clear headings and paragraph spacing.
- Optimized image dimensions.
- Accessible contrast.
- Dark mode if included.
- Preserve reading position.

## 13.4 Design System

Create reusable tokens and components:

- Brand colors.
- Typography scale.
- Spacing scale.
- Radius and elevation.
- Buttons.
- Inputs.
- Cards.
- Badges.
- Dialogs.
- Navigation.
- Empty states.
- Loading states.
- Error states.

Mobile and web may have platform-appropriate layouts but should share brand identity.

---

# 14. Performance and Scalability

The initial release should be economical but should not rely on architectural shortcuts that make future growth difficult.

Requirements:

- Paginated issue and article lists.
- Lazy-loaded images.
- Responsive image variants.
- Cache public issue metadata.
- Cache static assets via CDN.
- Avoid loading full issue content unnecessarily.
- Use database connection pooling.
- Indexing and query optimization to be handled in the separate database design.
- Background processing for bulk notifications.
- Rate limits on search and OTP endpoints.
- Monitor API latency and error rates.
- Load test critical endpoints before major public launch.

A future target of up to 500,000 registered users is a planning aspiration, not a guarantee of capacity from the initial free-tier setup. Actual concurrent users, monthly active users, reading traffic, storage and notification volume must be measured and infrastructure scaled accordingly.

---

# 15. Deployment and Environments

## 15.1 Environments

Maintain separate:

- Development.
- Staging / Testing.
- Production.

Do not use production payment credentials or real subscriber data in local development.

## 15.2 Suggested Deployment

- Next.js web application hosted on a Node.js-compatible platform or managed hosting.
- Background worker deployed as a separate long-running process.
- React Native Android builds generated through native Android build tooling.
- Neon PostgreSQL managed database.
- Cloudflare R2 media storage.
- Cloudflare DNS / WAF / proxy where appropriate.
- GitHub repository and CI workflows.

The web app and worker may share one repository and common packages, but must run as separate processes.

## 15.3 CI/CD

- Lint.
- Type check.
- Unit tests.
- Build.
- Dependency/security checks.
- Staging deployment.
- Production deployment after approval.
- Android build validation.
- Release versioning.

## 15.4 Environment Variables

Examples of configuration categories:

- Database connection.
- Authentication provider.
- OTP provider.
- Payment gateway public and secret credentials.
- Webhook signing secret.
- R2 account and bucket configuration.
- WhatsApp credentials.
- Application base URLs.
- Logging / monitoring configuration.

Never commit `.env` files containing secrets. Provide `.env.example` with placeholders only.

---

# 16. Testing and Quality Assurance

## 16.1 Functional Testing

Test each role and workflow:

- Reader registration and login.
- OTP expiry and resend.
- Profile editing.
- Writer submission.
- Editor review and correction.
- Article approval.
- Issue building.
- Issue ordering.
- Scheduled publishing.
- Subscription purchase.
- Single issue purchase.
- Payment success and failure.
- Webhook retry.
- Entitlement validation.
- Web Reader OTP access.
- Offline sync.
- WhatsApp notification delivery.
- Finance entries and reports.
- Role permission restrictions.

## 16.2 Mobile Testing

- Multiple Android screen sizes.
- Low-memory device behavior.
- Malayalam font rendering.
- Offline reading.
- App restart and session restore.
- Deep links.
- Screenshot restriction behavior.
- File/cache cleanup.
- Network switching.
- Payment return flow.

## 16.3 Web Testing

- Desktop, tablet and mobile layouts.
- Browser compatibility.
- Admin permissions.
- Rich-text editor.
- Print-friendly view.
- Search and pagination.
- Reader entitlement.
- Session expiry.
- Upload validation.

## 16.4 Security Testing

- Unauthorized API access.
- Role escalation attempts.
- Access to another user's data.
- Expired subscription access.
- Forged payment callbacks.
- Duplicate webhook delivery.
- Upload of unsupported file types.
- Rate limit enforcement.
- Secret exposure checks.

## 16.5 Acceptance Criteria

A feature is complete only when:

1. UI is implemented.
2. API / service logic is implemented.
3. Validation is implemented.
4. Authorization is verified.
5. Loading, empty and error states exist.
6. Relevant tests pass.
7. Documentation is updated.
8. No hardcoded production data remains.
9. End-to-end workflow is verified.

---

# 17. Vibe Coding Implementation Rules

This project will be developed with AI-assisted coding. AI tools must follow the architecture and must not invent new patterns for each module.

## 17.1 Mandatory Rules

- Read project documentation before changing code.
- Follow the existing folder structure.
- Use TypeScript strict mode.
- Avoid `any` unless justified.
- Reuse shared components.
- Keep business logic out of UI components.
- Keep server-only code separate from client code.
- Validate all external input.
- Check authorization on the server.
- Never hardcode secrets.
- Never use mock data in production paths.
- Do not create duplicate API clients.
- Do not create a second backend framework without approval.
- Do not modify unrelated modules when implementing a feature.
- Add tests for critical business logic.
- Update documentation after changes.

## 17.2 Module Development Sequence

For each module:

1. Review the functional requirements.
2. Confirm user roles and permissions.
3. Define API contract.
4. Define data requirements (without improvising the approved schema).
5. Implement server-side service logic.
6. Implement API endpoint.
7. Implement admin / web UI.
8. Implement mobile integration if applicable.
9. Add tests.
10. Verify end-to-end behavior.
11. Update progress documentation.

## 17.3 AI Must Not

- Assume a payment succeeded based on client callback.
- Grant access based on client-side subscription state.
- expose R2 credentials.
- expose OTP or payment secrets in logs.
- bypass editorial approval.
- publish duplicate notifications.
- create unapproved subscription plans.
- silently change pricing rules.
- remove existing functionality without approval.
- generate database schema independently of the separate Database Design Document.

---

# 18. Suggested Development Roadmap

The roadmap below is a dependency-based sequence, not a guaranteed calendar estimate.

## Phase A – Foundation

- Repository and workspace setup.
- Next.js application setup.
- React Native Community CLI setup.
- Shared package configuration.
- Environment configuration.
- Neon connectivity.
- R2 connectivity.
- Authentication proof of concept.
- CI checks.

## Phase B – Identity and Roles

- OTP provider integration.
- Reader authentication.
- Writer profile.
- Admin authentication.
- Role-based access.
- Session handling.

## Phase C – Editorial Platform

- Public submission portal.
- Submission inbox.
- Article editor.
- Review workflow.
- Image upload.
- Print view.
- Issue management.
- Issue Builder.
- Preview and publishing.

## Phase D – Reader Experience

- Landing page.
- Reader home.
- Issue rack.
- Issue details.
- Article reader.
- Search.
- Web Reader.
- Entitlement enforcement.

## Phase E – Commercial Functions

- Subscription plan management.
- Single issue purchase.
- Payment gateway.
- Webhooks.
- Subscriber dashboard.
- Payment history.
- Renewal / expiry logic.

## Phase F – Operations

- Accounts and finance.
- WhatsApp integration.
- Notification queue.
- Scheduled publishing.
- Reports.
- Audit logs.

## Phase G – Mobile Release

- Android native app.
- Offline reading.
- Screenshot deterrence.
- Deep links.
- Device testing.
- Play Store assets.
- AAB build.
- Internal testing.
- Production release.

## Phase H – Stabilization

- End-to-end testing.
- Security review.
- Performance testing.
- Backup verification.
- Admin training.
- Editorial team training.
- Production handover.

---

# 19. Phase 2 – Future Roadmap

## 19.1 AI Semantic Search and RAG

Readers and scholars may search the magazine archive using Malayalam, English or Manglish natural-language queries.

Examples:

- "ഹജ്ജിനെക്കുറിച്ചുള്ള പഴയ ലേഖനങ്ങൾ കണ്ടെത്തുക"
- "Hajj സംബന്ധിച്ച ലേഖനങ്ങൾ"
- "ഖുതുബയിൽ കുടുംബജീവിതത്തെക്കുറിച്ച് ഉപയോഗിക്കാവുന്ന റഫറൻസുകൾ"

The system should return relevant articles with:

- Article title.
- Author.
- Issue month and year.
- Relevant excerpt.
- Link to the original article.

AI answers must be grounded in published magazine content and show references. It must not fabricate religious references or present generated content as an original magazine article.

## 19.2 iOS Application

The React Native codebase should be maintained with iOS compatibility in mind. iOS release requires:

- Xcode build and signing.
- Apple Developer account.
- iOS-specific permission review.
- Payment policy review.
- App Store metadata and review.
- Device testing.

## 19.3 Agency Portal

Potential capabilities:

- Agency account.
- Add subscribers.
- Track subscriptions.
- Track collections.
- Commission calculation.
- Agency performance reports.
- Role and territory permissions.

This is not part of Phase 1.

---

# 20. Business Decisions to Confirm Before Development

The following items need written approval from the organization before implementation.

| No. | Decision | Options / Clarification |
|---|---|---|
| 1 | Subscription model | Annual + Single Issue, or monthly/custom duration too |
| 2 | Annual validity | Calendar year or 12 months from purchase |
| 3 | Single issue access | Permanent or time-limited |
| 4 | Price | Annual and per-issue prices |
| 5 | Free preview | Whether non-subscribers can read sample articles |
| 6 | Writer submission | Open to public or invite-only |
| 7 | Editorial workflow | Who can approve and who can publish |
| 8 | Scheduled publishing | Time zone and publishing authority |
| 9 | Offline access | Whether cached content remains after subscription expiry |
| 10 | Screenshot protection | Required screens and accepted limitations |
| 11 | Legacy PDFs | Which archive issues need PDF fallback |
| 12 | WhatsApp audience | All active subscribers or issue-specific eligible users |
| 13 | OTP provider | SMS or WhatsApp OTP provider |
| 14 | Payment gateway | Razorpay or Cashfree |
| 15 | Finance scope | Operational income/expense ledger or full accounting |
| 16 | Refund policy | Refund rules and who can approve |
| 17 | App branding | Final logo, colors, store name and publisher details |
| 18 | Content migration | Who converts existing printed/PDF issues into Unicode articles |

Do not make assumptions about these business rules in production code. Use configuration only where the rule is genuinely configurable; otherwise obtain approval.

---

# 21. Phase 1 Definition of Done

Phase 1 may be considered ready for handover when:

- Admin can securely log in.
- Authorized staff can create and manage articles.
- Writers can submit articles.
- Editors can review and approve articles.
- Admin can create issues and order articles.
- Authorized users can publish or schedule issues.
- Published issues appear in the Reader App and Web Reader.
- Readers can register and log in using verified OTP.
- Readers can buy an annual subscription or a single issue.
- Payments are verified server-side.
- Entitlements are enforced on all protected content.
- Subscribers can access their library.
- Android users can read Malayalam articles comfortably.
- Approved offline reading works.
- WhatsApp issue announcements are queued and tracked.
- Admin can manage subscribers.
- Admin / Accountant can view income and expenses according to permissions.
- Critical reports are available.
- Security and end-to-end tests pass.
- Production deployment, backup and operational documentation are complete.

---

# 22. Final Architecture Decision

The recommended Phase 1 direction is:

| Layer | Selected Direction |
|---|---|
| Web Framework | Next.js App Router |
| Language | TypeScript |
| Admin Panel | Next.js |
| Public Website | Next.js |
| Web Reader | Next.js |
| Mobile App | React Native Community CLI |
| Expo | Not required |
| Backend API | Next.js Route Handlers |
| Business Logic | Shared server-side TypeScript services |
| Background Processing | Separate Node.js worker process |
| Database | Neon PostgreSQL |
| Authentication | Neon Auth / Better Auth after OTP proof of concept |
| Media Storage | Cloudflare R2 |
| Rich Text Editor | Tiptap |
| Payment | Razorpay / Cashfree |
| WhatsApp | Meta WhatsApp Business Cloud API |
| Repository | Monorepo |
| Package Manager | pnpm |
| Source Control | GitHub |

This architecture keeps the web system in a unified Next.js / TypeScript codebase while maintaining a separate native React Native application. Both clients use the same versioned API and shared business rules.

The system should begin as a modular application rather than a microservices architecture. Background tasks should run as a separate process, and future services such as AI search can be introduced when the product requires them.

**Important:** This document defines product behavior and technical direction. It deliberately does not define the database schema. Database schema, relations, indexes, constraints, migration strategy and seed data must be prepared as a separate approved document before database implementation.
