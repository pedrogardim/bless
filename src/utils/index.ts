export const birthdayToYearAge = (date: Date): number => {
  const timestamp = date.getTime ? date.getTime() : new Date(date).getTime();
  const age = new Date(new Date().getTime() - timestamp);
  return Math.abs(age.getUTCFullYear() - 1970);
};

export const formatBRL = (v: number | undefined) =>
  v ? ('R$' + parseInt(v * 100) / 100).replace('.', ',') : '';
