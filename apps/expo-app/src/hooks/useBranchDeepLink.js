import { authRequest } from 'utils/http';

const useBranchDeepLink = userId => {
  const getReferrerId = async () => null;

  const getAffiliateUrl = async () => {
    const response = await authRequest(`users/getReferrerLink/${userId}`);
    return response.data;
  };

  return {
    getReferrerId,
    getAffiliateUrl
  };
};

export default useBranchDeepLink;
