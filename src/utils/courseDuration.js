// Total hours of a course, rounded up, from the video durations (in seconds)
// stored in class.json. Classes without a duration (removed video) count as 0.
export const getCourseHours = (classes, courseId) => {
  const seconds = classes
    .filter(classe => classe.course === courseId)
    .reduce((sum, classe) => sum + (classe.duration ?? 0), 0);
  return Math.ceil(seconds / 3600);
};
