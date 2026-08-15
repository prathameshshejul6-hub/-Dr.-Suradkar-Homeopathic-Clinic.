// Clinic data object used for dynamic rendering
const clinicInfo = {
  name: 'Dr. Suradkar Homeopathic Clinic',
  phone: '094208 93995',
  phoneHref: 'tel:09420893995',
  whatsappHref: 'https://wa.me/919420893995',
  address: 'Rx 15, Chatrapati Nagar kaman, Vedyas House Society, Waluj, Wadgaon Kolhati, Maharashtra 431136',
  specialty: 'Homeopathic Medicine',
  rating: '5.0 Stars',
  hours: [
    { day: 'Monday', time: '10:00 AM - 10:00 PM' },
    { day: 'Tuesday', time: '10:00 AM - 10:00 PM' },
    { day: 'Wednesday', time: '10:00 AM - 10:00 PM' },
    { day: 'Thursday', time: '10:00 AM - 10:00 PM' },
    { day: 'Friday', time: '10:00 AM - 10:00 PM' },
    { day: 'Saturday', time: '10:00 AM - 10:00 PM' },
    { day: 'Sunday', time: 'Closed' }
  ]
};

// Render contact card information on Contact page
const contactList = document.getElementById('contactList');
const hoursList = document.getElementById('hoursList');

if (contactList) {
  const contactItems = [
    { icon: 'fa-location-dot', label: 'Address', value: clinicInfo.address, href: null },
    { icon: 'fa-phone', label: 'Phone', value: clinicInfo.phone, href: clinicInfo.phoneHref },
    { icon: 'fa-stethoscope', label: 'Specialty', value: clinicInfo.specialty, href: null },
    { icon: 'fa-star', label: 'Google Rating', value: clinicInfo.rating, href: null }
  ];

  contactItems.forEach((item) => {
    const listItem = document.createElement('li');
    listItem.className = 'contact-item';

    const content = item.href
      ? `<a href="${item.href}">${item.value}</a>`
      : `<span>${item.value}</span>`;

    listItem.innerHTML = `
      <div class="contact-icon"><i class="fa-solid ${item.icon}"></i></div>
      <div>
        <strong>${item.label}</strong>
        ${content}
      </div>
    `;

    contactList.appendChild(listItem);
  });
}

// Render operating hours dynamically from array of objects
if (hoursList) {
  clinicInfo.hours.forEach(({ day, time }) => {
    const row = document.createElement('div');
    row.className = 'hours-row';
    row.innerHTML = `
      <span>${day}</span>
      <strong>${time}</strong>
    `;
    hoursList.appendChild(row);
  });
}

const appointmentForm = document.getElementById('appointmentForm');

if (appointmentForm) {
  appointmentForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const formData = new FormData(appointmentForm);
    const name = formData.get('name')?.toString().trim() || 'Patient';
    const phone = formData.get('phone')?.toString().trim() || 'Not provided';
    const email = formData.get('email')?.toString().trim() || 'Not provided';
    const age = formData.get('age')?.toString().trim() || 'Not provided';
    const gender = formData.get('gender')?.toString().trim() || 'Not provided';
    const date = formData.get('date')?.toString().trim() || 'Not provided';
    const time = formData.get('time')?.toString().trim() || 'Not provided';
    const department = formData.get('department')?.toString().trim() || 'General Consultation';
    const problem = formData.get('problem')?.toString().trim() || 'No details provided yet.';

    const message =
      `Hello Dr. Suradkar, I would like to book an appointment.\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email}\n` +
      `Age: ${age}\n` +
      `Gender: ${gender}\n` +
      `Preferred Date: ${date}\n` +
      `Preferred Time: ${time}\n` +
      `Department: ${department}\n` +
      `Problem: ${problem}`;

    const whatsappUrl = `https://wa.me/919420893995?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener');
    appointmentForm.reset();
  });
}
