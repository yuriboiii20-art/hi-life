import { RazorpayPaymentProvider } from './RazorpayPaymentProvider.js';

class PaymentProviderFactory {
  constructor() {
    this.razorpayProvider = new RazorpayPaymentProvider();
    this.shopQrProvider = {
      providerName: 'shop-qr-whatsapp',
      getClientConfig() {
        return {
          provider: 'shop-qr-whatsapp',
          isDemo: false,
          merchantName: 'Hanuman Tarpaulins — Hi-Life',
          currency: 'INR'
        };
      }
    };
  }

  getProvider() {
    const providerKey = (process.env.PAYMENT_PROVIDER || '').toLowerCase().trim();
    if (providerKey === 'razorpay') {
      return this.razorpayProvider;
    }
    return this.shopQrProvider;
  }
}

export const paymentProviderFactory = new PaymentProviderFactory();
