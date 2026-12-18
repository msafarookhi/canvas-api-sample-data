# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This repository contains static JSON sample data modeled on Canvas LMS API responses (user and course endpoints). There is no application code, package manifest, or build/test tooling - the repository is data-only.

## Structure

- `users/model-schema.json` - Template array showing the shape of a Canvas user object with placeholder/empty values (`"enrollments": ["Enrollment"]` is a type placeholder, not real data).
- `users/Instructor/instructor-sample.json` - Sample `TeacherEnrollment` users.
- `users/student/student-sample.json` - Sample `StudentEnrollment` users.
- `courses/single-course-model-schema.json` - Template object showing the shape of one Canvas course (`"GradingPeriod"`, `"Enrollment"`, `"object"`, `"datetime"` are type placeholders).
- `courses/single-course-sample.json` - Sample single course object (not an array).
- `courses/user-courses-model-schema.json` - Template array of the above course object shape.
- `courses/user-courses-sample.json` - Sample array of three courses with expanded teacher enrollments.
- `.claude/skills/` - Project skills: `commit-msg`, `summary`, `sync-docs`.
- `README.md` - Repository description.

## Data conventions

- Each user sample file is a JSON array of Canvas User API-shaped objects: identity fields (`id`, `name`, `sortable_name`, `first_name`, `last_name`, `short_name`), SIS/integration fields (`sis_user_id`, `sis_import_id`, `integration_id`, `login_id`), avatar fields, expanded `enrollments`, and profile fields (`email`, `locale`, `last_login`, `time_zone`, `bio`, `pronouns`).
- Sample files expand `enrollments` into full enrollment objects (`id`, `user_id`, `course_id`, `type`, `role`, `enrollment_state`, `sis_user_id`, `course_section_id`); `model-schema.json` only shows the type placeholder.
- All sample users share `course_id` 54321, with sections 77101 and 77102. Instructors have `TeacherEnrollment`; students have `StudentEnrollment`, both `active`.
- IDs are role-specific: instructors ~804xx, students ~910xx, enrollments ~99xxx/102xxx, SIS import IDs 4401/4402.
- Emails, logins, and avatars use the fictional `ucsd.edu` / `ucsd.test.instructure.com` domain; timestamps are ISO 8601 UTC (`YYYY-MM-DDTHH:MM:SSZ`).
- Course sample files: `single-course-*` are single objects, `user-courses-*` are arrays. Courses use `id` 54321 (BILD 1, Fall 2026, `available`), 54322 (BICD 100, Fall 2026, `available`), and 54389 (BIBC 102, Winter 2027, `unpublished`); `enrollment_term_id` 215/216; `sis_import_id` 4401/4418; teacher `user_id` 80412/80499; enrollments ~99xxx (`TeacherEnrollment`, `active`/`invited`); `time_zone` `America/Los_Angeles`; fictional hex UUIDs.
- When adding sample data, follow existing field order and value formats, and keep the file valid JSON matching its top-level type (array or object).
