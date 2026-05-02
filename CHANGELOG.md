# Changelog

All notable changes to the **Tru-News** project will be documented in this file.




## [1.1.2] - 2026-04-23

### Major

- [Backend] Added Workflow Trigger Scheduler, to trigger the workflow everyday at a set time [9.00 A.M]

#### Bug Fixes

- Fixed an issue in the Navbar where 'Terminate Session' would appear when no users were logged in profile badge
- Fixed an issue when MyNews page would not show the user selected preferences
- Fixed an issue in the subscription page, where the option to CreateProfile would give an error
- [Backend] Fixed an issue when 'Send an Email' node would give recipient, dataRate issues.
- [Backend] Fixed an issue when the email sent to recipients would be empty.




## [1.1.1] - 2026-04-14

### Major

- Optimized TruNews for multi-platform use (Mobiles, Desktop, tablets)
- Added Hamburger Option for mobile view
- Functional Logic Implementation: Fully wired interactive components that were previously static mockups
- Transitioned to Freemium Model: Removed mandatory paywall to allow guest tier subscriptions and improve user onboarding

 #### Bug Fixes

 - Fixed an issue where, the animation for TruNews was bugged and was showing incorrectly
 - Fixed an issue where, the profile badge dynamic island would not display options correctly
 - Fixed an issue where, new user would not be redirected to subscription page


## [1.1.0] - 2026-03-25

### Major

- Complete UI Overhaul
- Added DarkMode with bluish inserts to make it look luxurious and simple
- Added functions for User Registration
- Added Dynamic User profile Island with an subtle animation to achieve the premium looks
- Added "Subscription Window" for existing and new user to update the feeds
- Added About Section of TruNews
- Added transition between pages
- Added Email Delivery option to enable users to get news on their registered email
- Added Paywall, to restrict non-subscriber from viewing customizable feeds
- Added a label to view whether a customer is subscriber or Visitor (Guest)
- [Backend] Added GetManyRows rows in n8n to fetch the emails of the registered users
- [Backend] Added Filter to sort users on the basis of who opted for email news
- [Backend] Added SendMail Node to enable the delivery of news through mail
- [Backend] Added Cron Node to send daily updates at a particular time.

## [1.0.0] - 2026-03-01
### Added
- Initial release of the Tru-News dashboard.
- Supabase integration for user profiles.
- Basic category selection logic.
