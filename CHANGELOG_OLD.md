# Older changelog entries
## 0.0.44 (2026-10-14)
* (BenAhrdt) Rebuild device-card details during the initial refresh even when the current source event is an already processed acknowledgement duplicate.

## 0.0.43 (2026-10-14)
* (BenAhrdt) Restore persisted device-card details after adapter restarts when unchanged source events are skipped as acknowledgement duplicates.

## 0.0.42 (2026-10-14)
* (BenAhrdt) Also suppress same-value acknowledgement events within one second when the preceding source event is only available in persisted monitoring data.

## 0.0.41 (2026-10-12)
* (BenAhrdt) Ignore same-value acknowledgement duplicates in update intervals; provide the standard functions `value.battery (standard)` (warning below 15, alarm below 10, 15-minute timeout), `indicator.alarm (standard)`, and `indicator.maintenance (standard)`, including role-based defaults for bulk state search. Function templates can be explicitly applied to all assigned monitored states.

## 0.0.40 (2026-10-12)
* (BenAhrdt) Improve bulk state-search suggestions: reuse configured state names and source-area target devices, then suggest source device or channel names without artificial global name suffixes.

## 0.0.39 (2026-10-09)
* (BenAhrdt) Restore language-dependent notification templates, quiet-period names, and notification previews in the adapter defaults; migrate built-in English/German values without overwriting custom templates.

## 0.0.38 (2026-10-09)
* (BenAhrdt) Add configurable absolute and percentage-change warning and alarm thresholds against the previous numeric value, with separate positive and negative directions and at least one direction always active; percentage thresholds are non-negative and not capped at 100%. Change-based notifications include the previous value. Add a global 10-second response time for invalid sources and values.
* (BenAhrdt) Use English defaults for notification templates and previews, localize dynamic Device Manager conflict messages, and remove the empty disclaimer section.

## 0.0.37 (2026-10-03)
* (BenAhrdt) Restore the ioBroker-recommended workflow concurrency configuration for repository checks.

## 0.0.36 (2026-10-03)
* (BenAhrdt) Keep main-branch test logs available when a release follows a regular push.

## 0.0.35 (2026-10-03)
* (BenAhrdt) Complete the supported admin translations for recurring reminders, notification quiet periods, and recovery states.

## 0.0.34 (2026-10-03)
* (BenAhrdt) Synchronize the supported admin translations with the current configuration strings and remove obsolete notification-template entries.

## 0.0.33 (2026-10-02)
* (BenAhrdt) Configure multiple notification quiet periods with optional end-of-pause summaries.

## 0.0.32 (2026-09-30)
* (BenAhrdt) Accept decimal values entered with either a point or comma for warning and alarm limits.
* (BenAhrdt) Add optional warning and alarm response-time suffixes to message-template placeholders.

## 0.0.31 (2026-09-29)
* Persist the notification collection period and its buffered events so an adapter restart continues the active pause and completes its summary.
* Recreate recurring reminder schedules on adapter startup so future reminder times continue after a restart.
* Add optional response times to warning and alarm limits and persist pending limit violations across adapter restarts.
* Infer bulk state target devices from matching source paths and report the affected state and reason for bulk-add validation conflicts.

## 0.0.30 (2026-09-26)
* Add cause-specific recovery templates for limit violations, timeouts, and invalid source/value states.
* Add configurable notification collection periods with priority-based summaries.
* Add the `{{function}}` placeholder to notification templates.

## 0.0.29 (2026-09-25)
* (BenAhrdt) Add configurable Cron-based reminders with a summary of all currently non-normal monitored states.

## 0.0.28 (2026-09-23)
* (BenAhrdt) Keep monitored state names unchanged in the edit dialog and add the recommended translations to generated object names.
* (BenAhrdt) Set generated monitored value states to the source state's `boolean` or `number` type.
* (BenAhrdt) Use the writable `level` role for notification-level states.
* (BenAhrdt) Use the `sensor` role for boolean monitored value states while keeping `value` for numeric states.

## 0.0.27 (2026-09-23)
* (BenAhrdt) Distinguish missing source IDs from invalid source values, add configurable invalid-value notifications, update the monitored value state first, and include the configured function in `info.message`.
* (BenAhrdt) Match notification-template header colors to their standard output categories.

## 0.0.26 (2026-09-22)
* (BenAhrdt) Link the historical changelog from the README.
* (BenAhrdt) Use only the general `info`, `warnung` and `alarm` categories for notification output while preserving the original event type in `info.message.type`.

## 0.0.25 (2026-09-21)
* (BenAhrdt) Exclude the historical changelog from the npm package and link to it from the README.

## 0.0.24 (2026-09-21)
* (BenAhrdt) Complete responsive widths for all Admin configuration fields.

## 0.0.23 (2026-09-21)
* (BenAhrdt) Fix responsive widths in the notification template settings.

## 0.0.22 (2026-09-21)
* (BenAhrdt) Require Admin 8 or newer, complete adapter metadata and required language entries, and update repository checks and scheduled dependency updates
* (BenAhrdt) Add a link from the instance configuration to the Device Manager tab

## 0.0.21 (2026-09-21)
* (BenAhrdt) Add per-state notification levels with acknowledgements and document their values and the `info.message` event format

## 0.0.20 (2026-09-20)
* (BenAhrdt) Remove the separate Device Monitoring admin tab

## 0.0.19 (2026-09-20)
* (BenAhrdt) Show time-weighted averages inline with numeric values and show the average update interval beside the latest interval, ignoring sample gaps longer than an enabled update timeout

## 0.0.18 (2026-09-19)
* (BenAhrdt) Add an option to send configured notifications via notify while always publishing them to `info.message`.

## 0.0.17 (2026-09-19)
* (BenAhrdt) Update the default recovery notification message to identify the state and device.

## 0.0.16 (2026-09-19)
* (BenAhrdt) Show monitoring settings for the selected state type only after a valid source state is selected when adding a monitored state
* (BenAhrdt) Add editable notification title and message templates for warnings, alarms, timeouts, invalid sources and recoveries; show each pair under a color-coded header bar with a live sample preview, and reuse the rendered text for ioBroker notifications and single-event JSON in `info.message`, including mode-aware limits and optional remarks

## 0.0.15 (2026-09-18)
* (BenAhrdt) Add a "States suchen & hinzufügen" action to the Device Manager with role, name, state-ID and type filters, per-state target-device selection and editable display names
* (BenAhrdt) Support number and boolean source states, including decimal numeric limits and selectable boolean warning/alarm values
* (BenAhrdt) Configure numeric and boolean warning/alarm limits separately when a bulk selection contains both state types

## 0.0.14 (2026-09-18)
* (BenAhrdt) Keep the last ten update timestamps and show the previous timestamp, latest interval and average interval on device cards
* (BenAhrdt) Omit trailing zero-value units from displayed update intervals
* (BenAhrdt) Add configurable ioBroker notifications for warnings, alarms, timeouts, invalid sources and recoveries
* (BenAhrdt) Group monitored runtime values in an expert data channel with typed states and a JSON update history
* (BenAhrdt) Place the function-template option directly below the function selection
* (BenAhrdt) Use a stable expert HTML state for device-card details so newly added monitored states appear without rebuilding the card schema

## 0.0.13 (2026-09-17)
* (BenAhrdt) Display update timestamps in the adapter host's local system time instead of UTC

## 0.0.12 (2026-09-17)
* (BenAhrdt) Fix saving freely entered function names and their templates

## 0.0.11 (2026-09-17)
* (BenAhrdt) Add delayed and manual backup and restore of the device configuration
* (BenAhrdt) Reset update intervals on adapter start while retaining the current source timestamp
* (BenAhrdt) Always show the option to save or update a function template

## 0.0.10 (2026-09-17)
* (BenAhrdt) Show active limits, timeout settings, update timestamps and intervals on device cards
* (BenAhrdt) Accept existing mixed-type states while retaining runtime numeric-value checks

## 0.0.9 (2026-09-17)
* (BenAhrdt) Validate selected source states and mark deleted or invalid states on device cards

## 0.0.8 (2026-09-17)
* (BenAhrdt) Store and apply all limits and timeout values in function templates

## 0.0.7 (2026-09-17)
* (BenAhrdt) Fix applying activation and violation settings from selected function templates

## 0.0.6 (2026-09-17)
* (BenAhrdt) Add autocomplete suggestions for function templates
* (BenAhrdt) Improve and compact the monitored-state dialog layout
* (BenAhrdt) Clarify updating existing function templates

## 0.0.5 (2026-09-16)
* (BenAhrdt) Fix editing function names in the production Admin UI and enable trusted npm publishing

## 0.0.4 (2026-09-16)
* (BenAhrdt) Fix saving the function name and displaying the option to save it as a function template

## 0.0.3 (2026-09-16)
* (BenAhrdt) change Icon

## 0.0.2 (2026-09-16)
* (BenAhrdt) initial release
