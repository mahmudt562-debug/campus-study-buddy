# Campus Study Buddy

## Team Member
Tanvir Ahmed

## Project Abstract
Campus Study Buddy is an application designed to help college students organize their academic work in one place. Students will be able to add their courses, assignments, quizzes, exams, and other academic tasks, keep track of upcoming deadlines, and mark completed work. The goal of the application is to provide a simple and user-friendly way for students to stay organized and manage their academic workload.


## Implemented Features

- Add and save courses.
- Add assignments with a title, course, and due date.
- Validate required input fields.
- Display upcoming deadlines in due date order.
- Filter upcoming deadlines by course.
- Mark assignments as completed.
- Save courses and assignments using local storage.
- Retain saved data after refreshing the page.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Jest
- GitHub

## How to Run the Application

1. Open the project folder in Visual Studio Code.
2. Open index.html using Live Server.
3. Add a course and start adding assignments.
4. View, filter, and complete upcoming assignments.

## How to Run the Tests

Install the required dependencies:

```bash
npm install
```

Run the automated tests with coverage:

```bash
npx jest --verbose --coverage
```

## How to Run the Browser Performance Test

```bash
node tests/browser-performance-server.js
```


Open http://127.0.0.1:4173/tests/browser-performance.html
and click Run 100-assignment test.
## Testing Results

- Test suites: 2 passed.
- Automated tests: 28 passed.
- Statement coverage: 92.68%.
- Branch coverage: 79.48%.
- Function coverage: 100%.
- Line coverage: 94.87%.
- Browser performance test: 72.9 ms with 100 saved assignments.
- NFR-1 performance requirement: Passed.
- AC-D5 completion and persistence test: Passed.

## Project Documentation

- spec.md - Project specifications.
- PROCESS.md - Development process and implementation progress.
- docs/ - Project documentation.
- src/ - JavaScript functions.
- tests/ - Automated and browser performance tests.