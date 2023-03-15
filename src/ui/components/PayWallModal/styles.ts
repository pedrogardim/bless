import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  title: {
    marginTop: 32,
    resizeMode: 'contain',
    height: 72,
    alignSelf: 'center',
  },
  mainSection: { flex: 1, justifyContent: 'space-evenly' },
  goldIcon: { alignSelf: 'center' },
  featuresView: {
    paddingHorizontal: 16,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  featureIcon: {
    marginRight: 16,
  },
  featureText: { fontSize: 16, fontWeight: 'bold' },
  optionsContainer: {
    width: '100%',
    marginBottom: 4,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    marginTop: 16,
    minHeight: 190,
    paddingLeft: 12,
    paddingRight: 12,
    height: '33%',
  },
  optBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: -1,
    borderRadius: 16,
  },
  pricingOptions: {
    flex: 1,
    height: '80%',
    margin: 4,
    marginBottom: 20,
    borderRadius: 16,
  },
  pricingOptionContent: {
    flex: 1,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    backgroundColor: 'transparent',
  },
  optionText: { fontWeight: 'bold', color: 'white' },
  originalPriceText: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    fontSize: 12,
    opacity: 0.8,
    marginTop: 4,
  },
  priceText: {
    fontSize: 18,
    marginVertical: 4,
  },
  monthlyPriceText: {
    fontSize: 12,
    opacity: 0.8,
  },

  optionBadge: {
    backgroundColor: 'rgba(255,255,255,0.5)',
    width: '100%',
    padding: 8,
    alignItems: 'center',
    position: 'absolute',
    top: 8,
  },
  optionBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  footerContainer: {
    marginBottom: 16,
    bottom: 0,
    minHeight: 30,
  },
  footerText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'gray',
    textAlign: 'center',
  },
  link: {
    textDecorationLine: 'underline',
    textDecorationStyle: 'solid',
  },
  closeButton: {
    position: 'absolute',
    right: 8,
    top: 8,
    zIndex: 1,
    // backgroundColor: 'rgba(0, 0, 0,0.3)',
    borderRadius: 32,
    padding: 4,
  },
});
