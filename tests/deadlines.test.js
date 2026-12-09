const {
  getUpcomingDeadlines,
  filterDeadlinesByCourse
} = require("../src/deadlines");

describe("Campus Study Buddy - Upcoming Deadlines", () => {

  test("TC-05: Incomplete tasks are sorted by due date", () => {
    // Arrange
    const tasks = [
      {
        title: "Biology Quiz",
        course: "BY163",
        dueDate: "2026-11-30",
        completed: false
      },
      {
        title: "Chemistry Exam",
        course: "CH185",
        dueDate: "2026-11-25",
        completed: false
      },
      {
        title: "Math Homework",
        course: "MA139",
        dueDate: "2026-11-20",
        completed: true
      }
    ];

    // Act
    const result = getUpcomingDeadlines(tasks);

    // Assert
    expect(result.map(task => task.title)).toEqual([
      "Chemistry Exam",
      "Biology Quiz"
    ]);
  });

  test("TC-06: Filter tasks by course", () => {
    // Arrange
    const tasks = [
      {
        title: "Biology Quiz",
        course: "BY163",
        dueDate: "2026-11-30",
        completed: false
      },
      {
        title: "Chemistry Exam",
        course: "CH185",
        dueDate: "2026-11-25",
        completed: false
      },
      {
        title: "Biology Assignment",
        course: "BY163",
        dueDate: "2026-12-02",
        completed: false
      }
    ];

    // Act
    const result = filterDeadlinesByCourse(tasks, "BY163");

    // Assert
    expect(result.map(task => task.title)).toEqual([
      "Biology Quiz",
      "Biology Assignment"
    ]);
  });

  test("TC-07: Process 100 deadlines within 3 seconds", () => {
    // Arrange
    const tasks = Array.from({ length: 100 }, (_, i) => ({
      title: `Task ${i + 1}`,
      course: "BY163",
      dueDate: "2026-11-30",
      completed: false
    }));

    // Act
    const start = performance.now();
    const result = getUpcomingDeadlines(tasks);
    const elapsed = performance.now() - start;

    // Assert
    expect(result).toHaveLength(100);
    expect(elapsed).toBeLessThan(3000);

    console.log(
      `TC-07 processing time: ${elapsed.toFixed(3)} ms`
    );
  });

});

describe("Campus Study Buddy - Slice 2 acceptance criteria", () => {
  test("AC-D1: Incomplete assignments and exams are sorted by due date", () => {
    // Arrange
    const tasks = [
      { title: "Exam", course: "BY163", dueDate: "2026-12-10", completed: false },
      { title: "Assignment", course: "BY163", dueDate: "2026-11-25", completed: false },
      { title: "Completed Exam", course: "BY163", dueDate: "2026-11-20", completed: true }
    ];

    // Act
    const result = getUpcomingDeadlines(tasks);

    // Assert
    expect(result.map(task => task.title)).toEqual(["Assignment", "Exam"]);
  });

  test("AC-D2: BY163 filter shows only BY163 deadlines", () => {
    // Arrange
    const tasks = [
      { title: "Biology Quiz", course: "BY163", dueDate: "2026-11-30", completed: false },
      { title: "Chemistry Exam", course: "CH185", dueDate: "2026-11-25", completed: false }
    ];

    // Act
    const result = filterDeadlinesByCourse(getUpcomingDeadlines(tasks), "BY163");

    // Assert
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Biology Quiz");
  });

  test("AC-D3: Completing an assignment removes it and retains completion after reload", () => {
    // Arrange
    const tasks = [
      { title: "Biology Quiz", course: "BY163", dueDate: "2026-11-30", completed: false }
    ];

    // Act
    tasks[0].completed = true;
    const reloadedTasks = JSON.parse(JSON.stringify(tasks));
    const result = getUpcomingDeadlines(reloadedTasks);

    // Assert
    expect(result).toEqual([]);
  });

  test("AC-D4: 100 assignments load in less than 3 seconds", () => {
    // Arrange
    const tasks = Array.from({ length: 100 }, (_, index) => ({
      title: `Assignment ${index + 1}`,
      course: "BY163",
      dueDate: "2026-11-30",
      completed: false
    }));

    // Act
    const start = performance.now();
    const result = getUpcomingDeadlines(tasks);
    const elapsed = performance.now() - start;

    // Assert
    expect(result).toHaveLength(100);
    expect(elapsed).toBeLessThan(3000);
  });

  test("AC-D5: Completed assignment remains stored but is excluded from upcoming deadlines", () => {
    // Arrange
    const storedAssignments = [
      { title: "Lab Report", course: "BY163", dueDate: "2026-11-30", completed: false },
      { title: "Reading", course: "BY163", dueDate: "2026-12-01", completed: false }
    ];

    // Act
    storedAssignments[0].completed = true;
    const upcoming = getUpcomingDeadlines(storedAssignments);

    // Assert
    expect(storedAssignments).toHaveLength(2);
    expect(storedAssignments[0].completed).toBe(true);
    expect(upcoming.map(task => task.title)).toEqual(["Reading"]);
  });
});
