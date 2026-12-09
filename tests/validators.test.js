const {
  validateAssignment,
  isValidDate,
  isExistingCourse,
  validateCourseName
} = require("../src/validators");

describe("Campus Study Buddy - Add Assignment", () => {
  const courses = ["BY163"];

  test("TC-02: Valid assignment is accepted", () => {
    // Arrange
    const title = "Biology quiz";
    const course = "BY163";
    const dueDate = "2026-11-30";

    // Act
    const result = validateAssignment(title, course, dueDate, courses);

    // Assert
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  // Table-driven boundary test
  test.each([
    ["TC-03: Empty title is rejected", "", false],
    ["R1: One-character title is accepted", "A", true]
  ])("%s", (description, title, expected) => {
    // Arrange
    const course = "BY163";
    const dueDate = "2026-11-30";

    // Act
    const result = validateAssignment(title, course, dueDate, courses);

    // Assert
    expect(result.valid).toBe(expected);

    if (!expected) {
      expect(result.errors.title).toBe("Title is required.");
    }
  });

  test("R1: Spaces-only title is rejected", () => {
    // Arrange
    const title = "   ";
    const course = "BY163";
    const dueDate = "2026-11-30";

    // Act
    const result = validateAssignment(title, course, dueDate, courses);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.errors.title).toBe("Title is required.");
  });

  test("TC-04: Missing due date is rejected", () => {
    // Arrange
    const title = "Biology quiz";
    const course = "BY163";
    const dueDate = "";

    // Act
    const result = validateAssignment(title, course, dueDate, courses);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.errors.dueDate).toBe("Due date is required.");
  });

  test("A1-AC4: Missing course is rejected", () => {
    // Arrange
    const title = "Biology quiz";
    const course = "";
    const dueDate = "2026-11-30";

    // Act
    const result = validateAssignment(title, course, dueDate, courses);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.errors.course).toBe("Please select a course.");
  });

  test("R2: Nonexistent course is rejected", () => {
    // Arrange
    const title = "Biology quiz";
    const course = "CS999";
    const dueDate = "2026-11-30";

    // Act
    const result = validateAssignment(title, course, dueDate, courses);

    // Assert
    expect(result.valid).toBe(false);
  });

  test("A1-AC5: Invalid date is rejected", () => {
    // Arrange
    const title = "Biology quiz";
    const course = "BY163";
    const dueDate = "2026-11-31";

    // Act
    const result = validateAssignment(title, course, dueDate, courses);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.errors.dueDate).toBeTruthy();
  });

  test("R3: Incorrect date format is rejected", () => {
    // Arrange
    const invalidDate = "11/30/2026";
    const validDate = "2026-11-30";

    // Act
    const invalidResult = isValidDate(invalidDate);
    const validResult = isValidDate(validDate);

    // Assert
    expect(invalidResult).toBe(false);
    expect(validResult).toBe(true);
  });

  test("R2: Existing course is recognized", () => {
    // Arrange
    const existingCourse = "BY163";
    const missingCourse = "CS999";

    // Act
    const existingResult = isExistingCourse(existingCourse, courses);
    const missingResult = isExistingCourse(missingCourse, courses);

    // Assert
    expect(existingResult).toBe(true);
    expect(missingResult).toBe(false);
  });

  test("R4: Multiple missing fields produce multiple errors", () => {
    // Arrange
    const title = "";
    const course = "BY163";
    const dueDate = "";

    // Act
    const result = validateAssignment(title, course, dueDate, courses);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.errors.title).toBe("Title is required.");
    expect(result.errors.dueDate).toBe("Due date is required.");
  });
});

describe("Course Name Validation - REQ-1", () => {
  test("TC-01: Valid course name is accepted", () => {
    // Arrange
    const courseName = "BY163";

    // Act
    const result = validateCourseName(courseName);

    // Assert
    expect(result).toBe(true);
  });

  test("TC-09: Empty course name is rejected", () => {
    // Arrange
    const courseName = "";

    // Act
    const result = validateCourseName(courseName);

    // Assert
    expect(result).toBe(false);
  });

  test("TC-10: Spaces-only course name is rejected", () => {
    // Arrange
    const courseName = "   ";

    // Act
    const result = validateCourseName(courseName);

    // Assert
    expect(result).toBe(false);
  });

  test("WB-01: Non-string course name is rejected", () => {
    // Arrange
    const courseName = null;

    // Act
    const result = validateCourseName(courseName);

    // Assert
    expect(result).toBe(false);
  });

  test("AC-A1: BY163 course is saved and available to assignment form", () => {
    // Arrange
    const courseName = "BY163";
    const courses = [];

    // Act
    if (validateCourseName(courseName)) {
      courses.push(courseName.trim());
    }
    const available = isExistingCourse("BY163", courses);

    // Assert
    expect(available).toBe(true);
  });
});

describe("Campus Study Buddy - Slice 1 acceptance criteria", () => {
  test("AC-A2: Valid assignment is saved under BY163", () => {
    // Arrange
    const courses = ["BY163"];
    const assignments = [];
    const title = "Biology quiz";
    const course = "BY163";
    const dueDate = "2026-11-30";

    // Act
    const result = validateAssignment(title, course, dueDate, courses);
    if (result.valid) {
      assignments.push({ title: title.trim(), course, dueDate });
    }

    // Assert
    expect(assignments).toEqual([
      { title: "Biology quiz", course: "BY163", dueDate: "2026-11-30" }
    ]);
  });

  test("AC-A3: Missing title and due date keep typed values and name fields", () => {
    // Arrange
    const courses = ["BY163"];
    const typedTitle = "";
    const typedDueDate = "";

    // Act
    const result = validateAssignment(typedTitle, "BY163", typedDueDate, courses);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.errors.title).toBe("Title is required.");
    expect(result.errors.dueDate).toBe("Due date is required.");
    expect(typedTitle).toBe("");
    expect(typedDueDate).toBe("");
  });

  test("AC-A4: Blank course name is refused", () => {
    // Arrange
    const blankCourseName = "   ";

    // Act
    const result = validateCourseName(blankCourseName);

    // Assert
    expect(result).toBe(false);
  });

  test("AC-A5: Duplicate titles in one course are saved separately", () => {
    // Arrange
    const courses = ["BY163"];
    const assignments = [];
    const firstResult = validateAssignment("Lab report", "BY163", "2026-11-30", courses);
    const secondResult = validateAssignment("Lab report", "BY163", "2026-12-01", courses);

    // Act
    if (firstResult.valid) {
      assignments.push({ title: "Lab report", course: "BY163", dueDate: "2026-11-30" });
    }
    if (secondResult.valid) {
      assignments.push({ title: "Lab report", course: "BY163", dueDate: "2026-12-01" });
    }

    // Assert
    expect(assignments).toHaveLength(2);
    expect(assignments[0].title).toBe(assignments[1].title);
  });
});