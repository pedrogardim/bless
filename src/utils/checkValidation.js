const checkValidation = (type, value) => {
  let error = null;
  if (type === 'rules' || type === 'permissions') {
    return { isValid: true };
  }
  if (type === 'name' || type === 'place') {
    if (value?.length < 3) {
      error = `${type}TooShort`;
    }
    if (value?.length >= 25) {
      error = `${type}TooLong`;
    }
  }
  if (type === 'faithDescription') {
    if (value?.length <= 3) {
      error = 'descriptionTooShort';
    }
    if (value?.length > 40) {
      error = 'descriptionTooLong';
    }
  }
  if (type === 'images' && (!value || value.length === 0)) {
    error = 'atLeastOneImage';
  }
  if (type === 'birthday') {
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
