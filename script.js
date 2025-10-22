// Utilidad: scroll suave
function scrollToSection(id){ document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); }

// Render calendario del mes actual (demo)
(function renderCalendar(){
  const grid = document.getElementById('calendar-grid');
  if(!grid) return;
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-11
  const firstDay = new Date(year, month, 1);
  const startWeekday = (firstDay.getDay() + 6) % 7; // lunes=0
  const daysInMonth = new Date(year, month+1, 0).getDate();

  // Relleno inicio
  for(let i=0; i<startWeekday; i++){
    const empty = document.createElement('div');
    empty.className = 'day';
    grid.appendChild(empty);
  }
  // Días
  for(let d=1; d<=daysInMonth; d++){
    const cell = document.createElement('div');
    cell.className = 'day';
    const num = document.createElement('div');
    num.className = 'num';
    num.textContent = d;
    cell.appendChild(num);

    // Marcadores de ejemplo
    const tag = document.createElement('div');
    tag.style.marginTop = '6px';
    if([5,6].includes(d)){ tag.textContent = 'Cierre'; tag.className = 'badge badge-close'; }
    if([20].includes(d)){ tag.textContent = 'Impuestos'; tag.className = 'badge badge-tax'; }
    if([10].includes(d)){ tag.textContent = 'Reporte'; tag.className = 'badge badge-report'; }
    if(tag.textContent) cell.appendChild(tag);

    grid.appendChild(cell);
  }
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
