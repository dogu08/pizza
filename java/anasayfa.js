// Simulate location detection
document.addEventListener('DOMContentLoaded', function() {
  // In a real app, this would use geolocation API or IP lookup
  const detectedCity = 'İstanbul';
  const locationElements = document.querySelectorAll('#locationResults .location-card h3');
  
  // Highlight nearest location
  locationElements.forEach(el => {
    if (el.textContent.includes(detectedCity)) {
      el.closest('.location-card').classList.add('ring-2', 'ring-red-500', 'ring-offset-2', 'ring-offset-white');
    }
  });
  
  // Add click handlers for location cards
  document.querySelectorAll('.location-card').forEach(card => {
    card.addEventListener('click', function() {
      const location = this.querySelector('h3').textContent;
      showNotification(`<i class="fas fa-check-circle mr-2"></i> ${location} şubesi seçildi!`);
    });
  });
  
  // Delivery button handler
  const deliveryBtn = document.getElementById('deliveryBtn');
  if (deliveryBtn) {
    deliveryBtn.addEventListener('click', function() {
      showNotification(`<i class="fas fa-motorcycle mr-2"></i> Paket servis siparişi oluşturuluyor...`);
      setTimeout(() => {
        window.open('https://www.yemeksepeti.com', '_blank');
      }, 1500);
    });
  }

  // Pickup button handler
  const pickupBtn = document.getElementById('pickupBtn');
  if (pickupBtn) {
    pickupBtn.addEventListener('click', function() {
      showNotification(`<i class="fas fa-store mr-2"></i> Gel-Al siparişi oluşturuluyor...`);
    });
  }
  
  // Order buttons handler (avoid duplicating for hero buttons without cards)
  document.querySelectorAll('.order-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const card = this.closest('.location-card');
      if (!card) return; // only show location-specific notification when inside a card
      const location = card.querySelector('h3').textContent;
      showNotification(`<i class="fas fa-pizza-slice mr-2"></i> ${location} için sipariş oluşturuluyor...`);
    });
  });
});

function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 z-50 floating-notification';
  notification.innerHTML = `
    <div class="bg-white text-gray-800 px-6 py-3 rounded-lg shadow-lg flex items-center">
      ${message}
    </div>
  `;
  document.body.appendChild(notification);
  setTimeout(() => {
    notification.remove();
  }, 3000);
}
