// import * as Analytics from 'expo-firebase-analytics';

// AG-660 - update para expo 49
// expo-firebase-analytics removido temporariamente do projeto
// devido a bug no build para Android
// esperando updates futuros para reativar analytcs

type CustomAnalyticsEvent =
  | 'login'
  | 'navigation'
  | 'onboarding_completed'
  | 'profiling_started'
  | 'profiling_completed'
  | 'energy_earned'
  | 'energy_spent'
  | 'energy_not_enough'
  | 'energy_recharged'
  | 'energy_gold_recharged'
  | 'energy_claim_not_needed';

export const logEvent = async (event: CustomAnalyticsEvent, params: object) => {
  console.log('Analytics logEvent', event, params);
  // return await Analytics.logEvent(event, params);
};

export const updateUserId = async (userId: string) => {
  console.log('Analytics updateUserId', userId);
  // return await Analytics.setUserId(userId);
};
