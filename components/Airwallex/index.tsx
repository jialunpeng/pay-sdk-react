import AirwallexCheckoutButton from './airwallex-checkout-button';
import Airwallex from './airwallex';
import AirwallexPopup from './airwallex-popup';
import AirwallexButton from './airwallex-button';
import AirwallexModal from './airwallex-modal';

export * from './interface';

type AirwallexComponentType = typeof Airwallex & {
  CheckoutButton: typeof AirwallexCheckoutButton;
  Button: typeof AirwallexButton;
  Popup: typeof AirwallexPopup;
  Modal: typeof AirwallexModal;
};

const AirwallexComponent = Object.assign({}, Airwallex, {
  CheckoutButton: AirwallexCheckoutButton,
  Button: AirwallexButton,
  Popup: AirwallexPopup,
  Modal: AirwallexModal,
}) as AirwallexComponentType;

export default AirwallexComponent;

export { AirwallexButton, AirwallexPopup, AirwallexModal };

export { AirwallexCheckoutButton };
export { useAirwallexCheckout } from './hooks/useAirwallexCheckout';
