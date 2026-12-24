# Canvas LMS API Hierarchy

The Canvas LMS API hierarchy is organized around institutional management, course structures, coursework evaluation, and collaborative spaces.

## Tree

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

## Breakdown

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
