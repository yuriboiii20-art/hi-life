import React, { useState, useMemo } from 'react';
import {
  X,
  QrCode,
  MessageCircle,
  CheckCircle2,
  ShoppingBag,
  MapPin,
  User,
  Phone,
  ShieldCheck,
  AlertCircle,
  Loader2,
  Copy,
  Check,
  ExternalLink
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BUSINESS_CONFIG } from '../config/business';
import { CATALOG_PRODUCTS } from '../data/catalogProducts';
import CustomDropdown from './CustomDropdown';

function normalizeIndianPhone(raw) {
  let digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
}

export default function ShopCheckoutModal({
  cartItems,
  initialProductResult,
  onClose
}) {
  const { clearCart, guestSessionId } = useCart();

  const [activeTab, setActiveTab] = useState('qr');
  const [selectedCatalogId, setSelectedCatalogId] = useState('');
  const [idempotencyKey] = useState(
    () => `ord_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`
  );

  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    city: '',
    address: '',
    pincode: '',
    upiRef: '',
    notes: ''
  });
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const normalizedItems = useMemo(() => {
    if (initialProductResult) {
      return [
        {
          coverId: initialProductResult.coverType?.id || initialProductResult.coverId,
          name: initialProductResult.coverType?.name || 'Hi-Life Car Cover',
          brand: initialProductResult.brand || '',
          brandId: initialProductResult.brandId || '',
          model: initialProductResult.model || '',
          modelId: initialProductResult.modelId || '',
          size: initialProductResult.size || '',
          bodyType: initialProductResult.bodyType || '',
          unitPrice: Number(initialProductResult.calculatedPrice) || 0,
          quantity: 1,
          lineTotal: Number(initialProductResult.calculatedPrice) || 0
        }
      ];
    }
    if (cartItems && cartItems.length > 0) {
      return cartItems.map((it) => {
        const price = Number(it.calculatedPrice || it.basePrice) || 0;
        const qty = Math.min(50, Math.max(1, parseInt(it.quantity, 10) || 1));
        return {
          coverId: it.coverId || it.id,
          name: it.coverType?.name || it.name || 'Hi-Life Car Cover',
          brand: it.brand || '',
          brandId: it.brandId || '',
          model: it.model || '',
          modelId: it.modelId || '',
          size: it.size || '',
          bodyType: it.bodyType || '',
          unitPrice: price,
          quantity: qty,
          lineTotal: price * qty
        };
      });
    }
    return [];
  }, [initialProductResult, cartItems]);

  const selectedFallbackProduct = useMemo(
    () =>
      selectedCatalogId
        ? CATALOG_PRODUCTS.find((p) => p.id === selectedCatalogId) || null
        : CATALOG_PRODUCTS[0] || null,
    [selectedCatalogId]
  );

  const effectiveItems = useMemo(() => {
    if (selectedCatalogId && selectedFallbackProduct) {
      return [
        {
          coverId: selectedFallbackProduct.id,
          name: selectedFallbackProduct.name,
          brand: selectedFallbackProduct.brand,
          brandId: selectedFallbackProduct.brandId,
          model: selectedFallbackProduct.model,
          size: selectedFallbackProduct.size,
          bodyType: selectedFallbackProduct.bodyType,
          unitPrice: selectedFallbackProduct.price,
          quantity: 1,
          lineTotal: selectedFallbackProduct.price
        }
      ];
    }
    if (normalizedItems.length > 0) return normalizedItems;
    if (!selectedFallbackProduct) return [];
    return [
      {
        coverId: selectedFallbackProduct.id,
        name: selectedFallbackProduct.name,
        brand: selectedFallbackProduct.brand,
        brandId: selectedFallbackProduct.brandId,
        model: selectedFallbackProduct.model,
        size: selectedFallbackProduct.size,
        bodyType: selectedFallbackProduct.bodyType,
        unitPrice: selectedFallbackProduct.price,
        quantity: 1,
        lineTotal: selectedFallbackProduct.price
      }
    ];
  }, [selectedCatalogId, normalizedItems, selectedFallbackProduct]);

  const totalPayable = useMemo(
    () =>
      effectiveItems.reduce(
        (sum, item) => sum + (item.lineTotal || item.unitPrice * item.quantity),
        0
      ),
    [effectiveItems]
  );

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrorMessage('');
  };

  const buildWhatsAppPayload = (mode, orderId, verifiedItems, verifiedTotal) => {
    const itemsSummary = verifiedItems
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.quantity}x ${i.brand ? `${i.brand} ${i.model}` : i.name}${i.size ? ` [Size: ${i.size}]` : ''} — ₹${(i.lineTotal || i.unitPrice * i.quantity).toLocaleString('en-IN')}`
      )
      .join('\n');

    const lines = [
      `Hello ${BUSINESS_CONFIG.brandName}! 👋`,
      orderId ? `*Order Ref:* ${orderId}` : null,
      '',
      mode === 'qr'
        ? 'I have completed / am ready to pay via *Shop QR Code*:'
        : 'I would like to place an order via *WhatsApp Order Form*:',
      '',
      '*Order Items:*',
      itemsSummary,
      `*Total Amount:* ₹${Number(verifiedTotal).toLocaleString('en-IN')}`,
      '',
      '*Customer Details:*',
      `• Name: ${formData.customerName.trim()}`,
      `• Phone: ${normalizeIndianPhone(formData.phone)}`,
      formData.city.trim() ? `• City: ${formData.city.trim()}` : null,
      formData.address.trim() ? `• Address: ${formData.address.trim()}` : null,
      formData.pincode.trim() ? `• Pincode: ${formData.pincode.trim()}` : null,
      mode === 'qr' && formData.upiRef.trim() ? `• UPI Ref / UTR: ${formData.upiRef.trim()}` : null,
      formData.notes.trim() ? `• Notes: ${formData.notes.trim()}` : null,
      '',
      mode === 'qr'
        ? 'I will share the payment screenshot here. Please verify and confirm my order!'
        : 'Please confirm availability and payment/delivery details.'
    ]
      .filter((line) => line !== null)
      .join('\n');

    return {
      text: lines,
      url: `https://wa.me/${BUSINESS_CONFIG.whatsapp.number}?text=${encodeURIComponent(lines)}`
    };
  };

  const handleSubmitWhatsApp = async (e, mode) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (effectiveItems.length === 0) {
      setErrorMessage('Your order is empty. Please select at least one cover.');
      return;
    }

    const name = formData.customerName.trim();
    if (name.length < 2 || name.length > 80) {
      setErrorMessage('Please enter your full name (2–80 characters).');
      return;
    }

    const cleanPhone = normalizeIndianPhone(formData.phone);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setErrorMessage('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    const city = formData.city.trim();
    const address = formData.address.trim();
    const pincode = formData.pincode.replace(/\D/g, '');

    if (mode === 'whatsapp') {
      if (city.length < 2) {
        setErrorMessage('Please enter your delivery city.');
        return;
      }
      if (address.length < 5) {
        setErrorMessage('Please enter your full delivery address.');
        return;
      }
    }

    if (pincode && !/^\d{6}$/.test(pincode)) {
      setErrorMessage('Please enter a valid 6-digit pincode.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    let finalOrderId = '';
    let finalItems = effectiveItems;
    let finalTotal = totalPayable;

    try {
      const res = await fetch('/api/orders/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-guest-session-id': guestSessionId,
          'idempotency-key': idempotencyKey
        },
        body: JSON.stringify({
          idempotencyKey,
          guestSessionId,
          checkoutMode: mode,
          upiRef: formData.upiRef.trim(),
          notes: formData.notes.trim(),
          items: effectiveItems.map((it) => ({
            coverId: it.coverId,
            brand: it.brand,
            brandId: it.brandId,
            model: it.model,
            modelId: it.modelId,
            size: it.size,
            bodyType: it.bodyType,
            quantity: it.quantity
          })),
          customerDetails: {
            customerName: name,
            phone: cleanPhone,
            city,
            address,
            pincode
          }
        })
      });

      const data = await res.json();
      if (res.ok && data.success && data.order) {
        finalOrderId = data.order.id;
        finalItems = data.order.items || effectiveItems;
        finalTotal = data.order.totalAmount ?? totalPayable;
      } else if (res.status >= 400 && res.status < 500 && data.error) {
        setErrorMessage(data.error);
        setIsSubmitting(false);
        return;
      }
    } catch {
      // Backend unavailable (e.g. static Vercel hosting): generate unique reference
      const rand = Math.random().toString(16).slice(2, 6).toUpperCase();
      finalOrderId = `HL-WA-${Date.now().toString().slice(-6)}-${rand}`;
    }

    // Log order to Google Sheets (works on both static Vercel & local)
    if (BUSINESS_CONFIG.googleSheetsWebhookUrl) {
      const itemsSummary = finalItems
        .map(
          (i) =>
            `${i.quantity}x ${i.brand ? `${i.brand} ${i.model}` : i.name}${i.size ? ` [${i.size}]` : ''} (₹${(i.lineTotal || i.unitPrice * i.quantity).toLocaleString('en-IN')})`
        )
        .join(', ');

      fetch(BUSINESS_CONFIG.googleSheetsWebhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          orderId: finalOrderId,
          idempotencyKey,
          checkoutMode: mode,
          customerName: name,
          phone: cleanPhone,
          city,
          address,
          pincode,
          itemsSummary,
          totalAmount: finalTotal,
          upiRef: formData.upiRef.trim(),
          notes: formData.notes.trim()
        })
      }).catch(() => {});
    }

    const { text, url } = buildWhatsAppPayload(mode, finalOrderId, finalItems, finalTotal);
    const popup = window.open(url, '_blank', 'noopener,noreferrer');

    if (cartItems && cartItems.length > 0) {
      clearCart();
    }

    setSubmittedData({
      orderId: finalOrderId,
      whatsappUrl: url,
      messageText: text,
      popupBlocked: !popup
    });
    setIsSubmitting(false);
  };

  const handleCopyMessage = () => {
    if (!submittedData?.messageText) return;
    navigator.clipboard.writeText(submittedData.messageText);
    setCopiedMsg(true);
    setTimeout(() => setCopiedMsg(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto font-sans"
      onClick={() => {
        if (!isSubmitting) onClose();
      }}
    >
      <div
        className="relative w-full max-w-xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-stone-200 overflow-hidden text-left my-4 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600 text-white p-4 sm:p-5 border-b border-orange-400 flex items-center justify-between shrink-0 shadow-sm">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Hi-Life Logo"
              className="h-10 sm:h-11 w-auto object-contain drop-shadow-sm"
            />
            <div>
              <h3 className="text-sm sm:text-base font-black tracking-tight text-white">
                Hi-Life Checkout &amp; Order
              </h3>
              <p className="text-[11px] text-orange-100 mt-0.5 font-medium">
                Scan Shop QR Code to Pay or Order Directly via WhatsApp
              </p>
            </div>
          </div>

          <div className="text-right flex items-center gap-3">
            <div>
              <span className="text-[10px] text-orange-100 block uppercase font-semibold">Total</span>
              <span className="text-base sm:text-lg font-black text-white">
                ₹{totalPayable.toLocaleString('en-IN')}
              </span>
            </div>
            {!isSubmitting && (
              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        {!submittedData && (
          <div className="grid grid-cols-2 gap-2 p-3 bg-orange-50/60 border-b border-orange-100 shrink-0">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => {
                setActiveTab('qr');
                setErrorMessage('');
              }}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 ${
                activeTab === 'qr'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'bg-white text-stone-700 border border-orange-100 hover:border-orange-300'
              }`}
            >
              <QrCode className="w-4 h-4" />
              <span>Pay via Shop QR</span>
            </button>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => {
                setActiveTab('whatsapp');
                setErrorMessage('');
              }}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 ${
                activeTab === 'whatsapp'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-stone-700 border border-stone-200 hover:border-emerald-300'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Order Form</span>
            </button>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {submittedData ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-black text-stone-950">
                  Order Saved! Ready to Send on WhatsApp
                </h4>
                {submittedData.orderId && (
                  <p className="text-xs font-bold text-orange-700">
                    Reference ID: {submittedData.orderId}
                  </p>
                )}
                <p className="text-xs text-stone-600 max-w-sm mx-auto leading-relaxed">
                  Click the button below to open WhatsApp (+91 97391 17701) with your pre-filled order and share your payment screenshot if you paid via QR.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
                <a
                  href={submittedData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-md shadow-emerald-600/25"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open WhatsApp Now</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="w-full sm:w-auto px-4 py-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedMsg ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedMsg ? 'Copied!' : 'Copy Order Details'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-xs text-stone-500 hover:text-stone-900 underline cursor-pointer pt-1"
              >
                Close Window
              </button>
            </div>
          ) : (
            <>
              {/* Order Summary Box */}
              <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-stone-950 border-b border-stone-200 pb-1.5">
                  <span className="flex items-center gap-1.5">
                    <ShoppingBag className="w-3.5 h-3.5 text-orange-600" />
                    Selected Item{effectiveItems.length > 1 ? 's' : ''} ({effectiveItems.length})
                  </span>
                  <span className="text-orange-600">₹{totalPayable.toLocaleString('en-IN')}</span>
                </div>

                {normalizedItems.length > 0 && !selectedCatalogId ? (
                  <div className="space-y-1.5 max-h-28 overflow-y-auto">
                    {effectiveItems.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-[11px] text-stone-700">
                        <span className="truncate pr-2">
                          {item.quantity}x {item.brand && item.model ? `${item.brand} ${item.model}` : item.name}
                          {item.size ? ` (Size ${item.size})` : ''}
                        </span>
                        <span className="font-bold text-stone-950 shrink-0">
                          ₹{(item.lineTotal || item.unitPrice * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="pt-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block mb-1">
                      Choose Vehicle Model &amp; Size
                    </label>
                    <CustomDropdown
                      value={selectedCatalogId || selectedFallbackProduct?.id || ''}
                      onChange={(e) => setSelectedCatalogId(e.value ?? e.target.value)}
                      size="compact"
                      options={[
                        ...(normalizedItems.length > 0
                          ? [{ value: '', label: '← Keep Current Cart Items' }]
                          : []),
                        ...CATALOG_PRODUCTS.map((p) => ({
                          value: p.id,
                          label: `${p.brand} ${p.model} (${p.size}) — ₹${p.price}`
                        }))
                      ]}
                      title="Choose Vehicle Cover"
                    />
                  </div>
                )}
              </div>

              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-red-800 text-xs font-medium">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* TAB 1: SHOP QR CODE PAYMENT */}
              {activeTab === 'qr' && (
                <form onSubmit={(e) => handleSubmitWhatsApp(e, 'qr')} className="space-y-4">
                  <div className="p-4 rounded-2xl bg-orange-50/50 border border-orange-200 flex flex-col sm:flex-row items-center gap-4">
                    <div className="bg-white p-2 rounded-2xl border border-stone-200 shadow-sm shrink-0">
                      <img
                        src="/payment-qr.jpeg"
                        alt="Hanuman Tarpaulins Shop Payment QR Code"
                        className="w-44 h-44 sm:w-48 sm:h-48 object-contain rounded-xl"
                      />
                    </div>
                    <div className="space-y-2 text-center sm:text-left">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-orange-600 text-white text-[10px] font-bold uppercase tracking-wider">
                        Official Shop QR
                      </span>
                      <h4 className="text-sm font-black text-stone-950">
                        Scan &amp; Pay ₹{totalPayable.toLocaleString('en-IN')}
                      </h4>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        Scan using GPay, PhonePe, Paytm, or any UPI app. After paying, fill your details below to log your order and send the screenshot on WhatsApp (<strong className="text-stone-900">9739117701</strong>).
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      placeholder="Full Name *"
                      value={formData.customerName}
                      onChange={(e) => handleFieldChange('customerName', e.target.value)}
                      maxLength={80}
                      required
                      className="text-xs rounded-xl px-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                    <input
                      type="tel"
                      placeholder="10-Digit Mobile Number *"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                      maxLength={10}
                      required
                      className="text-xs rounded-xl px-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      placeholder="UPI Transaction / UTR No. (Optional)"
                      value={formData.upiRef}
                      onChange={(e) => handleFieldChange('upiRef', e.target.value)}
                      maxLength={60}
                      className="text-xs rounded-xl px-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                    <input
                      type="text"
                      placeholder="City (Optional)"
                      value={formData.city}
                      onChange={(e) => handleFieldChange('city', e.target.value)}
                      maxLength={80}
                      className="text-xs rounded-xl px-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      placeholder="Delivery Address (Optional for Store Pickup)"
                      value={formData.address}
                      onChange={(e) => handleFieldChange('address', e.target.value)}
                      maxLength={250}
                      className="sm:col-span-2 text-xs rounded-xl px-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                    <input
                      type="text"
                      placeholder="6-Digit Pincode"
                      value={formData.pincode}
                      onChange={(e) => handleFieldChange('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                      maxLength={6}
                      className="text-xs rounded-xl px-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Saving Order...</span>
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-4 h-4" />
                        <span>Confirm Payment on WhatsApp</span>
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* TAB 2: ALTERNATIVE WHATSAPP ORDER FORM */}
              {activeTab === 'whatsapp' && (
                <form onSubmit={(e) => handleSubmitWhatsApp(e, 'whatsapp')} className="space-y-3">
                  <p className="text-xs text-stone-600">
                    Prefer to order directly without scanning right now? Fill in your details and choose your item — your order will be logged and redirected to WhatsApp (<strong className="text-stone-900">9739117701</strong>).
                  </p>

                  {normalizedItems.length > 0 && !selectedCatalogId && (
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block mb-1">
                        Or Switch / Choose Another Item (Optional)
                      </label>
                      <CustomDropdown
                        value={selectedCatalogId}
                        onChange={(e) => setSelectedCatalogId(e.value ?? e.target.value)}
                        size="compact"
                        options={[
                          { value: '', label: 'Keep Current Cart Items' },
                          ...CATALOG_PRODUCTS.map((p) => ({
                            value: p.id,
                            label: `${p.brand} ${p.model} (Size ${p.size}) — ₹${p.price}`
                          }))
                        ]}
                        title="Choose Vehicle Cover"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="relative">
                      <User className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        placeholder="Full Name *"
                        value={formData.customerName}
                        onChange={(e) => handleFieldChange('customerName', e.target.value)}
                        maxLength={80}
                        required
                        className="w-full text-xs rounded-xl pl-8 pr-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                      />
                    </div>
                    <div className="relative">
                      <Phone className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3" />
                      <input
                        type="tel"
                        placeholder="10-Digit Mobile Number *"
                        value={formData.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                        maxLength={10}
                        required
                        className="w-full text-xs rounded-xl pl-8 pr-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      placeholder="City / State *"
                      value={formData.city}
                      onChange={(e) => handleFieldChange('city', e.target.value)}
                      maxLength={80}
                      required
                      className="text-xs rounded-xl px-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                    <input
                      type="text"
                      placeholder="6-Digit Pincode"
                      value={formData.pincode}
                      onChange={(e) => handleFieldChange('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                      maxLength={6}
                      className="text-xs rounded-xl px-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                    <input
                      type="text"
                      placeholder="Notes (Optional)"
                      value={formData.notes}
                      onChange={(e) => handleFieldChange('notes', e.target.value)}
                      maxLength={300}
                      className="text-xs rounded-xl px-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                  </div>

                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="Full Delivery Address (House/Flat No, Street, Landmark) *"
                      value={formData.address}
                      onChange={(e) => handleFieldChange('address', e.target.value)}
                      maxLength={250}
                      required
                      className="w-full text-xs rounded-xl pl-8 pr-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Saving Order...</span>
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-4 h-4" />
                        <span>Send Order to WhatsApp (9739117701)</span>
                      </>
                    )}
                  </button>
                </form>
              )}

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-stone-500 font-medium pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
                <span>Direct Order with Hanuman Tarpaulins • JC Road, Bangalore</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
