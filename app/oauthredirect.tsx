import React from 'react';
import { Redirect } from 'expo-router';

export default function OauthRedirect() {
  return <Redirect href="/login" />;
}
