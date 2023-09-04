export const deepEqual = (objA, objB, propertyWhitelist = []) => {
  if (objA === objB) return true;

  if (
    typeof objA !== 'object' ||
    objA === null ||
    typeof objB !== 'object' ||
    objB === null
  ) {
    return false;
  }

  const keysA = Object.keys(objA);
  const keysB = Object.keys(objB);

  if (keysA.length !== keysB.length) {
    return false;
  }

  for (let key of keysA) {
    if (
      (!keysB.includes(key) || !deepEqual(objA[key], objB[key])) &&
      !propertyWhitelist.includes(key)
    ) {
      // if (typeof objA[key] !== 'object') console.log(objA[key], objB[key], key);
      return false;
    }
  }

  return true;
};
