import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, CreditCard, ChevronRight, User, Globe, Phone, Mail, Award, KeyRound } from 'lucide-react';
import { useAppState, CURRENCY_RATES } from '../context/StateContext';
import { Tour, Vehicle } from '../types';

interface BookingModalProps {
  type: 'tour' | 'car';
  item: Tour | Vehicle;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ type, item, onClose }) => {
  const { addBooking, currency } = useAppState();
  const [step, setStep] = useState<number>(1);
  const [guests, setGuests] = useState<number>(1);
  const [durationDays, setDurationDays] = useState<number>(type === 'car' ? 3 : (item as Tour).durationDays);

  const curr = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;
  const singlePrice = type === 'tour' ? (item as Tour).priceUSD : (item as Vehicle).pricePerDayUSD;
  const rawTotal = type === 'tour' ? singlePrice * guests : singlePrice * durationDays;
  const convertedTotal = Math.round(rawTotal * curr.rate);

  // Form states
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [nationality, setNationality] = useState<string>('United States');
  const [specialReq, setSpecialReq] = useState<string>('');

  // Payment card states
  const [cardNumber, setCardNumber] = useState<string>('');
  const [cardName, setCardName] = useState<string>('');
  const [expDate, setExpDate] = useState<string>('');
  const [cvc, setCvc] = useState<string>('');
  const [paymentLoading, setPaymentLoading] = useState<boolean>(false);
  const [bookingResult, setBookingResult] = useState<any>(null);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardNumber(formatCardNumber(e.target.value));
  };

  const formatExpDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleExpDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setExpDate(formatExpDate(e.target.value));
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(prev => prev + 1);
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentLoading(true);

    // Simulate luxury credit card authorization
    setTimeout(() => {
      setPaymentLoading(false);
      
      const newBooking = addBooking({
        type,
        itemId: item.id,
        itemName: item.name || (item as Tour).title,
        startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 14 days from now
        endDate: type === 'car' ? new Date(Date.now() + (14 + durationDays) * 24 * 60 * 60 * 1000).toISOString().split('T')[0] : undefined,
        travelerInfo: {
          fullName,
          email,
          phone,
          nationality,
          specialRequirements: specialReq,
          guestsCount: type === 'tour' ? guests : 1
        },
        paymentInfo: {
          cardBrand: cardNumber.startsWith('4') ? 'Visa' : 'Mastercard',
          last4: cardNumber.slice(-4) || '8842',
          amountPaid: rawTotal,
          status: 'paid'
        },
        status: 'confirmed'
      });

      setBookingResult(newBooking);
      setStep(4);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" id="booking-modal-overlay">
      <div className="bg-white border border-slate-200 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]" id="booking-modal-container">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-200 bg-emerald-900 flex items-center justify-between" id="booking-modal-header">
          <div>
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">Adventure Booking Portal</span>
            <h3 className="font-display font-bold text-white text-xl mt-1 truncate max-w-[400px]">
              {item.name || (item as Tour).title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-emerald-200 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            id="booking-modal-close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Steps indicator */}
        <div className="bg-slate-50 px-8 py-3.5 border-b border-slate-200 flex justify-between items-center text-xs text-slate-500 font-medium" id="booking-wizard-steps">
          <span className={`${step >= 1 ? 'text-emerald-900 font-bold' : ''}`}>1. Review</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className={`${step >= 2 ? 'text-emerald-900 font-bold' : ''}`}>2. Travelers</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className={`${step >= 3 ? 'text-emerald-900 font-bold' : ''}`}>3. Payment</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className={`${step >= 4 ? 'text-emerald-600 font-bold' : ''}`}>4. Success</span>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50" id="booking-modal-body">
          
          {/* STEP 1: REVIEW AND OPTIONS */}
          {step === 1 && (
            <div className="space-y-6" id="booking-step-1">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm" id="booking-summary-card">
                <h4 className="text-xs font-semibold text-emerald-800 uppercase tracking-wider mb-2">Selected Package details</h4>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="booking-summary-details">
                  <div>
                    <p className="font-display font-bold text-slate-900 text-lg">{item.name || (item as Tour).title}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {type === 'tour' ? `Duration: ${(item as Tour).durationDays} Days / ${(item as Tour).adventureType} Adventure` : `Category: ${(item as Vehicle).type.toUpperCase()} / Trans: ${(item as Vehicle).transmission}`}
                    </p>
                  </div>
                  <div className="sm:text-right" id="booking-single-price-calc">
                    <p className="text-xs text-slate-400">Rate</p>
                    <p className="font-display font-bold text-emerald-800 text-lg">{curr.symbol}{Math.round(singlePrice * curr.rate)} {type === 'tour' ? '/ traveler' : '/ day'}</p>
                  </div>
                </div>
              </div>

              {type === 'tour' ? (
                <div className="space-y-2" id="booking-guest-count-selection">
                  <label className="block text-sm font-semibold text-slate-700">Number of Travelers</label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      disabled={guests <= 1}
                      onClick={() => setGuests(prev => prev - 1)}
                      className="w-10 h-10 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg font-bold disabled:opacity-30 transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-12 text-center text-lg font-bold text-slate-900">{guests}</span>
                    <button
                      type="button"
                      disabled={guests >= (item as Tour).availableSpots}
                      onClick={() => setGuests(prev => prev + 1)}
                      className="w-10 h-10 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg font-bold disabled:opacity-30 transition-colors cursor-pointer"
                    >
                      +
                    </button>
                    <span className="text-xs text-slate-500 ml-2">({(item as Tour).availableSpots} remaining seats left)</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2" id="booking-days-count-selection">
                  <label className="block text-sm font-semibold text-slate-700">Rental Duration (Days)</label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      disabled={durationDays <= 1}
                      onClick={() => setDurationDays(prev => prev - 1)}
                      className="w-10 h-10 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg font-bold disabled:opacity-30 transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-12 text-center text-lg font-bold text-slate-900">{durationDays}</span>
                    <button
                      type="button"
                      onClick={() => setDurationDays(prev => prev + 1)}
                      className="w-10 h-10 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg font-bold transition-colors cursor-pointer"
                    >
                      +
                    </button>
                    <span className="text-xs text-slate-500 ml-2">Days</span>
                  </div>
                </div>
              )}

              <div className="border-t border-slate-200 pt-5 flex justify-between items-center" id="booking-step-1-footer">
                <div>
                  <span className="text-xs text-slate-500">All-Inclusive Quote ({currency})</span>
                  <p className="text-3xl font-display font-bold text-slate-900 mt-1">
                    {curr.symbol}{convertedTotal}
                  </p>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="bg-emerald-900 hover:bg-emerald-800 text-white font-display font-bold text-sm tracking-wide px-6 py-3 rounded-xl flex items-center gap-2 hover:scale-[1.02] transition-all cursor-pointer shadow-sm"
                  id="booking-review-next-btn"
                >
                  Continue to details <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: TRAVELER INFORMATION FORM */}
          {step === 2 && (
            <form onSubmit={handleNextStep} className="space-y-4" id="booking-step-2-form">
              <h4 className="text-sm font-semibold text-emerald-900 uppercase tracking-wider mb-2">Lead Traveler Contact Information</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">Full Legal Name (as in passport)</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 shadow-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane.doe@example.com"
                      className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 shadow-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">Mobile Number (with WhatsApp)</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 shadow-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">Country of Citizenship</label>
                  <div className="relative">
                    <Globe className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={nationality}
                      onChange={(e) => setNationality(e.target.value)}
                      placeholder="United States"
                      className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 shadow-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">Special Requests / Dietary / Medical Notes (Optional)</label>
                <textarea
                  value={specialReq}
                  onChange={(e) => setSpecialReq(e.target.value)}
                  placeholder="E.g. Vegetarian diet, high altitude medicine prescription requirements, extra luggage storage details..."
                  rows={3}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 shadow-sm resize-none"
                />
              </div>

              <div className="border-t border-slate-200 pt-5 flex justify-between items-center" id="booking-step-2-footer">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-slate-500 hover:text-slate-800 text-sm font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  Back to Review
                </button>
                <button
                  type="submit"
                  className="bg-emerald-900 hover:bg-emerald-800 text-white font-display font-bold text-sm tracking-wide px-6 py-3 rounded-xl flex items-center gap-2 hover:scale-[1.02] transition-all cursor-pointer shadow-sm"
                  id="booking-form-next-btn"
                >
                  Continue to checkout <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: SECURE PAYMENT GATEWAY */}
          {step === 3 && (
            <form onSubmit={handlePaymentSubmit} className="space-y-5" id="booking-step-3-form">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2" id="booking-checkout-header">
                <h4 className="text-sm font-semibold text-emerald-900 uppercase tracking-wider">Secure Payment Authorization</h4>
                <div className="flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg w-fit">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>SSL Encrypted Checkout</span>
                </div>
              </div>

              {/* Simulated Luxury Credit Card UI */}
              <div className="relative w-full h-48 bg-gradient-to-br from-emerald-950 via-[#0a2e24] to-slate-900 rounded-2xl p-6 border border-emerald-500/30 text-white shadow-xl flex flex-col justify-between overflow-hidden" id="stylized-credit-card">
                {/* Chip and brand */}
                <div className="flex justify-between items-center" id="card-design-top">
                  <div className="w-10 h-7 bg-amber-500/20 border border-amber-500/40 rounded-md flex items-center justify-center font-bold text-amber-400 text-xs" id="card-design-chip">
                    <KeyRound className="w-4 h-4 text-amber-400" />
                  </div>
                  <span className="font-display font-bold italic text-amber-400 text-sm tracking-widest uppercase">Zenith Platinum</span>
                </div>

                {/* Card Number */}
                <div className="my-2" id="card-design-number-container">
                  <span className="font-mono text-xl tracking-widest text-emerald-50 block">
                    {cardNumber || '•••• •••• •••• ••••'}
                  </span>
                </div>

                {/* Bottom details */}
                <div className="flex justify-between items-end" id="card-design-bottom">
                  <div>
                    <span className="text-[9px] uppercase text-emerald-300/60 tracking-wider block">Cardholder</span>
                    <span className="font-sans font-medium text-emerald-100 uppercase text-xs">
                      {cardName || 'Jane Doe'}
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <div>
                      <span className="text-[9px] uppercase text-emerald-300/60 tracking-wider block">Expires</span>
                      <span className="font-mono text-xs text-emerald-100">
                        {expDate || 'MM/YY'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase text-emerald-300/60 tracking-wider block">CVC</span>
                      <span className="font-mono text-xs text-emerald-100">
                        {cvc || '•••'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Inputs */}
              <div className="space-y-4" id="card-form-inputs">
                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider">Cardholder Name</label>
                  <input
                    type="text"
                    required
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 shadow-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider">Card Number</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      maxLength={19}
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      placeholder="4000 1234 5678 9010"
                      className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 shadow-sm font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider">Expiration Date</label>
                    <input
                      type="text"
                      required
                      maxLength={5}
                      value={expDate}
                      onChange={handleExpDateChange}
                      placeholder="MM/YY"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 shadow-sm font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider">Security Code (CVC)</label>
                    <input
                      type="password"
                      required
                      maxLength={4}
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value.replace(/[^0-9]/g, ''))}
                      placeholder="•••"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 shadow-sm font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Checkout Footer and Submit button */}
              <div className="border-t border-slate-200 pt-5 flex justify-between items-center" id="booking-payment-footer">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-slate-500 hover:text-slate-800 text-sm font-semibold cursor-pointer transition-colors"
                >
                  Back to Details
                </button>
                <button
                  type="submit"
                  disabled={paymentLoading || !cardNumber || !cardName || !expDate || !cvc}
                  className="bg-emerald-900 hover:bg-emerald-800 disabled:opacity-50 text-white font-display font-bold text-sm tracking-wide px-6 py-3 rounded-xl flex items-center gap-2 hover:scale-[1.02] transition-all cursor-pointer shadow-sm"
                  id="booking-pay-now-btn"
                >
                  {paymentLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Authorizing...
                    </>
                  ) : (
                    <>
                      Authorize Payment {curr.symbol}{convertedTotal}
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: SUCCESS CONFIRMATION */}
          {step === 4 && bookingResult && (
            <div className="text-center py-6 space-y-6" id="booking-step-4-success">
              <div className="flex justify-center" id="success-icon-container">
                <CheckCircle className="w-20 h-20 text-emerald-600 animate-bounce" id="success-checkmark" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-display font-bold text-slate-900 text-2xl tracking-wide">Voyage Confirmed!</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Congratulations! Your luxury adventure is booked successfully. A detailed confirmation itinerary packet and receipt have been transmitted to your email.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 max-w-sm mx-auto space-y-3 shadow-sm" id="booking-success-card">
                <div className="flex justify-between items-center text-xs text-slate-500 border-b border-slate-100 pb-2.5">
                  <span>Booking Code</span>
                  <span className="font-mono font-bold text-emerald-850 text-sm bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-100">{bookingResult.bookingCode}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-500 border-b border-slate-100 pb-2.5">
                  <span>Package</span>
                  <span className="text-slate-800 font-medium text-right truncate max-w-[200px]">{bookingResult.itemName}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-500 border-b border-slate-100 pb-2.5">
                  <span>Start Date</span>
                  <span className="text-slate-800 font-medium">{bookingResult.startDate}</span>
                </div>
                {bookingResult.endDate && (
                  <div className="flex justify-between text-xs text-slate-500 border-b border-slate-100 pb-2.5">
                    <span>Return Date</span>
                    <span className="text-slate-800 font-medium">{bookingResult.endDate}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Authorized Paid</span>
                  <span className="text-emerald-700 font-bold text-sm">
                    {curr.symbol}{convertedTotal}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 justify-center text-xs text-slate-500" id="success-trust-badges">
                <Award className="w-4 h-4 text-emerald-700" />
                <span>Certified Sustainable Tourism Partner</span>
              </div>

              <button
                onClick={onClose}
                className="bg-emerald-900 hover:bg-emerald-800 text-white font-display font-bold text-sm tracking-wide px-8 py-3 rounded-xl hover:scale-[1.02] transition-all mx-auto cursor-pointer shadow-sm"
                id="booking-success-close-btn"
              >
                Return to Portal
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
