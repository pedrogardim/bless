export type Settings = {
  _id: string;
  plans: {
    free: {
      allowedDailySwipes: number;
      swipesBetweenAds: number;
    };
  };
};
