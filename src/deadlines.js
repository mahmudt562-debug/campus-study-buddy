
(function (root, factory) {
  const deadlines = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = deadlines;
  }

  if (root) {
    root.CampusStudyBuddyDeadlines = deadlines;
  }
})(typeof window !== "undefined" ? window : null, function () {
  function getUpcomingDeadlines(tasks) {
    return tasks
      .filter(task => !task.completed)
      .sort((a, b) =>
        new Date(a.dueDate) - new Date(b.dueDate)
      );
  }

  function filterDeadlinesByCourse(tasks, course) {
    return tasks.filter(task => task.course === course);
  }

  return {
    getUpcomingDeadlines,
    filterDeadlinesByCourse
  };
});
