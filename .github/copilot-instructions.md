# Campus Study Buddy spec (read before every change)

Students track courses, assignments, and exams with due dates.

## Stack
- Node.js. Rules in src/validators.js and src/deadlines.js.
  Jest tests in tests/.
- Server framework and storage: Express and SQLite.

## Architecture rules (do not change)
- Layered client-server: forms -> managers (Course, Assignment,
  Deadline, Completion) -> one database.
- AssignmentValidator stays separate from AssignmentManager.
- Reuse validateCourseName, validateAssignment, isValidDate,
  isExistingCourse, and the deadlines functions. Don't rewrite them.

## NFRs
- NFR-1: upcoming deadlines load within 3 s.
- NFR-3: a first-time student adds a course and an assignment
  within 5 minutes using on-screen help.

## Slice 1: Add courses and assignments (UC-1, REQ-1, REQ-2, REQ-5)
- UI: an Add Course form and AssignmentForm.

Acceptance criteria:
- AC-A1: Given the student adds course BY163, then it saves and
  appears in the course list on AssignmentForm.
- AC-A2: Given a title, course BY163, and a due date, when the
  student saves, then the assignment is stored under BY163.
- AC-A3: Given a missing title or due date, then the form names
  the missing field and keeps what was typed (REQ-5).
- AC-A4: Given a blank course name, then it is refused with a
  message (REQ-1).
- AC-A5: Given two assignments with the same title in one course,
  then both assignments are allowed and saved separately.

## Slice 2: Upcoming deadlines (REQ-6 to REQ-8, NFR-1)
- UI: a Deadlines page with a course filter and a Complete button.

Acceptance criteria:
- AC-D1: Given incomplete assignments and exams, when the page
  opens, then they show sorted by due date, soonest first.
- AC-D2: Given the course filter set to BY163, then only BY163
  items show (REQ-7).
- AC-D3: Given the student marks an assignment complete, then it
  leaves the upcoming list and stays complete after reload (REQ-8).
- AC-D4: Given 100 assignments, when the page opens, then it loads
  within 3 s (NFR-1).
- AC-D5: Given an assignment marked complete, then it remains
  stored in the database but is excluded from upcoming deadlines.

## Conventions
- Name each test with its AC-ID. Mark Arrange, Act, Assert.
- If this spec doesn't answer a question, ask me. Don't guess.