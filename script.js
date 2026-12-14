// ==========================================================================
// DATOS FICTICIOS REALISTAS (Precios en Soles - PEN)
// ==========================================================================
const medicalCenters = [
  {
    id: 1,
    name: 'Policlínico Preventivo San Isidro',
    specialty: 'Cardiología',
    site: 'San Isidro',
    availability: 'Hoy',
    address: 'Av. Javier Prado Oeste 450',
    distance: '1.2 km',
    cost: 95,
    waitTime: '15 min'
  },
  {
    id: 2,
    name: 'Centro Médico Miraflores Salud',
    specialty: 'Medicina General',
    site: 'Miraflores',
    availability: 'Hoy',
    address: 'Calle Schell 320',
    distance: '2.5 km',
    cost: 60,
    waitTime: '10 min'
  },
  {
    id: 3,
    name: 'Clínica Integral Surco',
    specialty: 'Dermatología',
    site: 'Surco',
    availability: 'Mañana',
    address: 'Av. Primavera 1180',
    distance: '4.1 km',
    cost: 110,
    waitTime: '25 min'
  },
  {
    id: 4,
    name: 'Instituto Nutricional Jesús María',
    specialty: 'Nutrición',
    site: 'Jesús María',
    availability: 'Esta semana',
    address: 'Av. Gregorio Escobedo 610',
    distance: '3.0 km',
    cost: 70,
    waitTime: '20 min'
  }
];

const preventiveCheckups = [
  {
    id: 'chk1',
    title: 'Chequeo Ejecutivo Básico',
    details: 'Hemograma completo, glucosa, perfil lipídico y consulta médica.',
    price: 140
  },
  {
    id: 'chk2',
    title: 'Control Cardiovascular Preventivo',
    details: 'Electrocardiograma, medición de presión y evaluación cardiológica.',
    price: 185
  },
  {
    id: 'chk3',
    title: 'Chequeo Integral Bienestar',
    details: 'Laboratorio preventivo, evaluación nutricional y despistaje dermatológico.',
    price: 220
  }
];

const vaccinationCampaigns = [
  {
    id: 101,
    title: 'Campaña Nacional Pentavalente y Polio',
    ageGroup: '0-1 años',
    location: 'Jesús María',
    dates: '15 al 22 de este mes • 8:00 a. m. - 2:00 p. m.',
    requirements: 'DNI del menor, carné de vacunación y presencia de padre/madre.',
    slots: 18
  },
  {
    id: 102,
    title: 'Jornada Refuerzo SPR (Sarampión y Rubéola)',
    ageGroup: '2-4 años',
    location: 'Los Olivos',
    dates: 'Todos los sábados del mes • 8:30 a. m. - 1:00 p. m.',
    requirements: 'DNI del menor y cartilla de control CRED.',
    slots: 12
  },
  {
    id: 103,
    title: 'Protección Escolar: Influenza y VPH',
    ageGroup: '5-11 años',
    location: 'Surco',
    dates: '18 al 25 de este mes • 9:00 a. m. - 4:00 p. m.',
    requirements: 'DNI del menor y consentimiento firmado por el apoderado.',
    slots: 25
  }
];

// ==========================================================================
// UTILIDAD: NOTIFICACIONES VISUALES (Visibilidad del estado)
// ==========================================================================
function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3400);
}

// ==========================================================================
// NAVEGACIÓN ENTRE LAS 3 INTERFACES
// ==========================================================================
const navButtons = document.querySelectorAll('.nav-btn');
const viewSections = document.querySelectorAll('.view-section');

navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;

    navButtons.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');

    viewSections.forEach(sec => {
      sec.classList.toggle('hidden', sec.id !== targetId);
    });
  });
});

// ==========================================================================
// PANTALLA 1: ADULTOS - ATENCIÓN PREVENTIVA
// ==========================================================================
let s1Compared = [];
let s1AiSelectedCenter = null;

function renderAdultsView() {
  const search = document.getElementById('s1-search').value.toLowerCase().trim();
  const specialty = document.getElementById('s1-specialty').value;
  const site = document.getElementById('s1-site').value;
  const avail = document.getElementById('s1-availability').value;

  const filtered = medicalCenters.filter(c => {
    const matchText = c.name.toLowerCase().includes(search) || c.specialty.toLowerCase().includes(search);
    const matchSpec = specialty === 'todas' || c.specialty === specialty;
    const matchSite = site === 'todas' || c.site === site;
    const matchAvail = avail === 'todas' || c.availability === avail;
    return matchText && matchSpec && matchSite && matchAvail;
  });

  const grid = document.getElementById('s1-centers-grid');
  grid.innerHTML = filtered.length ? filtered.map(c => {
    const isComp = s1Compared.some(item => item.id === c.id);
    return `
      <article class="item-card">
        <div class="card-meta">
          <span>🩺 ${c.specialty}</span>
          <span>🕒 ${c.availability}</span>
        </div>
        <h4 class="card-title">${c.name}</h4>
        <p class="card-desc">📍 ${c.address} (${c.site}) • Distancia: ${c.distance}</p>
        <div class="card-stats">
          <span>Costo: S/ ${c.cost}</span>
          <span>Espera: ~${c.waitTime}</span>
        </div>
        <div class="card-actions">
          <button type="button" class="btn-secondary btn-sm" onclick="toggleCenterCompare(${c.id})">
            ${isComp ? '✓ En comparador' : '⚖️ Comparar'}
          </button>
          <button type="button" class="btn-primary btn-sm" onclick="reservePreventive('${c.name} - ${c.specialty}')">
            Reservar consulta
          </button>
        </div>
      </article>
    `;
  }).join('') : '<p class="empty-state">No se encontraron centros con los filtros elegidos.</p>';

  const checkupsGrid = document.getElementById('s1-checkups-grid');
  checkupsGrid.innerHTML = preventiveCheckups.map(chk => `
    <article class="item-card">
      <div class="card-meta">
        <span>🛡️ Chequeo Preventivo</span>
        <span>S/ ${chk.price}</span>
      </div>
      <h4 class="card-title">${chk.title}</h4>
      <p class="card-desc">${chk.details}</p>
      <button type="button" class="btn-accent btn-sm" onclick="reservePreventive('${chk.title}')">
        Reservar chequeo
      </button>
    </article>
  `).join('');
}

window.reservePreventive = function(serviceName) {
  showToast(`Reserva confirmada: ${serviceName}. Recibirás los detalles de atención.`);
};

window.toggleCenterCompare = function(id) {
  const center = medicalCenters.find(c => c.id === id);
  const exists = s1Compared.some(c => c.id === id);
  if (exists) {
    s1Compared = s1Compared.filter(c => c.id !== id);
  } else {
    if (s1Compared.length >= 2) {
      showToast('Solo puedes comparar hasta 2 centros médicos a la vez.');
      return;
    }
    s1Compared.push(center);
  }
  renderAdultsView();
  renderCenterComparison();
};

function renderCenterComparison() {
  document.getElementById('s1-comp-count').textContent = s1Compared.length;
  const box = document.getElementById('s1-comp-box');
  if (s1Compared.length === 0) {
    box.className = 'empty-state';
    box.innerHTML = 'Selecciona hasta 2 centros médicos para comparar distancia, costo y tiempo de espera.';
    return;
  }
  box.className = 'compare-grid';
  box.innerHTML = s1Compared.map(c => `
    <div class="compare-col">
      <strong>${c.name}</strong>
      <p>Distancia: <b>${c.distance}</b></p>
      <p>Costo: <b>S/ ${c.cost}</b></p>
      <p>Espera: <b>${c.waitTime}</b></p>
    </div>
  `).join('');
}

document.getElementById('s1-clear-comp').addEventListener('click', () => {
  s1Compared = [];
  renderAdultsView();
  renderCenterComparison();
});

['s1-search', 's1-specialty', 's1-site', 's1-availability'].forEach(id => {
  document.getElementById(id).addEventListener('input', renderAdultsView);
});

// IA Pantalla 1
function runPreventiveAI() {
  const pref = document.getElementById('s1-ai-pref').value;
  let sorted = [...medicalCenters];
  let reasonText = '';

  if (pref === 'rapidez') {
    sorted.sort((a, b) => parseInt(a.waitTime) - parseInt(b.waitTime));
    reasonText = `Tiene el menor tiempo de espera registrado (${sorted[0].waitTime}) y disponibilidad inmediata.`;
  } else if (pref === 'costo') {
    sorted.sort((a, b) => a.cost - b.cost);
    reasonText = `Ofrece la tarifa preventiva más accesible (S/ ${sorted[0].cost}) en consulta.`;
  } else {
    sorted.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
    reasonText = `Es el centro más cercano a tu ubicación actual (${sorted[0].distance}).`;
  }

  s1AiSelectedCenter = sorted[0];
  document.getElementById('s1-ai-text').textContent =
    `Te recomendamos "${s1AiSelectedCenter.name}" (${s1AiSelectedCenter.specialty}) + Chequeo Ejecutivo Básico.`;
  document.getElementById('s1-ai-reason').textContent = reasonText;
  document.getElementById('s1-ai-output').classList.remove('hidden');
}

document.getElementById('s1-ai-btn').addEventListener('click', runPreventiveAI);
document.getElementById('s1-ai-modify').addEventListener('click', () => {
  const select = document.getElementById('s1-ai-pref');
  select.selectedIndex = (select.selectedIndex + 1) % select.options.length;
  runPreventiveAI();
  showToast('Criterio de recomendación actualizado.');
});
document.getElementById('s1-ai-accept').addEventListener('click', () => {
  if (s1AiSelectedCenter) {
    reservePreventive(`${s1AiSelectedCenter.name} + Chequeo Básico`);
  }
  document.getElementById('s1-ai-output').classList.add('hidden');
});
document.getElementById('s1-ai-reject').addEventListener('click', () => {
  document.getElementById('s1-ai-output').classList.add('hidden');
  showToast('Sugerencia descartada.');
});

// ==========================================================================
// PANTALLA 2: PADRES Y MADRES - CAMPAÑAS DE VACUNACIÓN
// ==========================================================================
let s2VaccineHistory = [
  { id: 1, child: 'Mateo', vaccine: 'BCG y Hepatitis B', date: '2024-03-10', status: 'Aplicada' },
  { id: 2, child: 'Mateo', vaccine: 'Rotavirus (1ra dosis)', date: '2024-05-12', status: 'Aplicada' }
];
let s2CurrentAiVaccine = '';

function renderCampaigns() {
  const age = document.getElementById('s2-child-age').value;
  const loc = document.getElementById('s2-location').value;

  const filtered = vaccinationCampaigns.filter(camp => {
    return (age === 'todas' || camp.ageGroup === age) &&
           (loc === 'todas' || camp.location === loc);
  });

  const grid = document.getElementById('s2-campaigns-grid');
  grid.innerHTML = filtered.length ? filtered.map(camp => `
    <article class="item-card">
      <div class="card-meta">
        <span>👶 Edad: ${camp.ageGroup}</span>
        <span>📍 ${camp.location}</span>
      </div>
      <h4 class="card-title">${camp.title}</h4>
      <p class="card-desc"><strong>Fechas:</strong> ${camp.dates}</p>
      <p class="card-desc"><strong>Requisitos:</strong> ${camp.requirements}</p>
      <div class="card-stats">
        <span>Cupos disponibles: ${camp.slots}</span>
        <span>Gratuita</span>
      </div>
      <button type="button" class="btn-primary btn-sm" onclick="bookCampaignSlot(${camp.id})">
        Reservar cupo de vacunación
      </button>
    </article>
  `).join('') : '<p class="empty-state">No hay campañas activas para esa edad y distrito.</p>';
}

window.bookCampaignSlot = function(id) {
  const camp = vaccinationCampaigns.find(c => c.id === id);
  const childName = document.getElementById('s2-child-name').value.trim() || 'Menor';
  if (camp && camp.slots > 0) {
    camp.slots -= 1;
    s2VaccineHistory.push({
      id: Date.now(),
      child: childName,
      vaccine: camp.title,
      date: new Date().toISOString().split('T')[0],
      status: 'Programada'
    });
    renderCampaigns();
    renderVaccineHistory();
    showToast(`Cupo reservado para ${childName} en "${camp.title}".`);
  }
};

function renderVaccineHistory() {
  const list = document.getElementById('s2-history-list');
  if (s2VaccineHistory.length === 0) {
    list.innerHTML = '<li class="empty-state">Sin vacunas registradas.</li>';
    return;
  }
  list.innerHTML = s2VaccineHistory.map(item => `
    <li>
      <div>
        <strong>${item.child}:</strong> ${item.vaccine}
        <br><small>Fecha: ${item.date} • Estado: <b>${item.status}</b></small>
      </div>
      <button type="button" class="btn-ghost btn-sm" onclick="deleteHistoryItem(${item.id})" aria-label="Eliminar registro">✕</button>
    </li>
  `).join('');
}

window.deleteHistoryItem = function(id) {
  s2VaccineHistory = s2VaccineHistory.filter(i => i.id !== id);
  renderVaccineHistory();
  showToast('Registro eliminado del historial.');
};

document.getElementById('s2-history-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const child = document.getElementById('s2-child-name').value.trim() || 'Menor';
  const vaccine = document.getElementById('s2-vax-name').value.trim();
  const date = document.getElementById('s2-vax-date').value;
  const status = document.getElementById('s2-vax-status').value;

  if (!vaccine || !date) return;

  s2VaccineHistory.push({ id: Date.now(), child, vaccine, date, status });
  document.getElementById('s2-vax-name').value = '';
  renderVaccineHistory();
  showToast(`Vacuna "${vaccine}" guardada en el historial de ${child}.`);
});

['s2-child-age', 's2-location'].forEach(id => {
  document.getElementById(id).addEventListener('change', renderCampaigns);
});

// IA Pantalla 2
function runFamilyAI() {
  const age = document.getElementById('s2-child-age').value;
  const child = document.getElementById('s2-child-name').value.trim() || 'tu niño/a';

  if (age === '0-1 años' || age === 'todas') {
    s2CurrentAiVaccine = 'Vacuna Pentavalente y Antipolio';
    document.getElementById('s2-ai-text').textContent = `Para ${child} (0-1 años) corresponde: ${s2CurrentAiVaccine}.`;
    document.getElementById('s2-ai-reason').textContent = 'Según el esquema nacional de inmunización infantil para el primer año de vida.';
  } else if (age === '2-4 años') {
    s2CurrentAiVaccine = 'Refuerzo SPR (Sarampión, Paperas y Rubéola)';
    document.getElementById('s2-ai-text').textContent = `Para ${child} (2-4 años) corresponde: ${s2CurrentAiVaccine}.`;
    document.getElementById('s2-ai-reason').textContent = 'Dosis de refuerzo recomendada antes del ingreso a etapa preescolar.';
  } else {
    s2CurrentAiVaccine = 'Influenza Estacional y Dosis Escolar';
    document.getElementById('s2-ai-text').textContent = `Para ${child} (5-11 años) corresponde: ${s2CurrentAiVaccine}.`;
    document.getElementById('s2-ai-reason').textContent = 'Protección preventiva recomendada para niños en etapa escolar.';
  }
  document.getElementById('s2-ai-output').classList.remove('hidden');
}

document.getElementById('s2-ai-btn').addEventListener('click', runFamilyAI);
document.getElementById('s2-ai-modify').addEventListener('click', () => {
  const ageSelect = document.getElementById('s2-child-age');
  ageSelect.selectedIndex = (ageSelect.selectedIndex + 1) % ageSelect.options.length;
  renderCampaigns();
  runFamilyAI();
});
document.getElementById('s2-ai-accept').addEventListener('click', () => {
  const child = document.getElementById('s2-child-name').value.trim() || 'Menor';
  s2VaccineHistory.push({
    id: Date.now(),
    child,
    vaccine: s2CurrentAiVaccine,
    date: new Date().toISOString().split('T')[0],
    status: 'Programada'
  });
  renderVaccineHistory();
  document.getElementById('s2-ai-output').classList.add('hidden');
  showToast('Vacuna recomendada añadida como programada.');
});
document.getElementById('s2-ai-reject').addEventListener('click', () => {
  document.getElementById('s2-ai-output').classList.add('hidden');
});

// ==========================================================================
// PANTALLA 3: ADULTOS MAYORES - INTERFAZ SIMPLIFICADA Y VOZ
// ==========================================================================
let s3Appointments = [
  { id: 1, patient: 'Rosa Mendoza', service: 'Cardiología', date: '2026-12-18', time: 'Mañana (9:00 a. m.)', status: 'Confirmada' }
];
let voiceStep = 0;
let voiceDraft = { service: 'Medicina General', time: 'Mañana (9:00 a. m.)' };

function renderSeniorAppointments() {
  const list = document.getElementById('s3-appointments-list');
  if (s3Appointments.length === 0) {
    list.innerHTML = '<li class="empty-state">No tiene citas programadas actualmente.</li>';
    return;
  }
  list.innerHTML = s3Appointments.map(app => `
    <li>
      <div>
        <strong>${app.service}</strong>
        <span>Paciente: ${app.patient} • ${app.date} (${app.time})</span>
        <span class="status-badge mt-1">${app.status}</span>
      </div>
      <button type="button" class="btn-ghost btn-sm" onclick="cancelSeniorAppointment(${app.id})">Anular</button>
    </li>
  `).join('');
}

window.cancelSeniorAppointment = function(id) {
  s3Appointments = s3Appointments.filter(a => a.id !== id);
  renderSeniorAppointments();
  showToast('La cita ha sido anulada.');
};

window.acknowledgeReminder = function(btn) {
  btn.textContent = '✓ Completado';
  btn.disabled = true;
  showToast('Recordatorio marcado como cumplido.');
};

document.getElementById('s3-senior-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const patient = document.getElementById('s3-patient').value.trim();
  const service = document.getElementById('s3-service').value;
  const date = document.getElementById('s3-date').value;
  const time = document.getElementById('s3-time').value;

  if (!patient || !date) {
    showToast('Por favor, escriba su nombre y elija un día.');
    return;
  }

  s3Appointments.push({ id: Date.now(), patient, service, date, time, status: 'Confirmada' });
  document.getElementById('s3-patient').value = '';
  renderSeniorAppointments();
  showToast(`¡Listo! Cita de ${service} confirmada para el ${date}.`);
});

// Simulación de Asistente Conversacional por Voz Paso a Paso
function updateVoiceAssistant() {
  const promptEl = document.getElementById('s3-voice-prompt');
  const controlsEl = document.getElementById('s3-voice-controls');

  if (voiceStep === 1) {
    promptEl.innerHTML = '<strong>Asistente (Paso 1 de 3):</strong> ¿Para qué especialidad necesita su cita?';
    controlsEl.innerHTML = `
      <button type="button" class="btn-primary btn-large" onclick="selectVoiceService('Medicina General')">🩺 Medicina General</button>
      <button type="button" class="btn-primary btn-large" onclick="selectVoiceService('Cardiología')">❤️ Cardiología</button>
      <button type="button" class="btn-ghost btn-large" onclick="resetVoiceAssistant()">Cancelar</button>
    `;
  } else if (voiceStep === 2) {
    promptEl.innerHTML = `<strong>Asistente (Paso 2 de 3):</strong> Entendido, <b>${voiceDraft.service}</b>. ¿Prefiere venir en la mañana o en la tarde?`;
    controlsEl.innerHTML = `
      <button type="button" class="btn-primary btn-large" onclick="selectVoiceTime('Mañana (9:00 a. m.)')">☀️ En la Mañana (9:00 a. m.)</button>
      <button type="button" class="btn-primary btn-large" onclick="selectVoiceTime('Tarde (3:30 p. m.)')">🌤️ En la Tarde (3:30 p. m.)</button>
      <button type="button" class="btn-ghost btn-large" onclick="resetVoiceAssistant()">Cancelar</button>
    `;
  } else if (voiceStep === 3) {
    promptEl.innerHTML = `<strong>Asistente (Paso 3 de 3):</strong> Voy a reservar <b>${voiceDraft.service}</b> para mañana en el turno <b>${voiceDraft.time}</b>. ¿Confirmamos su cita?`;
    controlsEl.innerHTML = `
      <button type="button" class="btn-accent btn-large" onclick="confirmVoiceBooking()">✓ Sí, confirmar cita ahora</button>
      <button type="button" class="btn-secondary btn-large" onclick="voiceStep=1; updateVoiceAssistant()">Cambiar especialidad</button>
      <button type="button" class="btn-ghost btn-large" onclick="resetVoiceAssistant()">No, cancelar</button>
    `;
  }
}

window.selectVoiceService = function(srv) {
  voiceDraft.service = srv;
  voiceStep = 2;
  updateVoiceAssistant();
};

window.selectVoiceTime = function(time) {
  voiceDraft.time = time;
  voiceStep = 3;
  updateVoiceAssistant();
};

window.confirmVoiceBooking = function() {
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const patientName = document.getElementById('s3-patient').value.trim() || 'Paciente Adulto Mayor';
  s3Appointments.push({
    id: Date.now(),
    patient: patientName,
    service: voiceDraft.service,
    date: tomorrow,
    time: voiceDraft.time,
    status: 'Confirmada por Voz'
  });
  renderSeniorAppointments();
  showToast(`Cita confirmada por el asistente de voz: ${voiceDraft.service}.`);
  resetVoiceAssistant();
};

window.resetVoiceAssistant = function() {
  voiceStep = 0;
  document.getElementById('s3-voice-prompt').innerHTML =
    '<strong>Asistente:</strong> Hola, ¿desea agendar un control médico hoy?';
  document.getElementById('s3-voice-controls').innerHTML = `
    <button type="button" id="s3-voice-start" class="btn-primary btn-large full-width" onclick="startVoiceGuide()">
      🎤 Hablar / Iniciar Guía Paso a Paso
    </button>
  `;
};

window.startVoiceGuide = function() {
  voiceStep = 1;
  updateVoiceAssistant();
};

document.getElementById('s3-voice-start').addEventListener('click', startVoiceGuide);

// ==========================================================================
// INICIALIZACIÓN DE DATOS EN PANTALLA
// ==========================================================================
document.getElementById('s2-vax-date').valueAsDate = new Date();
document.getElementById('s3-date').valueAsDate = new Date(Date.now() + 86400000);

renderAdultsView();
renderCenterComparison();
renderCampaigns();
renderVaccineHistory();
renderSeniorAppointments();