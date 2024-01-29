const checkValidation = (field, value) => {
  let error = null;

  switch (field) {
    case 'rules':
    case 'startUsing':
    case 'location':
    case 'notifications':
      break;

    case 'firstName':
      if (value?.trim().length < 3 || !value) {
        error = 'firstNameTooShort';
      }
      if (value?.trim().length >= 25) {
        error = 'firstNameTooLong';
      }
      break;
    case 'lastName':
      if (value?.trim().length < 3 || !value) {
        error = 'lastNameTooShort';
      }
      if (value?.trim().length >= 25) {
        error = 'lastNameTooLong';
      }
      break;
    case 'faithDescription':
      if (value?.trim().length < 10 || !value) {
        error = 'faithDescriptionTooShort';
      }
      if (value?.trim().length >= 100) {
        error = 'faithDescriptionTooLong';
      }
      break;
    case 'birthday':
      if (!value) {
        error = 'dateEmpty';
      } else {
        let isUnder18 =
          new Date(value) >
          new Date(new Date().setFullYear(new Date().getFullYear() - 18));
        if (isUnder18) {
          error = 'only18plus';
        }
      }
      break;

    case 'gender':
    case 'church':
    case 'relationship':
      if (!value) {
        error = 'selectOneOption';
      }
      break;

    case 'images':
      if (!value || value.length === 0) {
        error = 'atLeastOneImage';
      }
      break;

    case 'interests':
      if (!value || value.length < 3) {
        error = 'atLeast3Interests';
      }
      break;
    case 'smoke':
    case 'children':
      break;
    default:
      if (!value && !error) {
        error = 'cantBeEmpty';
      }
      break;
  }

  return error;
};

export default checkValidation;
