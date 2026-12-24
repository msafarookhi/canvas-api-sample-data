# canvas-api-sample-data

Static JSON sample data shaped like Canvas LMS API responses. This repository contains data only - there is no app code to build or run; the only script is a project hook in `.claude/hooks/`.

## Structure

### Users

- `users/model-schema.json` - Template/placeholder shape of a Canvas user object.
- `users/Instructor/instructor-sample.json` - Sample instructor (`TeacherEnrollment`) records.
- `users/student/student-sample.json` - Sample student (`StudentEnrollment`) records.

### Courses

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

### Tooling

- `.claude/settings.json` / `.claude/hooks/` - PostToolUse hook that reminds Claude to sync these docs when project files change.
- `.claude/skills/` - Project skills: `commit-msg`, `summary`, `sync-docs`.

## Canvas LMS API Hierarchy

The Canvas LMS API hierarchy is organized around institutional management, course structures, coursework evaluation, and collaborative spaces.

### Tree

Below is a tree diagram mapping out the relational structure across the key Canvas API controllers and sub-resources.

```tree
Canvas API Root Domain (/api/v1/)
 ├── Users & Logins (/users, /logins)
 └── Accounts (Root Account & Sub-Accounts / Departments)
      ├── Enrollment Terms (/accounts/:account_id/terms)
      ├── Account-Level Groups & Categories (/group_categories, /groups)
      └── Courses (/courses, /accounts/:account_id/courses)
           ├── Sections (/courses/:course_id/sections)
           ├── Enrollments (Teachers, TAs/Graders, Students)
           ├── Course Group Categories (/courses/:course_id/group_categories)
           │    └── Groups (/groups) ──> Group Memberships (Users)
           ├── Assignments (/courses/:course_id/assignments)
           │    ├── Rubrics & Associations (/rubrics)
           │    └── Submissions (/assignments/:assignment_id/submissions)
           │         ├── Student Responses & Attachments
           │         ├── Grades & Scores
           │         └── Comments & Rubric Assessments
           ├── Quizzes / New Quizzes (/quizzes, /new_quizzes)
           │    └── Quiz Submissions & Questions
           ├── Modules (/courses/:course_id/modules) ──> Module Items
           ├── Content Resources (/pages, /files, /folders)
           └── Discussion Topics (/courses/:course_id/discussion_topics)
                └── Discussion Entries ──> Threaded Replies & Full View
```

### Breakdown

1. Root Account & User Management
    - Accounts: Acts as the top-level institutional root or departmental sub-account container for organizing academic units
    - Enrollment Terms: Defines academic terms or grading periods linked directly under an Account
    - Users & Logins: Manages user profiles across the system along with login credentials and institutional identifier mappings (such as Canvas UIDs or SIS IDs)

2. Course & Roster Infrastructure
    - Courses: Represents individual class units scoped to specific Accounts and Enrollment Terms
    - Sections: Sub-offerings or class sections nested directly beneath a main Course
    - Enrollments: Defines roster connections that associate Users with Courses or Sections under specific roles, such as Teachers, TAs, or Students

3. Group & Collaborative Containers
    - Group Categories: Organizational sets or category buckets (such as Lab Teams or Communities) created under an Account or Course context
    - Groups & Group Memberships: Collaborative working containers nested under Group Categories, where individual Users are connected through Group Membership records rather than course enrollments

4. Coursework, Grading & Evaluation
    - Assignments & Assignment Groups: Defines course tasks and grading structures managed within a Course
    - Rubrics & Rubric Associations: Holds grading criteria grids linked to specific Assignments or Quizzes through rubric associations
    - Submissions: Stores student submission files, posted grades, feedback comments, and rubric evaluation assessments

5. Quizzes & Assessments
    - Quizzes / New Quizzes: Manages traditional Canvas quizzes and LTI-based New Quiz assessments
    - Quiz Submissions & Questions: Tracks student quiz attempts, question-by-question responses, and evaluation scores

6. Course Content & Communication
    - Discussion Topics: Manages course discussion boards, individual topics, discussion entries, threaded replies, and full nested views
    - Modules & Course Content: Organizes instructional units (Modules, Module Items) and static course material (Pages, Files, Folders) under a Course context

See `CLAUDE.md` for data conventions used when adding new samples.
