export const searchValidation = (el1 = '', el2 = '') => {
  return normalize(el1).includes(normalize(el2));
};

export const normalize = (str: string) =>
  str
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');
