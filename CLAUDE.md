# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This repository contains static JSON sample data modeled on Canvas LMS API responses (specifically user endpoints), used for AI grading projects. There is no application code, package manifest, or build/test tooling — the repository is data-only.

## Structure

- `users/model-schema.json` — Template array showing the shape of a Canvas user object with placeholder/empty values (`"enrollments": ["Enrollment"]` is a type placeholder, not real data).
- `users/Instructor/instructor-sample.json` — Sample `TeacherEnrollment` users.
- `users/student/student-sample.json` — Sample `StudentEnrollment` users.
- `courses/` — Empty; reserved for course sample data.
- `README.md` — Repository description.

## Data conventions

- Each sample file is a JSON array of Canvas User API-shaped objects: identity fields (`id`, `name`, `sortable_name`, `first_name`, `last_name`, `short_name`), SIS/integration fields (`sis_user_id`, `sis_import_id`, `integration_id`, `login_id`), avatar fields, expanded `enrollments`, and profile fields (`email`, `locale`, `last_login`, `time_zone`, `bio`, `pronouns`).
- Sample files expand `enrollments` into full enrollment objects (`id`, `user_id`, `course_id`, `type`, `role`, `enrollment_state`, `sis_user_id`, `course_section_id`); `model-schema.json` only shows the type placeholder.
- All sample users share `course_id` 54321, with sections 77101 and 77102. Instructors have `TeacherEnrollment`; students have `StudentEnrollment`, both `active`.
- IDs are role-specific: instructors ~804xx, students ~910xx, enrollments ~99xxx/102xxx, SIS import IDs 4401/4402.
- Emails, logins, and avatars use the fictional `ucsd.edu` / `ucsd.test.instructure.com` domain; timestamps are ISO 8601 UTC (`YYYY-MM-DDTHH:MM:SSZ`).
- When adding sample data, follow existing field order and value formats, and keep the file a valid JSON array.
