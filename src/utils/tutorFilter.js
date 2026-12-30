const includes = (text, query) => text.toLowerCase().includes(query.trim().toLowerCase());

export function filterTutors(tutors, { search = "", subject = "", level = "", mode = "" }) {
  return tutors.filter(
    (tutor) =>
      includes(tutor.name, search) &&
      (!subject || tutor.subjects.includes(subject)) &&
      (!level || tutor.levels.includes(level)) &&
      (!mode || tutor.mode === mode)
  );
}
