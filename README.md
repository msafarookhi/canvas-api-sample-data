# canvas-api-sample-data

Static JSON sample data shaped like Canvas LMS API responses. This repository contains data only - there is no code to build or run.

## Structure

- `users/model-schema.json` - Template/placeholder shape of a Canvas user object.
- `users/Instructor/instructor-sample.json` - Sample instructor (`TeacherEnrollment`) records.
- `users/student/student-sample.json` - Sample student (`StudentEnrollment`) records.
- `courses/single-course-model-schema.json` - Template/placeholder shape of a single Canvas course object.
- `courses/single-course-sample.json` - Sample single Canvas course object.
- `courses/user-courses-model-schema.json` - Template array of Canvas course objects.
- `courses/user-courses-sample.json` - Sample course-list response with three courses and teacher enrollments.

See `CLAUDE.md` for data conventions used when adding new samples.
