const checkValidation = (key, value) => {
  let error = null;
  if (
    key === 'rules' ||
    key === 'startUsing' ||
    key === 'location' ||
    key === 'notifications'
  ) {
    return { isValid: true };
  }
  if (key === 'name') {
    if (value?.length < 3) {
      error = 'nameTooShort';
    }
    if (value?.length >= 25) {
      error = 'nameTooLong';
    }
  }
  if (key === 'place') {
    if (value?.length < 3) {
      error = 'placeTooShort';
    }
    if (value?.length >= 50) {
      error = 'placeTooLong';
    }
  }
  if (key === 'faithDescription') {
    if (value?.length <= 3) {
      error = 'descriptionTooShort';
    }
    if (value?.length > 40) {
      error = 'descriptionTooLong';
    }
  }
  if (key === 'images' && (!value || value.length === 0)) {
    error = 'atLeastOneImage';
  }
  if (key === 'birthday') {
    let isUnder18 =
      new Date(value) >
      new Date(new Date().setFullYear(new Date().getFullYear() - 18));
    if (isUnder18) {
      error = 'only18plus';
    }
  }
  if (!value) {
    error = 'cantBeEmpty';
    return { isValid: !error, error: error };
  }
  return { isValid: !error, error: error };
};

export default checkValidation;
