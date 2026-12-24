# canvas-api-sample-data

Static JSON sample data shaped like Canvas LMS API responses. This repository contains data only - there is no app code to build or run; the only script is a project hook in `.claude/hooks/`.

## Structure

- `users/model-schema.json` - Template/placeholder shape of a Canvas user object.
- `users/Instructor/instructor-sample.json` - Sample instructor (`TeacherEnrollment`) records.
- `users/student/student-sample.json` - Sample student (`StudentEnrollment`) records.
- `courses/single-course-model-schema.json` - Template/placeholder shape of a single Canvas course object.
- `courses/single-course-sample.json` - Sample single Canvas course object.
- `courses/user-courses-model-schema.json` - Template array of Canvas course objects.
- `courses/user-courses-sample.json` - Sample course-list response with three courses and teacher enrollments.
- `courses/assignments/assignments-model-schema.json` - Template array of Canvas assignment objects.
- `courses/assignments/assignments-sample.json` - Sample array of three assignments for course 54321.
- `courses/assignments/rubrics/single-rubric-model-schema.json` - Template single rubric object.
- `courses/assignments/rubrics/single-rubric-sample.json` - Sample single rubric object (id 501, linked to assignment 70101).
- `courses/assignments/submissions/submissions-model-schema.json` - Template array of submission objects.
- `courses/assignments/submissions/submissions-sample.json` - Sample array of three submissions (graded and unsubmitted/missing).
- `courses/assignments/submissions/quiz-submissions/all-quiz-submissions-sample.json` - Sample quiz submissions list (`quiz_submissions` array).
- `courses/discussions/discussion-topics-model-schema.json` - Template array of Canvas discussion topic objects.
- `courses/discussions/discussion-topics-sample.json` - Sample array of two discussion topics for course 54321.
- `courses/discussions/single-discussion-topics.-sample.json` - Sample single discussion topic object (filename contains a stray dot before `-sample`).
- `courses/discussions/full-discussion-view-sample.json` - Sample full discussion view object (`participants`, `unread_entries`, nested `view`/replies).
- `courses/discussions/specific-entry-replies-sample.json` - Sample array of replies to a specific discussion entry.
- `.claude/settings.json` / `.claude/hooks/` - PostToolUse hook that reminds Claude to sync these docs when project files change.
- `HIERARCHY.md` - Canvas API resource hierarchy overview and tree diagram.

See `CLAUDE.md` for data conventions used when adding new samples.
