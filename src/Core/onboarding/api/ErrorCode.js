export const ErrorCode = {
  passwordInUse: 'passwordInUse',
  badEmailFormat: 'badEmailFormat',
  emailInUse: 'emailInUse',
  phoneInUse: 'phoneInUse',
  invalidPassword: 'invalidPassword',
  noUser: 'noUser',
  rateLimited: 'rateLimited',
  serverError: 'serverError',
  photoUploadFailed: 'photoUploadFailed',
  fbAuthCancelled: 'fbAuthCancelled',
  fbAuthFailed: 'fbAuthFailed',
  appleAuthFailed: 'appleAuthFailed',
  smsNotSent: 'smsNotSent',
  invalidSMSCode: 'invalidSMSCode',
  googleSigninFailed: 'googleSigninFailed',
  googleSigninCancelled: 'googleSigninCancelled',
  requiresRecentLogin: 'requiresRecentLogin',
  existsWithDifferentCredential: 'existsWithDifferentCredential',
}

export const localizedErrorMessage = (errorCode, localized) => {
  switch (errorCode) {
    case ErrorCode.passwordInUse:
      return localized(
        'The password is invalid or the user does not have a password',
      )
    case ErrorCode.badEmailFormat:
      return localized('The email address is badly formatted')
    case ErrorCode.emailInUse:
      return localized('The email address is already in use by another account')
    case ErrorCode.phoneInUse:
      return localized(
        'The phone number is already registered, please try to log in instead of signing up',
      )
    case ErrorCode.invalidPassword:
      return localized('The given password is invalid')
    case ErrorCode.noUser:
      return localized(
        'There is no user record corresponding to this identifier',
      )
    case ErrorCode.rateLimited:
      return localized('Too many unsuccessful login attempts')
    case ErrorCode.photoUploadFailed:
      return localized('Profile photo failed to upload')
    case ErrorCode.smsNotSent:
      return localized('The SMS was not sent due to an error, please try again')
    case ErrorCode.invalidSMSCode:
      return localized('The verification code is invalid, please try again')
    case ErrorCode.googleSigninFailed:
      return localized('Google Sign In Failed')
    case ErrorCode.requiresRecentLogin:
      return localized('You may need to log out and login again')
    case ErrorCode.existsWithDifferentCredential:
      return localized(
        'We detected an existing account with this email, try a different login method',
      )
    default:
      return localized('An error came up, please try again') + errorCode
  }
}
