import validator from 'validator';

export const validateEmail = (email) => {
  return validator.isEmail(email);
};

export const validatePhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length === 10;
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validateRegistration = (data) => {
  const errors = {};

  if (!data.firstName || data.firstName.trim().length < 2) {
    errors.firstName = 'First name must be at least 2 characters';
  }

  if (!data.lastName || data.lastName.trim().length < 2) {
    errors.lastName = 'Last name must be at least 2 characters';
  }

  if (!validateEmail(data.email)) {
    errors.email = 'Invalid email address';
  }

  if (!validatePhone(data.phone)) {
    errors.phone = 'Phone must be 10 digits';
  }

  if (!validatePassword(data.password)) {
    errors.password = 'Password must be at least 6 characters';
  }

  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateTaskCreation = (data) => {
  const errors = {};

  if (!data.title || data.title.trim().length < 5) {
    errors.title = 'Title must be at least 5 characters';
  }

  if (!data.description || data.description.trim().length < 20) {
    errors.description = 'Description must be at least 20 characters';
  }

  if (!data.location || data.location.trim().length === 0) {
    errors.location = 'Location is required';
  }

  if (!data.startTime) {
    errors.startTime = 'Start time is required';
  }

  if (!data.endTime) {
    errors.endTime = 'End time is required';
  }

  if (data.startTime && data.endTime) {
    if (new Date(data.startTime) >= new Date(data.endTime)) {
      errors.endTime = 'End time must be after start time';
    }
    if (new Date(data.startTime) < new Date()) {
      errors.startTime = 'Start time cannot be in the past';
    }
  }

  if (!data.budget || parseFloat(data.budget) < 0) {
    errors.budget = 'Valid budget is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
