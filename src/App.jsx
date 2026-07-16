import React, { useState, useEffect } from 'react';
import { ShoppingCart, CheckCircle2, AlertCircle, Clock, Check, ChevronRight, Package, Info, MapPin, AlertTriangle, ShieldCheck, Pill, Beaker, Stethoscope, Tag, RefreshCcw } from 'lucide-react';

const mockData = {
  cart: [
    { id: 1, name: "Tata 1mg Multivitamin Supreme", qty: 2, price: 450 },
    { id: 2, name: "Shelcal 500 Tablet", qty: 1, price: 110 }
  ],
  deliveryAddress: "Home - B-402, Signature Towers, Gurgaon",
  totalAmount: 1010,
  
  orderItems: [
    { id: 1, name: "Tata 1mg Multivitamin Supreme", status: 'delivered', price: 450, expected: 'Delivered' },
    { id: 2, name: "Shelcal 500 Tablet", status: 'delivered', price: 110, expected: 'Delivered' },
    { id: 3, name: "Dolo 650 Tablet", status: 'delivered', price: 30, expected: 'Delivered' },
    { id: 4, name: "Accu-Chek Active Strips", status: 'refund', price: 850, expected: 'Expected by 24th Oct' },
    { id: 5, name: "Volini Pain Relief Spray", status: 'shipping', price: 140, expected: 'Arriving 22nd Oct' },
  ]
};

function CheckoutView({ view, scenario }) {
  const [isChecking, setIsChecking] = useState(false);
  const [checkResult, setCheckResult] = useState(null); 
  const [isPlaced, setIsPlaced] = useState(false);
  const [postOrderState, setPostOrderState] = useState('success'); 

  useEffect(() => {
    setIsPlaced(false);
    if (view === 'after') {
      setIsChecking(true);
      setCheckResult(null);
      const timer = setTimeout(() => {
        setIsChecking(false);
        setCheckResult(scenario === 'serviceable' ? 'success' : 'fail');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [view, scenario]);

  const handlePlaceOrder = () => {
    if (view === 'before') {
      setIsPlaced(true);
      setPostOrderState('success');
      setTimeout(() => setPostOrderState('delayed'), 1500);
      setTimeout(() => setPostOrderState('ticket'), 3500);
    } else {
      setIsPlaced(true);
    }
  }

  if (isPlaced && view === 'before') {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-in fade-in zoom-in duration-300">
         <div className="text-center mb-6">
           {postOrderState === 'success' && <div className="mx-auto w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 transition-all"><Check className="w-7 h-7"/></div>}
           {postOrderState === 'delayed' && <div className="mx-auto w-14 h-14 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-4 transition-all"><Clock className="w-7 h-7"/></div>}
           {postOrderState === 'ticket' && <div className="mx-auto w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4 transition-all"><AlertTriangle className="w-7 h-7"/></div>}
           
           <h3 className="font-bold text-xl text-gray-800 transition-all">
             {postOrderState === 'success' ? 'Order Placed' : 
              postOrderState === 'delayed' ? 'Delivery Delayed' : 'Serviceability Issue'}
           </h3>
           <p className="text-sm text-gray-500 mt-2 transition-all">
             {postOrderState === 'success' ? 'Arriving by 6:00 PM today' :
              postOrderState === 'delayed' ? 'Running late, expected by 9:00 PM' : 'Your order cannot be fulfilled'}
           </p>
         </div>

         {postOrderState === 'ticket' && (
           <div className="bg-red-50 border border-red-100 rounded-xl p-4 animate-in slide-in-from-bottom-4 fade-in">
              <div className="flex gap-3">
                <Info className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-red-800">Support Ticket Update</h4>
                  <p className="text-xs text-red-700 mt-1.5 leading-relaxed font-medium">
                    We apologize, but your area was found to be non-serviceable by our local delivery partner. A refund has been initiated.
                  </p>
                  <div className="mt-3 inline-block bg-red-200 text-red-800 text-[10px] font-bold px-2 py-1 rounded tracking-wide border border-red-300">
                    4TH TIME THIS HAS HAPPENED
                  </div>
                </div>
              </div>
           </div>
         )}
      </div>
    );
  }

  if (isPlaced && view === 'after') {
    return (
       <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center animate-in zoom-in fade-in duration-300">
          <div className="mx-auto w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-5"><CheckCircle2 className="w-8 h-8"/></div>
          <h3 className="font-bold text-2xl text-gray-800">Order Confirmed!</h3>
          <p className="text-gray-500 mt-2 text-sm font-medium">Delivery by 6:00 PM today is verified.</p>
       </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 animate-in fade-in duration-300 h-full">
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
         <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2"><ShoppingCart className="w-4 h-4 text-tata-blue"/> Order Summary</h3>
         {mockData.cart.map(item => (
           <div key={item.id} className="flex justify-between items-center py-2.5 border-b border-gray-50 last:border-0">
             <div>
               <p className="text-sm font-medium text-gray-800">{item.name}</p>
               <p className="text-xs text-gray-500 mt-0.5">Qty: {item.qty}</p>
             </div>
             <p className="text-sm font-bold text-gray-800">₹{item.price}</p>
           </div>
         ))}
         <div className="flex justify-between items-center pt-3 mt-1 border-t border-gray-100">
            <span className="text-sm font-bold text-gray-800">Total</span>
            <span className="text-sm font-bold text-primary">₹{mockData.totalAmount}</span>
         </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 relative overflow-hidden">
         <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2"><MapPin className="w-4 h-4 text-tata-blue"/> Delivery Address</h3>
         <p className="text-sm text-gray-600 mb-3 font-medium bg-gray-50 p-2.5 rounded-lg border border-gray-100">{mockData.deliveryAddress}</p>
         
         {view === 'before' && (
           <div className="bg-blue-50 text-tata-blue text-xs px-3 py-2.5 rounded-lg font-bold flex items-center gap-2 border border-blue-100">
             <Clock className="w-4 h-4" /> Delivered by 6:00 PM today
           </div>
         )}

         {view === 'after' && (
           <div className="mt-3">
             {isChecking && (
               <div className="bg-gray-50 rounded-xl p-3.5 flex items-center gap-3 border border-gray-100 animate-pulse">
                 <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                 <span className="text-sm font-semibold text-gray-600">Checking delivery feasibility...</span>
               </div>
             )}
             
             {!isChecking && checkResult === 'success' && (
               <div className="bg-emerald-50 text-emerald-700 text-sm px-3.5 py-3.5 rounded-xl font-bold flex items-start gap-2.5 animate-in slide-in-from-top-2 border border-emerald-200 shadow-sm">
                 <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" /> 
                 <span>✓ Deliverable to your address by 6:00 PM today</span>
               </div>
             )}

             {!isChecking && checkResult === 'fail' && (
               <div className="bg-amber-50 text-amber-800 text-sm px-3.5 py-3.5 rounded-xl flex items-start gap-2.5 animate-in slide-in-from-top-2 border border-amber-200 shadow-sm">
                 <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-amber-600" /> 
                 <div className="flex flex-col gap-2">
                   <span className="font-bold text-amber-900">Delivery Window Unavailable</span>
                   <span className="text-xs text-amber-700 leading-relaxed font-medium">This item can't be delivered to your address within the usual window. Nearest options:</span>
                   
                   <div className="mt-1.5 flex flex-col gap-1.5">
                     <button className="bg-white border border-amber-300 px-3 py-2 rounded-lg text-xs font-bold text-amber-800 text-left hover:bg-amber-100 transition-colors shadow-sm flex justify-between items-center">
                       Extended 24hr Delivery <ChevronRight className="w-3 h-3"/>
                     </button>
                     <button className="bg-white border border-amber-300 px-3 py-2 rounded-lg text-xs font-bold text-amber-800 text-left hover:bg-amber-100 transition-colors shadow-sm flex justify-between items-center">
                       Pickup from Apollo Pharmacy (2km) <ChevronRight className="w-3 h-3"/>
                     </button>
                   </div>
                 </div>
               </div>
             )}
           </div>
         )}
      </div>

      <div className="mt-4">
        <button 
          onClick={handlePlaceOrder}
          disabled={view === 'after' && (isChecking || checkResult === 'fail')}
          className={`w-full py-3.5 rounded-xl font-bold text-white transition-all shadow-md text-sm ${
            view === 'after' && (isChecking || checkResult === 'fail') 
              ? 'bg-gray-300 text-gray-500 shadow-none cursor-not-allowed' 
              : 'bg-primary hover:bg-primary-hover active:scale-95 shadow-primary/30'
          }`}
        >
          {view === 'after' && isChecking ? 'Validating Address...' : `Place Order • ₹${mockData.totalAmount}`}
        </button>
      </div>
    </div>
  );
}

function ServiceabilityTab() {
  const [view, setView] = useState('after');
  const [simulatedOutcome, setSimulatedOutcome] = useState('unserviceable'); 

  return (
    <div className="p-4 flex flex-col gap-4 relative h-full">
      <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 mb-2">
         <div className="flex justify-between items-center mb-3">
           <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Experience</span>
           <div className="flex bg-gray-100 rounded-lg p-1">
             <button onClick={() => setView('before')} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${view === 'before' ? 'bg-white shadow text-gray-800' : 'text-gray-500'}`}>Before</button>
             <button onClick={() => setView('after')} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${view === 'after' ? 'bg-white shadow text-primary' : 'text-gray-500'}`}>After</button>
           </div>
         </div>

         {view === 'after' && (
           <div className="flex justify-between items-center pt-3 border-t border-gray-100">
             <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Scenario</span>
             <div className="flex bg-gray-100 rounded-lg p-1">
               <button onClick={() => setSimulatedOutcome('serviceable')} className={`px-3 py-1.5 text-[10px] font-bold rounded-md transition-all ${simulatedOutcome === 'serviceable' ? 'bg-emerald-100 text-emerald-700 shadow-sm' : 'text-gray-500'}`}>Deliverable</button>
               <button onClick={() => setSimulatedOutcome('unserviceable')} className={`px-3 py-1.5 text-[10px] font-bold rounded-md transition-all ${simulatedOutcome === 'unserviceable' ? 'bg-amber-100 text-amber-700 shadow-sm' : 'text-gray-500'}`}>Not Deliverable</button>
             </div>
           </div>
         )}
      </div>

      <div className="flex-1 transition-all duration-300">
        <CheckoutView view={view} scenario={simulatedOutcome} />
      </div>
    </div>
  )
}

function FulfillmentBefore() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100">
          <Package className="w-6 h-6 text-gray-400" />
        </div>
        <div>
          <h3 className="font-bold text-gray-800 text-lg">Order #TMG-8472</h3>
          <p className="text-xs text-gray-500 font-medium">Placed on 20th Oct</p>
        </div>
      </div>
      
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
        <h4 className="font-bold text-gray-800 mb-2">5 items ordered</h4>
        <p className="text-sm text-gray-600 leading-relaxed border-t border-gray-200 pt-3 mt-2 font-medium">
          3 items delivered. There will be a refund.
        </p>
      </div>
    </div>
  )
}

function FulfillmentAfter() {
  const deliveredCount = mockData.orderItems.filter(i => i.status === 'delivered').length;
  const refundCount = mockData.orderItems.filter(i => i.status === 'refund').length;
  const shippingCount = mockData.orderItems.filter(i => i.status === 'shipping').length;
  const total = mockData.orderItems.length;

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-5">
          <div>
            <h3 className="font-bold text-gray-800 text-lg">Order #TMG-8472</h3>
            <p className="text-xs text-gray-500 font-medium mt-0.5">Placed on 20th Oct</p>
          </div>
          <span className="text-[10px] font-bold text-tata-blue bg-blue-50 px-2 py-1 rounded border border-blue-100 uppercase tracking-wider flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> Verified
          </span>
        </div>

        <div className="mb-2">
          <div className="flex justify-between text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-wider px-1">
            <span className="text-emerald-600">{deliveredCount} Delivered</span>
            <span className="text-amber-600">{refundCount} Refund</span>
            <span className="text-tata-blue">{shippingCount} Transit</span>
          </div>
          <div className="flex h-3 rounded-full overflow-hidden bg-gray-100 gap-0.5 shadow-inner">
            <div className="bg-emerald-500" style={{ width: `${(deliveredCount/total)*100}%` }}></div>
            <div className="bg-amber-500" style={{ width: `${(refundCount/total)*100}%` }}></div>
            <div className="bg-tata-blue" style={{ width: `${(shippingCount/total)*100}%` }}></div>
          </div>
          <div className="text-center mt-3">
             <span className="text-xs text-gray-500 font-semibold bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
               {deliveredCount} of {total} delivered · {refundCount} refunding · {shippingCount} in transit
             </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex justify-between items-center">
           <h4 className="font-bold text-gray-800 text-sm">Itemized Status</h4>
           <span className="text-xs font-bold text-gray-500 bg-white px-2 py-1 rounded border border-gray-200">{total} Items</span>
        </div>
        <div className="flex flex-col">
          {mockData.orderItems.map((item, idx) => (
            <div key={item.id} className={`p-4 flex gap-4 ${idx !== mockData.orderItems.length -1 ? 'border-b border-gray-50' : ''}`}>
               <div className="w-12 h-12 bg-white rounded-xl flex-shrink-0 flex items-center justify-center border border-gray-200 text-gray-400 font-bold text-sm shadow-sm">
                 {item.name.substring(0,2).toUpperCase()}
               </div>
               <div className="flex-1">
                 <p className="text-sm font-bold text-gray-800 line-clamp-1">{item.name}</p>
                 
                 {item.status === 'delivered' && (
                   <div className="mt-2 inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-md border border-emerald-200 font-bold">
                     <CheckCircle2 className="w-3.5 h-3.5" /> Delivered
                   </div>
                 )}
                 {item.status === 'refund' && (
                   <div className="mt-2 inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 text-xs px-2.5 py-1 rounded-md border border-amber-200 font-bold">
                     <AlertCircle className="w-3.5 h-3.5" /> Refund Processing — ₹{item.price}
                   </div>
                 )}
                 {item.status === 'shipping' && (
                   <div className="mt-2 inline-flex items-center gap-1.5 bg-blue-50 text-tata-blue text-xs px-2.5 py-1 rounded-md border border-blue-200 font-bold">
                     <Package className="w-3.5 h-3.5" /> Still Shipping
                   </div>
                 )}
                 
                 {(item.status === 'refund' || item.status === 'shipping') && (
                   <p className="text-[11px] text-gray-500 mt-1.5 font-medium flex items-center gap-1">
                     <Clock className="w-3 h-3"/> {item.expected}
                   </p>
                 )}
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function FulfillmentTab() {
  const [view, setView] = useState('after');
  
  return (
    <div className="p-4 flex flex-col gap-4 relative h-full">
      <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 mb-2 flex justify-between items-center">
         <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Experience</span>
         <div className="flex bg-gray-100 rounded-lg p-1">
           <button onClick={() => setView('before')} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${view === 'before' ? 'bg-white shadow text-gray-800' : 'text-gray-500'}`}>Before</button>
           <button onClick={() => setView('after')} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${view === 'after' ? 'bg-white shadow text-primary' : 'text-gray-500'}`}>After</button>
         </div>
      </div>

      <div className="flex-1 animate-in fade-in transition-all duration-300">
        {view === 'before' ? <FulfillmentBefore /> : <FulfillmentAfter />}
      </div>
    </div>
  )
}

function AnswerFirstTab() {
  const [view, setView] = useState('after');
  const [context, setContext] = useState('refill'); // 'refill' | 'lab' | 'transit'

  return (
    <div className="p-4 flex flex-col gap-4 relative h-full">
      <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 mb-2">
         <div className="flex justify-between items-center mb-3">
           <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Experience</span>
           <div className="flex bg-gray-100 rounded-lg p-1">
             <button onClick={() => setView('before')} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${view === 'before' ? 'bg-white shadow text-gray-800' : 'text-gray-500'}`}>Before</button>
             <button onClick={() => setView('after')} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${view === 'after' ? 'bg-white shadow text-primary' : 'text-gray-500'}`}>After</button>
           </div>
         </div>

         {view === 'after' && (
           <div className="flex justify-between items-center pt-3 border-t border-gray-100">
             <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Scenario</span>
             <div className="flex bg-gray-100 rounded-lg p-1 gap-1">
               <button onClick={() => setContext('refill')} className={`px-2 py-1.5 text-[10px] font-bold rounded-md transition-all ${context === 'refill' ? 'bg-white shadow-sm text-primary' : 'text-gray-500'}`}>Refill</button>
               <button onClick={() => setContext('lab')} className={`px-2 py-1.5 text-[10px] font-bold rounded-md transition-all ${context === 'lab' ? 'bg-white shadow-sm text-primary' : 'text-gray-500'}`}>Lab Result</button>
               <button onClick={() => setContext('transit')} className={`px-2 py-1.5 text-[10px] font-bold rounded-md transition-all ${context === 'transit' ? 'bg-white shadow-sm text-primary' : 'text-gray-500'}`}>Transit</button>
             </div>
           </div>
         )}
      </div>

      <div className="flex-1 transition-all duration-300">
        {view === 'before' ? <AnswerFirstBefore /> : <AnswerFirstAfter context={context} />}
      </div>
    </div>
  );
}

function AnswerFirstBefore() {
  return (
    <div className="grid grid-cols-2 gap-3 animate-in fade-in zoom-in duration-300">
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 hover:shadow-md transition-shadow cursor-pointer">
        <div className="w-14 h-14 bg-orange-50 text-primary rounded-full flex items-center justify-center"><Pill className="w-7 h-7" /></div>
        <span className="text-sm font-bold text-gray-800">Pharmacy</span>
      </div>
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 hover:shadow-md transition-shadow cursor-pointer">
        <div className="w-14 h-14 bg-blue-50 text-tata-blue rounded-full flex items-center justify-center"><Beaker className="w-7 h-7" /></div>
        <span className="text-sm font-bold text-gray-800">Lab Tests</span>
      </div>
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 hover:shadow-md transition-shadow cursor-pointer">
        <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center"><Stethoscope className="w-7 h-7" /></div>
        <span className="text-sm font-bold text-gray-800">Consult</span>
      </div>
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 hover:shadow-md transition-shadow cursor-pointer">
        <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center"><Tag className="w-7 h-7" /></div>
        <span className="text-sm font-bold text-gray-800">Offers</span>
      </div>
    </div>
  );
}

function AnswerFirstAfter({ context }) {
  const content = {
    refill: {
      icon: <RefreshCcw className="w-8 h-8 text-primary" />,
      title: "Reorder your BP medication",
      desc: "3 days left. Order now to get it by Thursday.",
      cta: "Reorder now",
      color: "bg-orange-50",
      borderColor: "border-primary/20",
      btnClass: "bg-primary text-white hover:bg-primary-hover"
    },
    lab: {
      icon: <AlertCircle className="w-8 h-8 text-amber-600" />,
      title: "Your cholesterol came back high",
      desc: "LDL 168 mg/dL, above normal range. A doctor consult is recommended.",
      cta: "Consult a doctor",
      color: "bg-amber-50",
      borderColor: "border-amber-200",
      btnClass: "bg-amber-600 text-white hover:bg-amber-700"
    },
    transit: {
      icon: <Package className="w-8 h-8 text-tata-blue" />,
      title: "Your order arrives in 18 minutes",
      desc: "Tata 1mg Multivitamin & 2 more items are on the way.",
      cta: "Track order",
      color: "bg-blue-50",
      borderColor: "border-blue-200",
      btnClass: "bg-tata-blue text-white hover:bg-blue-800"
    }
  }[context];

  return (
    <div key={context} className={`bg-white rounded-2xl p-6 shadow-md border ${content.borderColor} flex flex-col items-center text-center animate-in slide-in-from-bottom-4 fade-in duration-300 relative overflow-hidden mt-2`}>
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-black/5 to-transparent"></div>
      <div className={`w-20 h-20 ${content.color} rounded-full flex items-center justify-center mb-5`}>
        {content.icon}
      </div>
      <h3 className="font-bold text-xl text-gray-800 mb-2 leading-tight">{content.title}</h3>
      <p className="text-sm text-gray-600 mb-6 font-medium px-2">{content.desc}</p>
      
      <button className={`w-full py-3.5 rounded-xl font-bold transition-all shadow-sm ${content.btnClass}`}>
        {content.cta}
      </button>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('serviceability');
  
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4 font-sans selection:bg-primary/20">
      <div className="w-full max-w-[390px] bg-gray-100 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col h-[820px] border-[8px] border-white ring-1 ring-gray-200 relative">
        <div className="bg-white px-5 pt-10 pb-4 shadow-sm z-10 sticky top-0 border-b border-gray-100">
          <div className="flex items-center gap-2.5 mb-5">
             <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-black text-lg shadow-sm">1</div>
             <span className="font-black text-gray-800 text-xl tracking-tight">Tata 1mg</span>
             <ShieldCheck className="w-5 h-5 text-tata-blue ml-auto opacity-80" />
          </div>
          
          <div className="flex bg-gray-50 p-1.5 rounded-xl border border-gray-100 overflow-x-auto hide-scrollbar gap-1.5">
            <button 
              className={`whitespace-nowrap px-3.5 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'serviceability' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:bg-gray-100'}`}
              onClick={() => setActiveTab('serviceability')}
            >
              Serviceability
            </button>
            <button 
              className={`whitespace-nowrap px-3.5 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'fulfillment' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:bg-gray-100'}`}
              onClick={() => setActiveTab('fulfillment')}
            >
              Fulfillment
            </button>
            <button 
              className={`whitespace-nowrap px-3.5 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'answerFirst' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:bg-gray-100'}`}
              onClick={() => setActiveTab('answerFirst')}
            >
              Answer-First Home
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto relative bg-gray-50 custom-scrollbar pb-6">
          {activeTab === 'serviceability' && <ServiceabilityTab />}
          {activeTab === 'fulfillment' && <FulfillmentTab />}
          {activeTab === 'answerFirst' && <AnswerFirstTab />}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #E5E7EB;
          border-radius: 20px;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
