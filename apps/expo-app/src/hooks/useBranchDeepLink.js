import { trpc } from 'modules/common/trpc';

const useBranchDeepLink = userId => {
  const getReferrerId = async () => null;

  const getAffiliateUrl = async () => {
    const response = await trpc.user.getRefererLink.query({ id: userId });
    return response.data;
  };

  return {
    getReferrerId,
    getAffiliateUrl
  };
};

export default useBranchDeepLink;
