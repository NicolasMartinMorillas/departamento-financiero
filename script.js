// Utilidad: scroll suave
function scrollToSection(id){ document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); }

// Calendario navegable (todo el año)
const MONTHS_ES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

let calState = (() => {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() }; // month: 0-11
})();

function fillMonthYearSelectors() {
  const monthSel = document.getElementById('cal-month');
  const yearSel  = document.getElementById('cal-year');
  if (!monthSel || !yearSel) return;

  // Meses del año actual
  monthSel.innerHTML = MONTHS_ES.map((m, i) => `<option value="${i}">${m}</option>`).join("");

  // Rango de años (ej. actual-2 .. actual+2). Cambia a tu gusto.
  const y0 = calState.year - 2, y1 = calState.year + 2;
  yearSel.innerHTML = Array.from({length: y1 - y0 + 1}, (_,k) => y0 + k)
    .map(y => `<option value="${y}">${y}</option>`).join("");

  monthSel.value = String(calState.month);
  yearSel.value  = String(calState.year);

  monthSel.addEventListener('change', () => {
    calState.month = Number(monthSel.value);
    renderCalendar(calState.year, calState.month);
  });
  yearSel.addEventListener('change', () => {
    calState.year = Number(yearSel.value);
    renderCalendar(calState.year, calState.month);
  });
}

function setToolbarTitle(year, month){
  const title = document.getElementById('cal-title');
  if (title) title.textContent = `${MONTHS_ES[month]} ${year}`;
}

function renderCalendar(year, month){
  const grid = document.getElementById('calendar-grid');
  if(!grid) return;
  grid.innerHTML = ""; // limpiar

  // encabezado accesible (opcional: weekdays)
  const weekdays = ["L","M","X","J","V","S","D"];
  weekdays.forEach(w=>{
    const head = document.createElement('div');
    head.className = 'day';
    head.style.background = '#fff';
    head.style.minHeight = 'auto';
    head.style.fontWeight = '700';
    head.textContent = w;
    grid.appendChild(head);
  });

  const firstDay = new Date(year, month, 1);
  const startWeekday = (firstDay.getDay() + 6) % 7; // lunes=0
  const daysInMonth = new Date(year, month+1, 0).getDate();

  // huecos de inicio
  for(let i=0; i<startWeekday; i++){
    const empty = document.createElement('div');
    empty.className = 'day';
    grid.appendChild(empty);
  }

  // días
  for(let d=1; d<=daysInMonth; d++){
    const cell = document.createElement('div');
    cell.className = 'day';
    const num = document.createElement('div');
    num.className = 'num';
    num.textContent = d;
    cell.appendChild(num);

    // Marcadores de ejemplo (ajusta a tu lógica real)
    const tag = document.createElement('div');
    tag.style.marginTop = '6px';
    if([5,6].includes(d)){ tag.textContent = 'Cierre'; tag.className = 'badge badge-close'; }
    if([20].includes(d)){ tag.textContent = 'Impuestos'; tag.className = 'badge badge-tax'; }
    if([10].includes(d)){ tag.textContent = 'Reporte'; tag.className = 'badge badge-report'; }
    if(tag.textContent) cell.appendChild(tag);

    grid.appendChild(cell);
  }

  setToolbarTitle(year, month);

  // Sincronizar selects si existen
  const monthSel = document.getElementById('cal-month');
  const yearSel  = document.getElementById('cal-year');
  if (monthSel) monthSel.value = String(month);
  if (yearSel) yearSel.value   = String(year);
}

function wireCalendarControls(){
  const prev = document.getElementById('cal-prev');
  const next = document.getElementById('cal-next');
  const today= document.getElementById('cal-today');

  if(prev) prev.addEventListener('click', ()=>{
    calState.month--;
    if(calState.month < 0){ calState.month = 11; calState.year--; }
    renderCalendar(calState.year, calState.month);
  });
  if(next) next.addEventListener('click', ()=>{
    calState.month++;
    if(calState.month > 11){ calState.month = 0; calState.year++; }
    renderCalendar(calState.year, calState.month);
  });
  if(today) today.addEventListener('click', ()=>{
    const now = new Date();
    calState.year = now.getFullYear();
    calState.month= now.getMonth();
    renderCalendar(calState.year, calState.month);
  });

  // Navegación con flechas del teclado
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowLeft'){ prev?.click(); }
    if(e.key === 'ArrowRight'){ next?.click(); }
    if(e.key.toLowerCase() === 't'){ today?.click(); }
  });
}

// Inicialización
(function initCalendar(){
  fillMonthYearSelectors();
  renderCalendar(calState.year, calState.month);
  wireCalendarControls();
})();


// KPIs de ejemplo
const kpi = {
  revenue: { value: 3.8, trend: '+5% vs mes ant.' },
  ebitda:  { value: 1.1, trend: '+2% vs mes ant.' },
  cash:    { value: 2.4, trend: 'estable' }
};
document.getElementById('kpi-revenue').textContent = kpi.revenue.value.toFixed(1);
document.getElementById('kpi-revenue-trend').textContent = kpi.revenue.trend;
document.getElementById('kpi-ebitda').textContent = kpi.ebitda.value.toFixed(1);
document.getElementById('kpi-ebitda-trend').textContent = kpi.ebitda.trend;
document.getElementById('kpi-cash').textContent = kpi.cash.value.toFixed(1);
document.getElementById('kpi-cash-trend').textContent = kpi.cash.trend;

// Tabla (datos demo)
const rows = [
  { mes: 'Ene', ingresos: 3.2, ebitda: 0.9, cash: 2.1, notas: 'Cierre anual' },
  { mes: 'Feb', ingresos: 3.5, ebitda: 1.0, cash: 2.3, notas: 'Provisión auditoría' },
  { mes: 'Mar', ingresos: 3.8, ebitda: 1.1, cash: 2.4, notas: 'IVA T1' },
];
const tbody = document.querySelector('#report-table tbody');
rows.forEach(r => {
  const tr = document.createElement('tr');
  tr.innerHTML = `<td>${r.mes}</td><td>${r.ingresos.toFixed(1)} M€</td><td>${r.ebitda.toFixed(1)} M€</td><td>${r.cash.toFixed(1)} M€</td><td>${r.notas}</td>`;
  tbody.appendChild(tr);
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
console.log('Portal Finanzas listo.');
