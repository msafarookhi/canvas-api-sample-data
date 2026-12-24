# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This repository contains static JSON sample data modeled on Canvas LMS API responses (user, course, assignment, rubric, submission, quiz submission, and discussion endpoints). There is no application code, package manifest, or build/test tooling - the repository is data-only aside from a small Node hook script in `.claude/hooks/`.

## Structure

- `users/model-schema.json` - Template array showing the shape of a Canvas user object with placeholder/empty values (`"enrollments": ["Enrollment"]` is a type placeholder, not real data).
- `users/Instructor/instructor-sample.json` - Sample `TeacherEnrollment` users.
- `users/student/student-sample.json` - Sample `StudentEnrollment` users.
- `courses/single-course-model-schema.json` - Template object showing the shape of one Canvas course (`"GradingPeriod"`, `"Enrollment"`, `"object"`, `"datetime"` are type placeholders).
- `courses/single-course-sample.json` - Sample single course object (not an array).
- `courses/user-courses-model-schema.json` - Template array of the above course object shape.
- `courses/user-courses-sample.json` - Sample array of three courses with expanded teacher enrollments.
- `courses/assignments/assignments-model-schema.json` - Template array of Canvas assignment objects (type placeholders).
- `courses/assignments/assignments-sample.json` - Sample array of three assignments for course 54321.
- `courses/assignments/rubrics/single-rubric-model-schema.json` - Template single rubric object.
- `courses/assignments/rubrics/single-rubric-sample.json` - Sample single rubric object (not an array).
- `courses/assignments/submissions/submissions-model-schema.json` - Template array of submission objects.
- `courses/assignments/submissions/submissions-sample.json` - Sample array of three submissions (graded and unsubmitted/missing).
- `courses/assignments/submissions/quiz-submissions/all-quiz-submissions-sample.json` - Sample object wrapping a `quiz_submissions` array (no schema file).
- `courses/discussions/discussion-topics-model-schema.json` - Template array of Canvas discussion topic objects (type placeholders).
- `courses/discussions/discussion-topics-sample.json` - Sample array of two discussion topics for course 54321.
- `courses/discussions/single-discussion-topics.-sample.json` - Sample single discussion topic object (filename has a stray dot before `-sample`).
- `courses/discussions/full-discussion-view-sample.json` - Sample full discussion view object (`participants`, `unread_entries`, nested `view`/replies).
- `courses/discussions/specific-entry-replies-sample.json` - Sample array of replies to a discussion entry.
- `.claude/settings.json` + `.claude/hooks/sync-docs-reminder.js` - PostToolUse `Write|Edit` hook injecting a docs-sync reminder (skips docs and `.claude/`).
- `.claude/skills/` - Project skills: `commit-msg`, `summary`, `sync-docs`.
- `README.md` - Repository description.
- `HIERARCHY.md` - Canvas API resource hierarchy overview.

## Data conventions

- Each user sample file is a JSON array of Canvas User API-shaped objects: identity fields (`id`, `name`, `sortable_name`, `first_name`, `last_name`, `short_name`), SIS/integration fields (`sis_user_id`, `sis_import_id`, `integration_id`, `login_id`), avatar fields, expanded `enrollments`, and profile fields (`email`, `locale`, `last_login`, `time_zone`, `bio`, `pronouns`).
- Sample files expand `enrollments` into full enrollment objects (`id`, `user_id`, `course_id`, `type`, `role`, `enrollment_state`, `sis_user_id`, `course_section_id`); `model-schema.json` only shows the type placeholder.
- All sample users share `course_id` 54321, with sections 77101 and 77102. Instructors have `TeacherEnrollment`; students have `StudentEnrollment`, both `active`.
- IDs are role-specific: instructors ~804xx, students ~910xx, enrollments ~99xxx/102xxx, SIS import IDs 4401/4402.
- Emails, logins, and avatars use the fictional `ucsd.edu` / `ucsd.test.instructure.com` domain; timestamps are ISO 8601 UTC (`YYYY-MM-DDTHH:MM:SSZ`).
- Course sample files: `single-course-*` are single objects, `user-courses-*` are arrays. Courses use `id` 54321 (BILD 1, Fall 2026, `available`), 54322 (BICD 100, Fall 2026, `available`), and 54389 (BIBC 102, Winter 2027, `unpublished`); `enrollment_term_id` 215/216; `sis_import_id` 4401/4418; teacher `user_id` 80412/80499; enrollments ~99xxx (`TeacherEnrollment`, `active`/`invited`); `time_zone` `America/Los_Angeles`; fictional hex UUIDs.
- Assignment and rubric samples: `assignments-*` and `submissions-*` are arrays; `single-rubric-*` are single objects. Assignments are IDs 70101-70103 (course 54321, `assignment_group_id` 3101/3102, `rubric_settings` ids 501/502); rubric 501 has `context_id` 54321 and is associated with assignment 70101.
- Submission samples: IDs 60001-60003 for assignment 70101 (`user_id` 91042/91088/91105, `grader_id` 80412/81205/null, attachments 50011/50012, comments 71001/71002, `rubric_assessment` keys `_8011`/`_8012`, `workflow_state` `graded`/`unsubmitted`). The quiz submission sample wraps entries in a `quiz_submissions` array (id 60101, `quiz_id` 3001, `user_id` 91042, `submission_id` 60091). URLs use `ucsd.test.instructure.com`.
- Discussion samples: `discussion-topics-*` and `specific-entry-replies-sample.json` are arrays; `single-discussion-topics.-sample.json` and `full-discussion-view-sample.json` are single objects. Topics are IDs 4001/4002 (course 54321, `discussion_type` `threaded`/`side_comment`, `assignment_id` 70101/70103, attachment file 50001, `topic_children` 12001, `group_topic_children` 400201/group 901); full view lists participants 80412/81205/91042/91088 with nested entries 12001 -> 12005 -> 12009; replies are IDs 12005/12009 with `parent_id` 12001; single topic object uses id 4001. URLs use `ucsd.test.instructure.com`.
- When adding sample data, follow existing field order and value formats, and keep the file valid JSON matching its top-level type (array or single/wrapper object).
