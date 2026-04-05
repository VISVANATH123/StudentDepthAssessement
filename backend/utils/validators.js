const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password) => {
  return password.length >= 6;
};

const validateUserData = (data) => {
  const errors = [];

  if (!data.name || data.name.trim() === '') {
    errors.push('Name is required');
  }

  if (!data.email) {
    errors.push('Email is required');
  } else if (!validateEmail(data.email)) {
    errors.push('Invalid email format');
  }

  if (!data.password) {
    errors.push('Password is required');
  } else if (!validatePassword(data.password)) {
    errors.push('Password must be at least 6 characters');
  }

  return errors;
};

const validateAssessment = (data) => {
  const errors = [];

  if (!data.title || data.title.trim() === '') {
    errors.push('Assessment title is required');
  }

  if (!data.course) {
    errors.push('Course is required');
  }

  return errors;
};

const validateQuestion = (data) => {
  const errors = [];

  if (!data.questionText || data.questionText.trim() === '') {
    errors.push('Question text is required');
  }

  if (!['Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'].includes(data.cognitiveLevel)) {
    errors.push('Invalid cognitive level');
  }

  if (!data.maxMarks || data.maxMarks <= 0) {
    errors.push('Max marks must be greater than 0');
  }

  if (data.questionType === 'MCQ' && (!data.options || data.options.length < 2)) {
    errors.push('MCQ must have at least 2 options');
  }

  return errors;
};

export { validateEmail, validatePassword, validateUserData, validateAssessment, validateQuestion };
