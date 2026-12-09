
(function (root, factory) {
  const validators = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = validators;
  }

  if (root) {
    root.CampusStudyBuddyValidators = validators;
  }
})(typeof window !== "undefined" ? window : null, function () {
  function isValidDate(dueDate) {
    if (typeof dueDate !== "string") return false;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
      return false;
    }

    const [year, month, day] = dueDate.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));

    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  }

  function isExistingCourse(course, courses) {
    return Array.isArray(courses) && courses.includes(course);
  }

  function validateCourseName(name) {
    return typeof name === "string" && name.trim().length > 0;
  }

  function validateAssignment(title, course, dueDate, courses) {
    const errors = {};
    const cleanTitle = typeof title === "string" ? title.trim() : "";

    if (!cleanTitle) {
      errors.title = "Title is required.";
    }

    if (!course) {
      errors.course = "Please select a course.";
    } else if (!isExistingCourse(course, courses)) {
      errors.course = "Please select an existing course.";
    }

    if (!dueDate) {
      errors.dueDate = "Due date is required.";
    } else if (!isValidDate(dueDate)) {
      errors.dueDate = "Please enter a valid date in YYYY-MM-DD format.";
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors
    };
  }

  return {
    validateAssignment,
    isValidDate,
    isExistingCourse,
    validateCourseName
  };
});