import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Mail, Phone, MapPin } from 'lucide-react';

// Color palette - 20 base colors for both socks and belts
const COLORS = [
  { name: 'Navy', hex: '#001f3f' },
  { name: 'Royal Blue', hex: '#0074D9' },
  { name: 'Columbia Blue', hex: '#7FDBFF' },
  { name: 'Red', hex: '#FF4136' },
  { name: 'Cardinal', hex: '#8B0000' },
  { name: 'Maroon', hex: '#85144b' },
  { name: 'Black', hex: '#111111' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Gray', hex: '#AAAAAA' },
  { name: 'Silver', hex: '#DDDDDD' },
  { name: 'Gold', hex: '#FFD700' },
  { name: 'Vegas Gold', hex: '#C5B358' },
  { name: 'Yellow', hex: '#FFDC00' },
  { name: 'Orange', hex: '#FF851B' },
  { name: 'Purple', hex: '#B10DC9' },
  { name: 'Forest Green', hex: '#2ECC40' },
  { name: 'Kelly Green', hex: '#3D9970' },
  { name: 'Pink', hex: '#F012BE' },
  { name: 'Hot Pink', hex: '#FF1493' },
  { name: 'Baby Blue', hex: '#89CFF0' },
  { name: 'Brown', hex: '#8B4513' },
  { name: 'Tan', hex: '#D2B48C' },
  { name: 'Custom Color', hex: '#CCCCCC', isCustom: true }
];

const STRIPE_STYLES = [
  { id: 'solid', name: 'Solid (No Stripes)' },
  { id: 'single', name: 'Single Stripe' },
  { id: 'double', name: 'Double Stripe' },
  { id: 'triple', name: 'Triple Stripe' }
];

const SOCK_SIZES = [
  { id: 'youth-s', name: 'Youth Small (9-12)' },
  { id: 'youth-m', name: 'Youth Medium (13-4)' },
  { id: 'youth-l', name: 'Youth Large (4-6)' },
  { id: 'adult-s', name: 'Adult Small (6-8)' },
  { id: 'adult-m', name: 'Adult Medium (9-11)' },
  { id: 'adult-l', name: 'Adult Large (12-14)' },
  { id: 'adult-xl', name: 'Adult X-Large (15+)' }
];

const BELT_SIZES = [
  { id: 'youth', name: 'Youth (18-32" adjustable)' },
  { id: 'adult', name: 'Adult (30-46" adjustable)' }
];

const BUCKLE_STYLES = [
  { id: 'standard', name: 'Standard Leather Tab', price: 0 },
  { id: 'metal', name: 'Metal D-Ring', price: 2 },
  { id: 'slider', name: 'Slider Buckle', price: 3 }
];

const STRIPE_PLACEMENTS = [
  { id: 'high', name: 'High (near top)', yStart: 70 },
  { id: 'mid', name: 'Mid-sock', yStart: 135 },
  { id: 'low', name: 'Low (near ankle)', yStart: 190 }
];

const EMBROIDERY_FONTS = [
  { id: 'block', name: 'Block Letters' },
  { id: 'script', name: 'Script' },
  { id: 'athletic', name: 'Athletic' }
];

// Main App Component
export default function BaseballGearStore() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showDiscountPopup, setShowDiscountPopup] = useState(true);
  const [discountCode, setDiscountCode] = useState('');

  const addToCart = (item) => {
    setCart([...cart, { ...item, id: Date.now() }]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="text-2xl font-bold text-blue-600">Baseball Socks & Belts</div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button onClick={() => setCurrentPage('home')} className="text-gray-700 hover:text-blue-600">Home</button>
              <button onClick={() => setCurrentPage('socks')} className="text-gray-700 hover:text-blue-600">Custom Socks</button>
              <button onClick={() => setCurrentPage('belts')} className="text-gray-700 hover:text-blue-600">Custom Belts</button>
              <button onClick={() => setCurrentPage('how-it-works')} className="text-gray-700 hover:text-blue-600">How It Works</button>
              <button onClick={() => setCurrentPage('contact')} className="text-gray-700 hover:text-blue-600">Contact</button>
            </nav>

            {/* Cart Icon */}
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setCurrentPage('cart')}
                className="relative p-2 text-gray-700 hover:text-blue-600"
              >
                <ShoppingCart className="h-6 w-6" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </button>
              
              {/* Mobile menu button */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">Home</button>
              <button onClick={() => { setCurrentPage('socks'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">Custom Socks</button>
              <button onClick={() => { setCurrentPage('belts'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">Custom Belts</button>
              <button onClick={() => { setCurrentPage('how-it-works'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">How It Works</button>
              <button onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">Contact</button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>
        {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
        {currentPage === 'socks' && <SockCustomizer addToCart={addToCart} />}
        {currentPage === 'belts' && <BeltCustomizer addToCart={addToCart} />}
        {currentPage === 'how-it-works' && <HowItWorksPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'cart' && <CartPage cart={cart} removeFromCart={removeFromCart} getTotalPrice={getTotalPrice} setCurrentPage={setCurrentPage} />}
        {currentPage === 'checkout' && <CheckoutPage cart={cart} getTotalPrice={getTotalPrice} />}
        {currentPage === 'quote' && <QuoteRequestPage cart={cart} />}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-lg font-semibold mb-2">Baseball Socks & Belts</p>
            <p className="text-gray-400 text-sm">Custom gear for your little league team</p>
            <p className="text-gray-400 text-sm mt-4">&copy; 2026 Baseball Socks & Belts. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Discount Popup */}
      {showDiscountPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-8 max-w-md relative animate-fadeIn">
            <button 
              onClick={() => setShowDiscountPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
            
            <div className="text-center">
              <div className="text-5xl mb-4">🎉</div>
              <h2 className="text-2xl font-bold mb-2">Welcome!</h2>
              <p className="text-gray-600 mb-4">Get 10% off your first order</p>
              
              <div className="bg-blue-50 border-2 border-blue-600 border-dashed rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-600 mb-2">Use code:</p>
                <p className="text-2xl font-bold text-blue-600">FIRSTORDER10</p>
              </div>
              
              <p className="text-sm text-gray-500 mb-6">Valid on orders of $50 or more</p>
              
              <button 
                onClick={() => {
                  setShowDiscountPopup(false);
                  setCurrentPage('socks');
                }}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Start Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Home Page Component
function HomePage({ setCurrentPage }) {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Custom Baseball Socks & Belts for Your Team</h1>
            <p className="text-xl mb-8 text-blue-100">High-quality, USA-made gear with fast turnaround and low minimums</p>
            <div className="flex justify-center space-x-4">
              <button 
                onClick={() => setCurrentPage('socks')}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Design Socks
              </button>
              <button 
                onClick={() => setCurrentPage('belts')}
                className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition border-2 border-white"
              >
                Design Belts
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🎨</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">20+ Color Options</h3>
            <p className="text-gray-600">Customize with 20 base colors and 20 stripe colors to match your team perfectly</p>
          </div>
          
          <div className="text-center p-6">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">⚡</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Low 6-Pair Minimum</h3>
            <p className="text-gray-600">Perfect for small teams - order as few as 6 pairs of custom socks</p>
          </div>
          
          <div className="text-center p-6">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🇺🇸</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">USA-Made Quality</h3>
            <p className="text-gray-600">Partnered with trusted American manufacturers for premium athletic gear</p>
          </div>
        </div>
      </div>

      {/* Lifestyle Gallery */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Perfect Team Combinations</h2>
          <p className="text-center text-gray-600 mb-12">Professional looks that make a statement on the field</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Combo 1: Navy & White Classic */}
            <div className="bg-gradient-to-b from-gray-50 to-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition">
              <div className="relative h-96 bg-gradient-to-b from-gray-200 to-gray-100">
                <RealisticCombo1 />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg mb-2">Traditional Navy</h3>
                <p className="text-sm text-gray-600 mb-3">Navy base • White double stripes • High placement • Standard buckle</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-blue-900 text-white text-xs rounded-full">Navy</span>
                  <span className="px-3 py-1 bg-white border border-gray-300 text-gray-700 text-xs rounded-full">White</span>
                </div>
              </div>
            </div>

            {/* Combo 2: Red & Black Bold */}
            <div className="bg-gradient-to-b from-gray-50 to-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition">
              <div className="relative h-96 bg-gradient-to-b from-gray-200 to-gray-100">
                <RealisticCombo2 />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg mb-2">Power Red</h3>
                <p className="text-sm text-gray-600 mb-3">Black base • Red triple stripes • Mid placement • Slider buckle</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-black text-white text-xs rounded-full">Black</span>
                  <span className="px-3 py-1 bg-red-600 text-white text-xs rounded-full">Red</span>
                </div>
              </div>
            </div>

            {/* Combo 3: Royal & Gold */}
            <div className="bg-gradient-to-b from-gray-50 to-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition">
              <div className="relative h-96 bg-gradient-to-b from-gray-200 to-gray-100">
                <RealisticCombo3 />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg mb-2">Elite Royal</h3>
                <p className="text-sm text-gray-600 mb-3">Royal base • Gold double stripes • Low placement • D-ring buckle</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-blue-600 text-white text-xs rounded-full">Royal</span>
                  <span className="px-3 py-1 bg-yellow-500 text-gray-900 text-xs rounded-full">Gold</span>
                </div>
              </div>
            </div>

            {/* Combo 4: Hot Pink & Baby Blue */}
            <div className="bg-gradient-to-b from-gray-50 to-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition">
              <div className="relative h-96 bg-gradient-to-b from-gray-200 to-gray-100">
                <RealisticCombo4 />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg mb-2">Vibrant Pop</h3>
                <p className="text-sm text-gray-600 mb-3">Baby blue base • Hot pink triple stripes • Mid placement • Pink belt</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-sky-300 text-gray-900 text-xs rounded-full">Baby Blue</span>
                  <span className="px-3 py-1 bg-pink-500 text-white text-xs rounded-full">Hot Pink</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Gear Up Your Team?</h2>
          <p className="text-xl text-gray-600 mb-8">Start customizing your socks and belts in minutes</p>
          <button 
            onClick={() => setCurrentPage('socks')}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition text-lg"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

// Sock Customizer Component
function SockCustomizer({ addToCart }) {
  const [baseColor, setBaseColor] = useState(COLORS[0]);
  const [customBaseColor, setCustomBaseColor] = useState('');
  const [stripeStyle, setStripeStyle] = useState(STRIPE_STYLES[1]);
  const [stripePlacement, setStripePlacement] = useState(STRIPE_PLACEMENTS[0]);
  const [stripe1Color, setStripe1Color] = useState(COLORS[3]);
  const [customStripe1Color, setCustomStripe1Color] = useState('');
  const [stripe2Color, setStripe2Color] = useState(COLORS[3]);
  const [customStripe2Color, setCustomStripe2Color] = useState('');
  const [stripe3Color, setStripe3Color] = useState(COLORS[3]);
  const [customStripe3Color, setCustomStripe3Color] = useState('');
  const [size, setSize] = useState(SOCK_SIZES[0]);
  const [quantity, setQuantity] = useState(6);

  const calculatePrice = () => {
    const basePrice = 12; // $12 per pair base price
    return (basePrice * quantity).toFixed(2);
  };

  const handleAddToCart = () => {
    const stripeColors = stripeStyle.id === 'solid' ? [] : 
                        stripeStyle.id === 'single' ? [stripe1Color.name] :
                        stripeStyle.id === 'double' ? [stripe1Color.name, stripe2Color.name] :
                        [stripe1Color.name, stripe2Color.name, stripe3Color.name];
    
    addToCart({
      type: 'socks',
      baseColor: baseColor.name,
      stripeColors: stripeColors,
      stripeStyle: stripeStyle.name,
      size: size.name,
      quantity: quantity,
      price: parseFloat(calculatePrice())
    });
    alert('Added to cart!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Custom Sock Designer</h1>
      
      <div className="grid md:grid-cols-2 gap-12">
        {/* Preview Section */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-6">Preview</h2>
          <div className="flex justify-center items-center h-96 bg-gray-50 rounded-lg">
            <SockPreview 
              baseColor={baseColor.hex} 
              stripe1Color={stripe1Color.hex}
              stripe2Color={stripe2Color.hex}
              stripe3Color={stripe3Color.hex}
              stripeStyle={stripeStyle.id}
              stripePlacement={stripePlacement.yStart}
            />
          </div>
        </div>

        {/* Customization Options */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-6">Customize Your Socks</h2>
          
          {/* Base Color */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Base Color: {baseColor.name}</label>
            <div className="grid grid-cols-5 gap-2">
              {COLORS.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setBaseColor(color)}
                  className={`w-12 h-12 rounded-lg border-2 ${baseColor.name === color.name ? 'border-blue-600 ring-2 ring-blue-300' : 'border-gray-300'} ${color.isCustom ? 'relative' : ''}`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                >
                  {color.isCustom && <span className="text-xs font-bold text-gray-700">?</span>}
                </button>
              ))}
            </div>
            {baseColor.isCustom && (
              <input
                type="text"
                value={customBaseColor}
                onChange={(e) => setCustomBaseColor(e.target.value)}
                placeholder="Enter color name or hex code (e.g., 'Burnt Orange' or '#FF6347')"
                className="w-full mt-3 p-3 border border-gray-300 rounded-lg text-sm"
              />
            )}
          </div>

          {/* Stripe Colors - Show based on stripe style */}
          {stripeStyle.id !== 'solid' && (
            <>
              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">
                  {stripeStyle.id === 'single' ? 'Stripe Color' : 'Top Stripe Color'}: {stripe1Color.name}
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {COLORS.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setStripe1Color(color)}
                      className={`w-12 h-12 rounded-lg border-2 ${stripe1Color.name === color.name ? 'border-blue-600 ring-2 ring-blue-300' : 'border-gray-300'}`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {(stripeStyle.id === 'double' || stripeStyle.id === 'triple') && (
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-3">
                    {stripeStyle.id === 'double' ? 'Bottom Stripe Color' : 'Middle Stripe Color'}: {stripe2Color.name}
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {COLORS.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setStripe2Color(color)}
                        className={`w-12 h-12 rounded-lg border-2 ${stripe2Color.name === color.name ? 'border-blue-600 ring-2 ring-blue-300' : 'border-gray-300'}`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>
              )}

              {stripeStyle.id === 'triple' && (
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-3">Bottom Stripe Color: {stripe3Color.name}</label>
                  <div className="grid grid-cols-5 gap-2">
                    {COLORS.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setStripe3Color(color)}
                        className={`w-12 h-12 rounded-lg border-2 ${stripe3Color.name === color.name ? 'border-blue-600 ring-2 ring-blue-300' : 'border-gray-300'}`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* Stripe Style */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Stripe Style</label>
            <select 
              value={stripeStyle.id}
              onChange={(e) => setStripeStyle(STRIPE_STYLES.find(s => s.id === e.target.value))}
              className="w-full p-3 border border-gray-300 rounded-lg"
            >
              {STRIPE_STYLES.map((style) => (
                <option key={style.id} value={style.id}>{style.name}</option>
              ))}
            </select>
          </div>

          {/* Stripe Placement - Only show if not solid */}
          {stripeStyle.id !== 'solid' && (
            <div className="mb-6">
              <label className="block text-sm font-medium mb-3">Stripe Placement</label>
              <select 
                value={stripePlacement.id}
                onChange={(e) => setStripePlacement(STRIPE_PLACEMENTS.find(s => s.id === e.target.value))}
                className="w-full p-3 border border-gray-300 rounded-lg"
              >
                {STRIPE_PLACEMENTS.map((placement) => (
                  <option key={placement.id} value={placement.id}>{placement.name}</option>
                ))}
              </select>
            </div>
          )}

          {/* Size */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Size</label>
            <select 
              value={size.id}
              onChange={(e) => setSize(SOCK_SIZES.find(s => s.id === e.target.value))}
              className="w-full p-3 border border-gray-300 rounded-lg"
            >
              {SOCK_SIZES.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Quantity (6 pair minimum)</label>
            <input 
              type="number"
              min="6"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(6, parseInt(e.target.value) || 6))}
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>

          {/* Price */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold">Total Price:</span>
              <span className="text-2xl font-bold text-blue-600">${calculatePrice()}</span>
            </div>
            <p className="text-sm text-gray-600 mt-1">${(parseFloat(calculatePrice()) / quantity).toFixed(2)} per pair</p>
          </div>

          {/* Add to Cart Button */}
          <button 
            onClick={handleAddToCart}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

// Sock Preview SVG Component
function SockPreview({ baseColor, stripe1Color, stripe2Color, stripe3Color, stripeStyle, stripePlacement }) {
  const yStart = stripePlacement || 70; // Default to high placement
  const stripeSpacing = 20; // Increased spacing between stripes
  
  return (
    <svg width="200" height="300" viewBox="0 0 200 300" className="drop-shadow-lg">
      {/* Sock body */}
      <path
        d="M 80 50 L 120 50 L 125 100 L 130 150 L 130 200 L 125 250 L 100 280 L 75 250 L 70 200 L 70 150 L 75 100 Z"
        fill={baseColor}
        stroke="#333"
        strokeWidth="2"
      />
      
      {/* Stripes based on style and placement - now with wrap-around effect */}
      {stripeStyle !== 'solid' && (
        <>
          {/* First/Top stripe with 3D wrap */}
          <ellipse 
            cx="100" 
            cy={yStart + 4} 
            rx="27" 
            ry="5" 
            fill={stripe1Color}
            opacity="0.9"
          />
          <rect x="73" y={yStart} width="54" height="8" fill={stripe1Color} />
          <ellipse 
            cx="100" 
            cy={yStart} 
            rx="27" 
            ry="5" 
            fill={stripe1Color}
          />
          
          {/* Second stripe with 3D wrap - shows for double and triple */}
          {(stripeStyle === 'double' || stripeStyle === 'triple') && (
            <>
              <ellipse 
                cx="100" 
                cy={yStart + stripeSpacing + 4} 
                rx="27" 
                ry="5" 
                fill={stripe2Color}
                opacity="0.9"
              />
              <rect x="73" y={yStart + stripeSpacing} width="54" height="8" fill={stripe2Color} />
              <ellipse 
                cx="100" 
                cy={yStart + stripeSpacing} 
                rx="27" 
                ry="5" 
                fill={stripe2Color}
              />
            </>
          )}
          
          {/* Third stripe with 3D wrap - shows only for triple */}
          {stripeStyle === 'triple' && (
            <>
              <ellipse 
                cx="100" 
                cy={yStart + (stripeSpacing * 2) + 4} 
                rx="27" 
                ry="5" 
                fill={stripe3Color}
                opacity="0.9"
              />
              <rect x="73" y={yStart + (stripeSpacing * 2)} width="54" height="8" fill={stripe3Color} />
              <ellipse 
                cx="100" 
                cy={yStart + (stripeSpacing * 2)} 
                rx="27" 
                ry="5" 
                fill={stripe3Color}
              />
            </>
          )}
        </>
      )}
      
      {/* Toe section */}
      <ellipse cx="100" cy="275" rx="25" ry="15" fill={baseColor} stroke="#333" strokeWidth="2" />
    </svg>
  );
}

// Belt Customizer Component
function BeltCustomizer({ addToCart }) {
  const [color, setColor] = useState(COLORS[0]);
  const [size, setSize] = useState(BELT_SIZES[0]);
  const [buckleStyle, setBuckleStyle] = useState(BUCKLE_STYLES[0]);
  const [embroideryType, setEmbroideryType] = useState('none');
  const [embroideryText, setEmbroideryText] = useState('');
  const [embroideryFont, setEmbroideryFont] = useState(EMBROIDERY_FONTS[0]);
  const [quantity, setQuantity] = useState(1);

  const calculatePrice = () => {
    const basePrice = 8; // $8 per belt
    const buckleUpcharge = buckleStyle.price;
    const embroideryUpcharge = embroideryType !== 'none' ? 3 : 0;
    return ((basePrice + buckleUpcharge + embroideryUpcharge) * quantity).toFixed(2);
  };

  const handleAddToCart = () => {
    addToCart({
      type: 'belt',
      color: color.name,
      size: size.name,
      buckleStyle: buckleStyle.name,
      embroideryType: embroideryType,
      embroideryText: embroideryText,
      embroideryFont: embroideryType !== 'none' ? embroideryFont.name : null,
      quantity: quantity,
      price: parseFloat(calculatePrice())
    });
    alert('Added to cart!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Custom Belt Designer</h1>
      
      <div className="grid md:grid-cols-2 gap-12">
        {/* Preview Section */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-6">Preview</h2>
          <div className="flex justify-center items-center h-96 bg-gray-50 rounded-lg">
            <BeltPreview 
              color={color.hex} 
              buckleStyle={buckleStyle.id}
              embroideryText={embroideryText}
              embroideryFont={embroideryFont.id}
            />
          </div>
        </div>

        {/* Customization Options */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-6">Customize Your Belt</h2>
          
          {/* Color */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Color: {color.name}</label>
            <div className="grid grid-cols-5 gap-2">
              {COLORS.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c)}
                  className={`w-12 h-12 rounded-lg border-2 ${color.name === c.name ? 'border-blue-600 ring-2 ring-blue-300' : 'border-gray-300'}`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Size</label>
            <select 
              value={size.id}
              onChange={(e) => setSize(BELT_SIZES.find(s => s.id === e.target.value))}
              className="w-full p-3 border border-gray-300 rounded-lg"
            >
              {BELT_SIZES.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          {/* Buckle Style */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Buckle Style</label>
            <div className="space-y-2">
              {BUCKLE_STYLES.map((style) => (
                <label key={style.id} className="flex items-center p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="buckleStyle"
                    value={style.id}
                    checked={buckleStyle.id === style.id}
                    onChange={() => setBuckleStyle(style)}
                    className="mr-3"
                  />
                  <span className="flex-1">{style.name}</span>
                  {style.price > 0 && (
                    <span className="text-sm text-gray-600">+${style.price}</span>
                  )}
                </label>
              ))}
            </div>
          </div>

          {/* Embroidery Options */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Embroidery (Optional +$3)</label>
            <select 
              value={embroideryType}
              onChange={(e) => setEmbroideryType(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg mb-3"
            >
              <option value="none">No Embroidery</option>
              <option value="team">Team Name</option>
              <option value="player">Player Name</option>
            </select>
            
            {embroideryType !== 'none' && (
              <>
                <input
                  type="text"
                  value={embroideryText}
                  onChange={(e) => setEmbroideryText(e.target.value.slice(0, 20))}
                  placeholder={embroideryType === 'team' ? 'Enter team name' : 'Enter player name'}
                  maxLength="20"
                  className="w-full p-3 border border-gray-300 rounded-lg mb-3"
                />
                
                <label className="block text-sm font-medium mb-2">Font Style</label>
                <select 
                  value={embroideryFont.id}
                  onChange={(e) => setEmbroideryFont(EMBROIDERY_FONTS.find(f => f.id === e.target.value))}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                >
                  {EMBROIDERY_FONTS.map((font) => (
                    <option key={font.id} value={font.id}>{font.name}</option>
                  ))}
                </select>
              </>
            )}
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Quantity</label>
            <input 
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>

          {/* Price */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <div className="space-y-1 text-sm mb-2">
              <div className="flex justify-between">
                <span>Base price:</span>
                <span>${(8 * quantity).toFixed(2)}</span>
              </div>
              {buckleStyle.price > 0 && (
                <div className="flex justify-between text-gray-600">
                  <span>Buckle upgrade:</span>
                  <span>+${(buckleStyle.price * quantity).toFixed(2)}</span>
                </div>
              )}
              {embroideryType !== 'none' && (
                <div className="flex justify-between text-gray-600">
                  <span>Embroidery:</span>
                  <span>+${(3 * quantity).toFixed(2)}</span>
                </div>
              )}
            </div>
            <div className="flex justify-between items-center border-t pt-2">
              <span className="text-lg font-semibold">Total Price:</span>
              <span className="text-2xl font-bold text-blue-600">${calculatePrice()}</span>
            </div>
            <p className="text-sm text-gray-600 mt-1">${(parseFloat(calculatePrice()) / quantity).toFixed(2)} per belt</p>
          </div>

          {/* Add to Cart Button */}
          <button 
            onClick={handleAddToCart}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

// Belt Preview SVG Component
function BeltPreview({ color, buckleStyle, embroideryText, embroideryFont }) {
  // Font styles for embroidery
  const getFontFamily = () => {
    switch(embroideryFont) {
      case 'script': return 'cursive';
      case 'athletic': return 'Arial Black, sans-serif';
      default: return 'Arial, sans-serif'; // block
    }
  };

  // Show reverse side if embroidery text exists
  const showReverse = embroideryText && embroideryText.trim().length > 0;

  return (
    <div className="space-y-4">
      {/* Front view (always shown) */}
      <div>
        <p className="text-sm text-gray-600 text-center mb-2">Front View</p>
        <svg width="300" height="200" viewBox="0 0 300 200" className="drop-shadow-lg">
          {/* Belt strap */}
          <rect x="20" y="85" width="260" height="30" fill={color} stroke="#333" strokeWidth="2" rx="5" />
          
          {/* Belt holes */}
          <circle cx="60" cy="100" r="3" fill="#333" />
          <circle cx="90" cy="100" r="3" fill="#333" />
          <circle cx="120" cy="100" r="3" fill="#333" />
          <circle cx="150" cy="100" r="3" fill="#333" />
          <circle cx="180" cy="100" r="3" fill="#333" />
          
          {/* Buckle based on style */}
          {buckleStyle === 'standard' && (
            <>
              {/* Standard leather tab */}
              <rect x="210" y="80" width="50" height="40" fill="#8B4513" stroke="#333" strokeWidth="2" rx="3" />
              <rect x="215" y="88" width="15" height="24" fill="#666" stroke="#333" strokeWidth="1" rx="2" />
            </>
          )}
          
          {buckleStyle === 'metal' && (
            <>
              {/* Metal D-Ring buckle */}
              <rect x="210" y="83" width="8" height="34" fill="#C0C0C0" stroke="#333" strokeWidth="2" rx="1" />
              <ellipse cx="230" cy="100" rx="15" ry="17" fill="none" stroke="#C0C0C0" strokeWidth="6" />
              <ellipse cx="230" cy="100" rx="15" ry="17" fill="none" stroke="#666" strokeWidth="1" />
            </>
          )}
          
          {buckleStyle === 'slider' && (
            <>
              {/* Slider buckle */}
              <rect x="210" y="85" width="45" height="30" fill="#C0C0C0" stroke="#333" strokeWidth="2" rx="2" />
              <rect x="215" y="90" width="10" height="20" fill="#666" stroke="#333" strokeWidth="1" />
              <rect x="230" y="90" width="10" height="20" fill="#666" stroke="#333" strokeWidth="1" />
              <rect x="245" y="90" width="5" height="20" fill="#888" stroke="#333" strokeWidth="1" />
            </>
          )}
        </svg>
      </div>

      {/* Reverse view (only if embroidery) */}
      {showReverse && (
        <div>
          <p className="text-sm text-gray-600 text-center mb-2">Reverse Side (with embroidery)</p>
          <svg width="300" height="200" viewBox="0 0 300 200" className="drop-shadow-lg">
            {/* Belt strap - reverse side (no holes visible) */}
            <rect x="20" y="85" width="260" height="30" fill={color} stroke="#333" strokeWidth="2" rx="5" />
            
            {/* Embroidery text */}
            <text 
              x="150" 
              y="105" 
              textAnchor="middle" 
              fill="#1a1a1a" 
              fontSize="16" 
              fontFamily={getFontFamily()}
              fontWeight={embroideryFont === 'athletic' ? 'bold' : 'normal'}
              fontStyle={embroideryFont === 'script' ? 'italic' : 'normal'}
              letterSpacing="1"
            >
              {embroideryText.toUpperCase().slice(0, 15)}
            </text>
            
            {/* Buckle end (simplified on reverse) */}
            <rect x="210" y="80" width="50" height="40" fill="#8B4513" stroke="#333" strokeWidth="2" rx="3" />
          </svg>
        </div>
      )}
    </div>
  );
}

// How It Works Page
function HowItWorksPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">How It Works</h1>
      
      <div className="space-y-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-start">
            <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">1</div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Design Your Gear</h3>
              <p className="text-gray-600">Use our easy customizer to pick your colors, styles, and sizes. See a live preview as you design.</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-start">
            <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">2</div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Choose Your Option</h3>
              <p className="text-gray-600">Either checkout immediately with our secure payment system, or request a custom quote for larger orders.</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-start">
            <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">3</div>
            <div>
              <h3 className="text-xl font-semibold mb-2">We Manufacture</h3>
              <p className="text-gray-600">Your order is sent to our trusted USA manufacturing partners who create your custom gear with premium materials.</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-start">
            <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">4</div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Receive your custom socks and belts in 2-3 weeks. Rush options available for tight deadlines.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 bg-blue-50 p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold mb-1">What's the minimum order?</h3>
            <p className="text-gray-600">Just 6 pairs for custom socks. Belts have no minimum and can be ordered individually.</p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-1">How long does production take?</h3>
            <p className="text-gray-600">Standard turnaround is 2-3 weeks from order confirmation. Rush production available.</p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-1">Are the products made in the USA?</h3>
            <p className="text-gray-600">Yes! We partner with trusted manufacturers in North Carolina and the Carolinas region.</p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-1">Can I see a sample first?</h3>
            <p className="text-gray-600">Contact us for sample options. We can arrange samples for larger team orders.</p>
          </div>

          <div>
            <h3 className="font-semibold mb-1">What if I need help with my order?</h3>
            <p className="text-gray-600">We're here to help! Contact us anytime and we'll assist with sizing, colors, or any questions.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Contact Page
function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-6">Get In Touch</h2>
          
          <div className="space-y-4">
            <div className="flex items-start">
              <Mail className="w-6 h-6 text-blue-600 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-gray-600">info@baseballsocksandbelts.com</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <Phone className="w-6 h-6 text-blue-600 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-gray-600">1-800-TEAM-GEAR</p>
                <p className="text-sm text-gray-500">Mon-Fri 9AM-5PM EST</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <MapPin className="w-6 h-6 text-blue-600 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold">Location</h3>
                <p className="text-gray-600">Serving teams nationwide</p>
                <p className="text-sm text-gray-500">Manufacturing partners in NC</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-6">Send a Message</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input type="text" className="w-full p-3 border border-gray-300 rounded-lg" placeholder="Your name" />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input type="email" className="w-full p-3 border border-gray-300 rounded-lg" placeholder="your@email.com" />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea className="w-full p-3 border border-gray-300 rounded-lg h-32" placeholder="How can we help?"></textarea>
            </div>
            
            <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// Cart Page
function CartPage({ cart, removeFromCart, getTotalPrice, setCurrentPage }) {
  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Start designing your custom gear!</p>
        <button 
          onClick={() => setCurrentPage('socks')}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Design Socks
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="bg-white rounded-lg shadow">
        {cart.map((item) => (
          <div key={item.id} className="p-6 border-b last:border-b-0">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">
                  Custom {item.type === 'socks' ? 'Socks' : 'Belt'}
                </h3>
                <div className="text-sm text-gray-600 space-y-1">
                  {item.type === 'socks' ? (
                    <>
                      <p>Base Color: {item.baseColor}</p>
                      {item.stripeColors && item.stripeColors.length > 0 && (
                        <p>Stripe Colors: {item.stripeColors.join(', ')}</p>
                      )}
                      <p>Style: {item.stripeStyle}</p>
                      <p>Size: {item.size}</p>
                      <p>Quantity: {item.quantity} pairs</p>
                    </>
                  ) : (
                    <>
                      <p>Color: {item.color}</p>
                      <p>Size: {item.size}</p>
                      <p>Buckle: {item.buckleStyle}</p>
                      {item.embroideryType !== 'none' && (
                        <>
                          <p>Embroidery: {item.embroideryText} ({item.embroideryType === 'team' ? 'Team Name' : 'Player Name'})</p>
                          {item.embroideryFont && <p>Font: {item.embroideryFont}</p>}
                        </>
                      )}
                      <p>Quantity: {item.quantity}</p>
                    </>
                  )}
                </div>
              </div>
              <div className="text-right ml-4">
                <p className="text-xl font-bold text-blue-600 mb-2">${item.price.toFixed(2)}</p>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
        
        <div className="p-6 bg-gray-50">
          <div className="flex justify-between items-center text-xl font-bold mb-6">
            <span>Total:</span>
            <span className="text-blue-600">${getTotalPrice().toFixed(2)}</span>
          </div>
          
          <div className="space-y-3">
            <button 
              onClick={() => setCurrentPage('checkout')}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Proceed to Checkout
            </button>
            <button 
              onClick={() => setCurrentPage('quote')}
              className="w-full bg-white text-blue-600 border-2 border-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Request a Quote Instead
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Checkout Page (Stripe Integration Placeholder)
function CheckoutPage({ cart, getTotalPrice }) {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    address: '',
    city: '',
    state: '',
    zip: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Stripe integration would go here! For now, this is a demo. Your order total is $' + getTotalPrice().toFixed(2));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-6">Shipping Information</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg" 
                placeholder="your@email.com" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg" 
                placeholder="John Smith" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Street Address</label>
              <input 
                type="text" 
                required
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg" 
                placeholder="123 Main St" 
              />
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-2">City</label>
                <input 
                  type="text" 
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg" 
                  placeholder="City" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">State</label>
                <input 
                  type="text" 
                  required
                  value={formData.state}
                  onChange={(e) => setFormData({...formData, state: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg" 
                  placeholder="CA" 
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">ZIP Code</label>
              <input 
                type="text" 
                required
                value={formData.zip}
                onChange={(e) => setFormData({...formData, zip: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg" 
                placeholder="12345" 
              />
            </div>

            <div className="pt-4">
              <h3 className="text-lg font-semibold mb-4">Payment Information</h3>
              <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-4">
                <p className="text-sm text-yellow-800">
                  <strong>Demo Mode:</strong> Stripe integration will be added here for real payments. This is a working prototype.
                </p>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Place Order - ${getTotalPrice().toFixed(2)}
              </button>
            </div>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.type === 'socks' ? 'Socks' : 'Belt'} x{item.quantity}</span>
                <span>${item.price.toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-3">
            <div className="flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span className="text-blue-600">${getTotalPrice().toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Quote Request Page
function QuoteRequestPage({ cart }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    teamName: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Quote request submitted! We will email you within 24 hours with pricing and details.');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Request a Quote</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-white p-8 rounded-lg shadow">
          <p className="text-gray-600 mb-6">
            Fill out the form below and we'll get back to you within 24 hours with a custom quote for your order.
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Name *</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Email *</label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <input 
                type="tel" 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Team/Organization Name</label>
              <input 
                type="text" 
                value={formData.teamName}
                onChange={(e) => setFormData({...formData, teamName: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Additional Details</label>
              <textarea 
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg h-32" 
                placeholder="Any special requests, deadlines, or questions?"
              ></textarea>
            </div>
            
            <button 
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Submit Quote Request
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow h-fit">
          <h2 className="text-xl font-semibold mb-4">Your Cart Items</h2>
          {cart.length === 0 ? (
            <p className="text-gray-600 text-sm">No items in cart</p>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="text-sm border-b pb-3 last:border-b-0">
                  <p className="font-semibold">{item.type === 'socks' ? 'Custom Socks' : 'Custom Belt'}</p>
                  <p className="text-gray-600">Quantity: {item.quantity}</p>
                </div>
              ))}
            </div>
          )}
          
          <div className="mt-6 pt-4 border-t">
            <p className="text-sm text-gray-600">
              We'll review your cart items and provide competitive pricing based on your specifications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Photo Collage Background for Hero
function PhotoCollageBackground() {
  return (
    <svg viewBox="0 0 1200 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        {/* Filters for photo-realistic effects */}
        <filter id="photoBlur">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" />
        </filter>
        <filter id="vignette">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.7 0"/>
        </filter>
      </defs>
      
      {/* Photo 1: Close-up of navy socks with white stripes on white pants */}
      <g opacity="0.8">
        <rect x="0" y="50" width="400" height="300" fill="#F5F5F5"/>
        {/* White pants with realistic folds */}
        <path d="M 50 50 L 350 50 L 360 200 L 340 280 L 320 330 L 200 340 L 80 330 L 60 280 L 40 200 Z" 
              fill="#FAFAFA" stroke="#E0E0E0" strokeWidth="2"/>
        <ellipse cx="150" cy="150" rx="60" ry="30" fill="#F8F8F8" opacity="0.5"/>
        <ellipse cx="250" cy="180" rx="50" ry="25" fill="#F0F0F0" opacity="0.5"/>
        
        {/* Navy sock with white stripes */}
        <path d="M 120 240 L 130 260 L 135 290 L 138 320 L 135 335 L 120 342 L 105 335 L 100 320 L 103 290 L 108 260 Z"
              fill="#001f3f" stroke="#000" strokeWidth="1.5" filter="url(#photoBlur)"/>
        <ellipse cx="118" cy="270" rx="17" ry="4" fill="#FFFFFF"/>
        <rect x="101" y="267" width="34" height="7" fill="#FFFFFF"/>
        <ellipse cx="118" cy="267" rx="17" ry="4" fill="#FFFFFF"/>
        <ellipse cx="118" cy="285" rx="17" ry="4" fill="#FFFFFF"/>
        <rect x="101" y="282" width="34" height="7" fill="#FFFFFF"/>
        <ellipse cx="118" cy="282" rx="17" ry="4" fill="#FFFFFF"/>
        
        {/* Black cleat */}
        <ellipse cx="115" cy="345" rx="22" ry="10" fill="#1a1a1a"/>
        <ellipse cx="115" cy="343" rx="18" ry="7" fill="#2a2a2a"/>
      </g>
      
      {/* Photo 2: Mid-action shot with red/black combo */}
      <g opacity="0.7" transform="translate(400, 0)">
        <rect x="0" y="100" width="400" height="250" fill="#E8E8E8"/>
        {/* Gray pants */}
        <path d="M 80 100 L 320 100 L 330 180 L 310 240 L 290 280 L 200 290 L 110 280 L 90 240 L 70 180 Z"
              fill="#D5D5D5" stroke="#B0B0B0" strokeWidth="2"/>
        
        {/* Black sock with red stripes - mid placement */}
        <path d="M 150 210 L 158 230 L 162 260 L 165 285 L 162 300 L 148 307 L 135 300 L 130 285 L 133 260 L 138 230 Z"
              fill="#111111" stroke="#000" strokeWidth="1.5" filter="url(#photoBlur)"/>
        <ellipse cx="148" cy="255" rx="16" ry="4" fill="#FF4136"/>
        <rect x="132" y="252" width="32" height="7" fill="#FF4136"/>
        <ellipse cx="148" cy="252" rx="16" ry="4" fill="#FF4136"/>
        <ellipse cx="148" cy="268" rx="16" ry="4" fill="#FF4136"/>
        <rect x="132" y="265" width="32" height="7" fill="#FF4136"/>
        <ellipse cx="148" cy="265" rx="16" ry="4" fill="#FF4136"/>
        <ellipse cx="148" cy="281" rx="16" ry="4" fill="#FF4136"/>
        <rect x="132" y="278" width="32" height="7" fill="#FF4136"/>
        <ellipse cx="148" cy="278" rx="16" ry="4" fill="#FF4136"/>
        
        {/* Red belt visible */}
        <rect x="85" y="108" width="230" height="15" fill="#FF4136" rx="2"/>
        <circle cx="110" cy="115" r="2" fill="#333"/>
        <circle cx="135" cy="115" r="2" fill="#333"/>
        
        {/* Cleat */}
        <ellipse cx="145" cy="310" rx="20" ry="9" fill="#1a1a1a"/>
      </g>
      
      {/* Photo 3: Close-up of royal/gold combo on pinstripe pants */}
      <g opacity="0.75" transform="translate(800, 20)">
        <rect x="0" y="80" width="400" height="300" fill="#FEFEFE"/>
        {/* White pants with subtle pinstripes */}
        <path d="M 60 80 L 340 80 L 350 200 L 330 270 L 310 320 L 200 330 L 90 320 L 70 270 L 50 200 Z"
              fill="#FFFFFF" stroke="#E8E8E8" strokeWidth="2"/>
        <line x1="120" y1="80" x2="110" y2="330" stroke="#E0E0E0" strokeWidth="1" opacity="0.3"/>
        <line x1="160" y1="80" x2="150" y2="330" stroke="#E0E0E0" strokeWidth="1" opacity="0.3"/>
        <line x1="200" y1="80" x2="190" y2="330" stroke="#E0E0E0" strokeWidth="1" opacity="0.3"/>
        <line x1="240" y1="80" x2="230" y2="330" stroke="#E0E0E0" strokeWidth="1" opacity="0.3"/>
        <line x1="280" y1="80" x2="270" y2="330" stroke="#E0E0E0" strokeWidth="1" opacity="0.3"/>
        
        {/* Royal blue sock with gold stripes - low placement */}
        <path d="M 180 220 L 188 240 L 192 270 L 195 295 L 192 310 L 178 317 L 165 310 L 160 295 L 163 270 L 168 240 Z"
              fill="#0074D9" stroke="#004080" strokeWidth="1.5" filter="url(#photoBlur)"/>
        <ellipse cx="178" cy="293" rx="15" ry="4" fill="#FFD700"/>
        <rect x="163" y="290" width="30" height="7" fill="#FFD700"/>
        <ellipse cx="178" cy="290" rx="15" ry="4" fill="#FFD700"/>
        <ellipse cx="178" cy="305" rx="14" ry="4" fill="#FFD700"/>
        <rect x="164" y="302" width="28" height="7" fill="#FFD700"/>
        <ellipse cx="178" cy="302" rx="14" ry="4" fill="#FFD700"/>
        
        {/* Gold belt */}
        <rect x="65" y="88" width="270" height="16" fill="#FFD700" rx="3"/>
        <circle cx="95" cy="96" r="2" fill="#666"/>
        <circle cx="120" cy="96" r="2" fill="#666"/>
        
        {/* Cleat */}
        <ellipse cx="175" cy="320" rx="21" ry="9" fill="#1a1a1a"/>
      </g>
      
      {/* Subtle overlay for depth */}
      <rect x="0" y="0" width="1200" height="400" fill="url(#vignette)" opacity="0.1"/>
    </svg>
  );
}

// Realistic Combo 1: Navy & White Traditional
function RealisticCombo1() {
  return (
    <svg viewBox="0 0 300 400" className="w-full h-full">
      {/* Professional photo-style background */}
      <defs>
        <linearGradient id="pantsGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F5F5F5" />
        </linearGradient>
        <filter id="shadow">
          <feDropShadow dx="2" dy="3" stdDeviation="3" floodOpacity="0.3"/>
        </filter>
      </defs>
      
      {/* White baseball pants - realistic with seams and texture */}
      <path d="M 70 0 L 230 0 L 240 100 L 235 180 L 220 260 L 205 300 L 190 330 L 150 340 L 110 330 L 95 300 L 80 260 L 65 180 L 60 100 Z"
            fill="url(#pantsGrad1)" stroke="#D0D0D0" strokeWidth="1.5"/>
      
      {/* Pants seam lines */}
      <path d="M 150 0 L 150 340" stroke="#E8E8E8" strokeWidth="1" opacity="0.6"/>
      <path d="M 110 120 Q 110 180, 115 240" stroke="#E0E0E0" strokeWidth="0.8" fill="none" opacity="0.5"/>
      <path d="M 190 120 Q 190 180, 185 240" stroke="#E0E0E0" strokeWidth="0.8" fill="none" opacity="0.5"/>
      
      {/* Belt - Navy */}
      <rect x="65" y="5" width="175" height="22" fill="#001f3f" rx="4" filter="url(#shadow)"/>
      <circle cx="90" cy="16" r="2.5" fill="#555"/>
      <circle cx="115" cy="16" r="2.5" fill="#555"/>
      <circle cx="140" cy="16" r="2.5" fill="#555"/>
      <circle cx="165" cy="16" r="2.5" fill="#555"/>
      <rect x="215" y="3" width="20" height="26" fill="#654321" stroke="#333" strokeWidth="1" rx="2"/>
      <rect x="220" y="10" width="8" height="12" fill="#444" rx="1"/>
      
      {/* Left leg with navy sock */}
      <path d="M 95 250 L 100 270 L 105 300 L 108 325 L 105 338 L 92 345 L 80 338 L 75 325 L 78 300 L 83 270 Z"
            fill="#001f3f" stroke="#00152a" strokeWidth="1.8" filter="url(#shadow)"/>
      
      {/* White wrap-around stripes - high placement */}
      <ellipse cx="91" cy="280" rx="15" ry="4.5" fill="#FFFFFF" opacity="0.95"/>
      <rect x="76" y="277" width="30" height="8" fill="#FFFFFF"/>
      <ellipse cx="91" cy="277" rx="15" ry="4.5" fill="#FFFFFF"/>
      
      <ellipse cx="91" cy="298" rx="15" ry="4.5" fill="#FFFFFF" opacity="0.95"/>
      <rect x="76" y="295" width="30" height="8" fill="#FFFFFF"/>
      <ellipse cx="91" cy="295" rx="15" ry="4.5" fill="#FFFFFF"/>
      
      {/* Right leg with navy sock */}
      <path d="M 205 250 L 200 270 L 195 300 L 192 325 L 195 338 L 208 345 L 220 338 L 225 325 L 222 300 L 217 270 Z"
            fill="#001f3f" stroke="#00152a" strokeWidth="1.8" filter="url(#shadow)"/>
      
      {/* White stripes on right sock */}
      <ellipse cx="209" cy="280" rx="15" ry="4.5" fill="#FFFFFF" opacity="0.95"/>
      <rect x="194" y="277" width="30" height="8" fill="#FFFFFF"/>
      <ellipse cx="209" cy="277" rx="15" ry="4.5" fill="#FFFFFF"/>
      
      <ellipse cx="209" cy="298" rx="15" ry="4.5" fill="#FFFFFF" opacity="0.95"/>
      <rect x="194" y="295" width="30" height="8" fill="#FFFFFF"/>
      <ellipse cx="209" cy="295" rx="15" ry="4.5" fill="#FFFFFF"/>
      
      {/* Cleats - realistic black */}
      <ellipse cx="88" cy="348" rx="24" ry="11" fill="#0a0a0a" filter="url(#shadow)"/>
      <ellipse cx="88" cy="346" rx="20" ry="8" fill="#1a1a1a"/>
      <ellipse cx="88" cy="345" rx="16" ry="6" fill="#2a2a2a"/>
      
      <ellipse cx="212" cy="348" rx="24" ry="11" fill="#0a0a0a" filter="url(#shadow)"/>
      <ellipse cx="212" cy="346" rx="20" ry="8" fill="#1a1a1a"/>
      <ellipse cx="212" cy="345" rx="16" ry="6" fill="#2a2a2a"/>
      
      {/* Grass suggestion at bottom */}
      <rect x="0" y="355" width="300" height="45" fill="#2d5016" opacity="0.15"/>
    </svg>
  );
}

// Realistic Combo 2: Black & Red Bold
function RealisticCombo2() {
  return (
    <svg viewBox="0 0 300 400" className="w-full h-full">
      <defs>
        <linearGradient id="pantsGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E8E8E8" />
          <stop offset="100%" stopColor="#D8D8D8" />
        </linearGradient>
        <filter id="shadow2">
          <feDropShadow dx="2" dy="3" stdDeviation="3" floodOpacity="0.4"/>
        </filter>
      </defs>
      
      {/* Gray baseball pants */}
      <path d="M 70 0 L 230 0 L 240 100 L 235 180 L 220 260 L 205 300 L 190 330 L 150 340 L 110 330 L 95 300 L 80 260 L 65 180 L 60 100 Z"
            fill="url(#pantsGrad2)" stroke="#B8B8B8" strokeWidth="1.5"/>
      
      {/* Pants details */}
      <path d="M 150 0 L 150 340" stroke="#D0D0D0" strokeWidth="1" opacity="0.6"/>
      <path d="M 110 120 Q 110 180, 115 240" stroke="#C8C8C8" strokeWidth="0.8" fill="none" opacity="0.5"/>
      <path d="M 190 120 Q 190 180, 185 240" stroke="#C8C8C8" strokeWidth="0.8" fill="none" opacity="0.5"/>
      
      {/* Belt - Red with slider buckle */}
      <rect x="65" y="5" width="175" height="22" fill="#DC2626" rx="4" filter="url(#shadow2)"/>
      <circle cx="90" cy="16" r="2.5" fill="#555"/>
      <circle cx="115" cy="16" r="2.5" fill="#555"/>
      <circle cx="140" cy="16" r="2.5" fill="#555"/>
      {/* Slider buckle */}
      <rect x="210" y="6" width="26" height="20" fill="#A8A8A8" stroke="#666" strokeWidth="1" rx="2"/>
      <rect x="215" y="10" width="6" height="12" fill="#555"/>
      <rect x="224" y="10" width="6" height="12" fill="#555"/>
      
      {/* Left leg - black sock with red stripes (mid placement) */}
      <path d="M 95 250 L 100 270 L 105 300 L 108 325 L 105 338 L 92 345 L 80 338 L 75 325 L 78 300 L 83 270 Z"
            fill="#0f0f0f" stroke="#000" strokeWidth="1.8" filter="url(#shadow2)"/>
      
      {/* Red stripes - mid placement, better spaced */}
      <ellipse cx="91" cy="300" rx="15" ry="4.5" fill="#DC2626" opacity="0.95"/>
      <rect x="76" y="297" width="30" height="8" fill="#DC2626"/>
      <ellipse cx="91" cy="297" rx="15" ry="4.5" fill="#DC2626"/>
      
      <ellipse cx="91" cy="320" rx="15" ry="4.5" fill="#DC2626" opacity="0.95"/>
      <rect x="76" y="317" width="30" height="8" fill="#DC2626"/>
      <ellipse cx="91" cy="317" rx="15" ry="4.5" fill="#DC2626"/>
      
      <ellipse cx="91" cy="334" rx="14" ry="4" fill="#DC2626" opacity="0.95"/>
      <rect x="77" y="331" width="28" height="7" fill="#DC2626"/>
      <ellipse cx="91" cy="331" rx="14" ry="4" fill="#DC2626"/>
      
      {/* Right leg */}
      <path d="M 205 250 L 200 270 L 195 300 L 192 325 L 195 338 L 208 345 L 220 338 L 225 325 L 222 300 L 217 270 Z"
            fill="#0f0f0f" stroke="#000" strokeWidth="1.8" filter="url(#shadow2)"/>
      
      {/* Red stripes on right */}
      <ellipse cx="209" cy="300" rx="15" ry="4.5" fill="#DC2626" opacity="0.95"/>
      <rect x="194" y="297" width="30" height="8" fill="#DC2626"/>
      <ellipse cx="209" cy="297" rx="15" ry="4.5" fill="#DC2626"/>
      
      <ellipse cx="209" cy="320" rx="15" ry="4.5" fill="#DC2626" opacity="0.95"/>
      <rect x="194" y="317" width="30" height="8" fill="#DC2626"/>
      <ellipse cx="209" cy="317" rx="15" ry="4.5" fill="#DC2626"/>
      
      <ellipse cx="209" cy="334" rx="14" ry="4" fill="#DC2626" opacity="0.95"/>
      <rect x="195" y="331" width="28" height="7" fill="#DC2626"/>
      <ellipse cx="209" cy="331" rx="14" ry="4" fill="#DC2626"/>
      
      {/* Cleats */}
      <ellipse cx="88" cy="348" rx="24" ry="11" fill="#0a0a0a" filter="url(#shadow2)"/>
      <ellipse cx="88" cy="346" rx="20" ry="8" fill="#1a1a1a"/>
      
      <ellipse cx="212" cy="348" rx="24" ry="11" fill="#0a0a0a" filter="url(#shadow2)"/>
      <ellipse cx="212" cy="346" rx="20" ry="8" fill="#1a1a1a"/>
      
      {/* Dirt/field texture */}
      <rect x="0" y="355" width="300" height="45" fill="#8b6914" opacity="0.12"/>
    </svg>
  );
}

// Realistic Combo 3: Royal & Gold Elite
function RealisticCombo3() {
  return (
    <svg viewBox="0 0 300 400" className="w-full h-full">
      <defs>
        <linearGradient id="pantsGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0a0a0a" />
          <stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
        <filter id="shadow3">
          <feDropShadow dx="2" dy="3" stdDeviation="3" floodOpacity="0.5"/>
        </filter>
      </defs>
      
      {/* Black baseball pants - sleek look */}
      <path d="M 70 0 L 230 0 L 240 100 L 235 180 L 220 260 L 205 300 L 190 330 L 150 340 L 110 330 L 95 300 L 80 260 L 65 180 L 60 100 Z"
            fill="url(#pantsGrad3)" stroke="#2a2a2a" strokeWidth="1.5"/>
      
      {/* Pants highlights */}
      <ellipse cx="120" cy="100" rx="25" ry="40" fill="#2a2a2a" opacity="0.3"/>
      <ellipse cx="180" cy="120" rx="20" ry="35" fill="#2a2a2a" opacity="0.3"/>
      
      {/* Belt - Gold with D-ring */}
      <rect x="65" y="5" width="175" height="22" fill="#EAB308" rx="4" filter="url(#shadow3)"/>
      <circle cx="90" cy="16" r="2.5" fill="#666"/>
      <circle cx="115" cy="16" r="2.5" fill="#666"/>
      <circle cx="140" cy="16" r="2.5" fill="#666"/>
      {/* D-ring buckle */}
      <rect x="210" y="8" width="6" height="16" fill="#B8B8B8" stroke="#666" strokeWidth="1"/>
      <ellipse cx="224" cy="16" rx="10" ry="8" fill="none" stroke="#B8B8B8" strokeWidth="4"/>
      <ellipse cx="224" cy="16" rx="10" ry="8" fill="none" stroke="#888" strokeWidth="1"/>
      
      {/* Left leg - royal blue with gold stripes (low placement) */}
      <path d="M 95 250 L 100 270 L 105 300 L 108 325 L 105 338 L 92 345 L 80 338 L 75 325 L 78 300 L 83 270 Z"
            fill="#1E40AF" stroke="#1E3A8A" strokeWidth="1.8" filter="url(#shadow3)"/>
      
      {/* Gold stripes - low placement */}
      <ellipse cx="91" cy="327" rx="14" ry="4" fill="#EAB308" opacity="0.95"/>
      <rect x="77" y="324" width="28" height="7" fill="#EAB308"/>
      <ellipse cx="91" cy="324" rx="14" ry="4" fill="#EAB308"/>
      
      <ellipse cx="91" cy="337" rx="13" ry="3.5" fill="#EAB308" opacity="0.95"/>
      <rect x="78" y="334" width="26" height="6" fill="#EAB308"/>
      <ellipse cx="91" cy="334" rx="13" ry="3.5" fill="#EAB308"/>
      
      {/* Right leg */}
      <path d="M 205 250 L 200 270 L 195 300 L 192 325 L 195 338 L 208 345 L 220 338 L 225 325 L 222 300 L 217 270 Z"
            fill="#1E40AF" stroke="#1E3A8A" strokeWidth="1.8" filter="url(#shadow3)"/>
      
      {/* Gold stripes on right */}
      <ellipse cx="209" cy="327" rx="14" ry="4" fill="#EAB308" opacity="0.95"/>
      <rect x="195" y="324" width="28" height="7" fill="#EAB308"/>
      <ellipse cx="209" cy="324" rx="14" ry="4" fill="#EAB308"/>
      
      <ellipse cx="209" cy="337" rx="13" ry="3.5" fill="#EAB308" opacity="0.95"/>
      <rect x="196" y="334" width="26" height="6" fill="#EAB308"/>
      <ellipse cx="209" cy="334" rx="13" ry="3.5" fill="#EAB308"/>
      
      {/* Cleats */}
      <ellipse cx="88" cy="348" rx="24" ry="11" fill="#0a0a0a" filter="url(#shadow3)"/>
      <ellipse cx="88" cy="346" rx="20" ry="8" fill="#1a1a1a"/>
      
      <ellipse cx="212" cy="348" rx="24" ry="11" fill="#0a0a0a" filter="url(#shadow3)"/>
      <ellipse cx="212" cy="346" rx="20" ry="8" fill="#1a1a1a"/>
      
      {/* Turf texture */}
      <rect x="0" y="355" width="300" height="45" fill="#1a4d2e" opacity="0.15"/>
    </svg>
  );
}

// Remove old cartoony components
function LifestyleCombo1() { return null; }
function LifestyleCombo2() { return null; }
function LifestyleCombo3() { return null; }