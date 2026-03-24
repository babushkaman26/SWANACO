const polycabGroups = [
  {
    title: 'FRLF Single Core Cables',
    desc: 'Workbook pricing from polycablist.xlsx for 1100V industrial multistrand single-core cables.',
    unit: '/ box',
    items: [
      { name: 'FRLF Single Core 0.75 sq mm', badge: '0.75 sq mm', spec: '1100V | 300 m coils | 10 coils per box', price: '8575' },
      { name: 'FRLF Single Core 1 sq mm', badge: '1 sq mm', spec: '1100V | 300 m coils | 8 coils per box', price: '11085' },
      { name: 'FRLF Single Core 1.5 sq mm', badge: '1.5 sq mm', spec: '1100V | 300 m coils | 6 coils per box', price: '16205' },
      { name: 'FRLF Single Core 2.5 sq mm', badge: '2.5 sq mm', spec: '1100V | 300 m coils | 4 coils per box', price: '26920' },
      { name: 'FRLF Single Core 4 sq mm', badge: '4 sq mm', spec: '1100V | 200 m coils | 4 coils per box', price: '27720' },
      { name: 'FRLF Single Core 6 sq mm', badge: '6 sq mm', spec: '1100V | 200 m coils | 3 coils per box', price: '41155' },
      { name: 'FRLF Single Core 10 sq mm', badge: '10 sq mm', spec: '1100V | 200 m coils | 1 coil per box', price: '70745' },
      { name: 'FRLF Single Core 16 sq mm', badge: '16 sq mm', spec: '1100V | 200 m coils | 1 coil per box', price: '111260' }
    ]
  },
  {
    title: 'FRLS-H Single Core Cables',
    desc: 'Workbook pricing from the same Polycab single-core table for FRLS-H insulation.',
    unit: '/ box',
    items: [
      { name: 'FRLS-H Single Core 0.75 sq mm', badge: '0.75 sq mm', spec: '1100V | 300 m coils | 10 coils per box', price: '8740' },
      { name: 'FRLS-H Single Core 1 sq mm', badge: '1 sq mm', spec: '1100V | 300 m coils | 8 coils per box', price: '11285' },
      { name: 'FRLS-H Single Core 1.5 sq mm', badge: '1.5 sq mm', spec: '1100V | 300 m coils | 6 coils per box', price: '16525' },
      { name: 'FRLS-H Single Core 2.5 sq mm', badge: '2.5 sq mm', spec: '1100V | 300 m coils | 4 coils per box', price: '27375' },
      { name: 'FRLS-H Single Core 4 sq mm', badge: '4 sq mm', spec: '1100V | 200 m coils | 4 coils per box', price: '28025' },
      { name: 'FRLS-H Single Core 6 sq mm', badge: '6 sq mm', spec: '1100V | 200 m coils | 3 coils per box', price: '41660' },
      { name: 'FRLS-H Single Core 10 sq mm', badge: '10 sq mm', spec: '1100V | 200 m coils | 1 coil per box', price: '71490' },
      { name: 'FRLS-H Single Core 16 sq mm', badge: '16 sq mm', spec: '1100V | 200 m coils | 1 coil per box', price: '112365' }
    ]
  },
  {
    title: 'HFFR Single Core Cables',
    desc: 'Halogen free flame retardant single-core cable range from polycablist.xlsx.',
    unit: '/ box',
    items: [
      { name: 'HFFR Single Core 0.75 sq mm', badge: '0.75 sq mm', spec: '1100V | 300 m coils | 10 coils per box', price: '9315' },
      { name: 'HFFR Single Core 1 sq mm', badge: '1 sq mm', spec: '1100V | 300 m coils | 8 coils per box', price: '11890' },
      { name: 'HFFR Single Core 1.5 sq mm', badge: '1.5 sq mm', spec: '1100V | 300 m coils | 6 coils per box', price: '17420' },
      { name: 'HFFR Single Core 2.5 sq mm', badge: '2.5 sq mm', spec: '1100V | 300 m coils | 4 coils per box', price: '28965' },
      { name: 'HFFR Single Core 4 sq mm', badge: '4 sq mm', spec: '1100V | 200 m coils | 4 coils per box', price: '29820' },
      { name: 'HFFR Single Core 6 sq mm', badge: '6 sq mm', spec: '1100V | 200 m coils | 3 coils per box', price: '44250' },
      { name: 'HFFR Single Core 10 sq mm', badge: '10 sq mm', spec: '1100V | 200 m coils | 1 coil per box', price: '75990' },
      { name: 'HFFR Single Core 16 sq mm', badge: '16 sq mm', spec: '1100V | 200 m coils | 1 coil per box', price: '119525' }
    ]
  },
  {
    title: 'PVC Flexible Single Core',
    desc: 'FR PVC insulated unsheathed industrial flexible cables from Table 2.',
    unit: '/ 100 m',
    items: [
      { name: 'PVC Flexible Single Core 0.5 sq mm', badge: '0.5 sq mm', spec: '16/.2 conductor | 5 A | pack 24', price: '2040' },
      { name: 'PVC Flexible Single Core 0.75 sq mm', badge: '0.75 sq mm', spec: '24/.2 conductor | 8 A | pack 24', price: '2855' },
      { name: 'PVC Flexible Single Core 1 sq mm', badge: '1 sq mm', spec: '32/.2 conductor | 13 A | pack 20', price: '3598' },
      { name: 'PVC Flexible Single Core 1.5 sq mm', badge: '1.5 sq mm', spec: '30/.25 conductor | 17 A | pack 16', price: '5171' },
      { name: 'PVC Flexible Single Core 2.5 sq mm', badge: '2.5 sq mm', spec: '50/.25 conductor | 24 A | pack 12', price: '8502' },
      { name: 'PVC Flexible Single Core 4 sq mm', badge: '4 sq mm', spec: '56/.3 conductor | 30 A | pack 8', price: '13125' },
      { name: 'PVC Flexible Single Core 6 sq mm', badge: '6 sq mm', spec: '84/.3 conductor | 38 A | pack 6', price: '19700' },
      { name: 'PVC Flexible Single Core 10 sq mm', badge: '10 sq mm', spec: '80/.4 conductor | 52 A | pack 1', price: '34200' }
    ]
  },
  {
    title: 'PVC Round Sheathed Multi Core',
    desc: 'Workbook-driven PVC round sheathed cables in 2-core, 3-core, and 4-core configurations.',
    unit: '/ 100 m',
    items: [
      { name: 'PVC Round Sheathed 2 Core 1 sq mm', badge: '2 Core', spec: '32/.2 conductor | 13 A | pack 5', price: '8620' },
      { name: 'PVC Round Sheathed 2 Core 2.5 sq mm', badge: '2 Core', spec: '50/.25 conductor | 24 A | pack 4', price: '19525' },
      { name: 'PVC Round Sheathed 2 Core 6 sq mm', badge: '2 Core', spec: '84/.3 conductor | 38 A | drum packing', price: '42100' },
      { name: 'PVC Round Sheathed 3 Core 1 sq mm', badge: '3 Core', spec: '32/.2 conductor | 13 A | pack 5', price: '11950' },
      { name: 'PVC Round Sheathed 3 Core 2.5 sq mm', badge: '3 Core', spec: '50/.25 conductor | 24 A | pack 4', price: '26750' },
      { name: 'PVC Round Sheathed 3 Core 6 sq mm', badge: '3 Core', spec: '84/.3 conductor | 38 A | drum packing', price: '60500' },
      { name: 'PVC Round Sheathed 4 Core 1 sq mm', badge: '4 Core', spec: '32/.2 conductor | 13 A | pack 5', price: '15510' },
      { name: 'PVC Round Sheathed 4 Core 2.5 sq mm', badge: '4 Core', spec: '50/.25 conductor | 24 A | pack 4', price: '36100' },
      { name: 'PVC Round Sheathed 4 Core 6 sq mm', badge: '4 Core', spec: '84/.3 conductor | 38 A | drum packing', price: '80400' }
    ]
  },
  {
    title: 'FRLS Flexible Single Core',
    desc: 'FRLS insulated single-core industrial flexible cables from Table 3.',
    unit: '/ 100 m',
    items: [
      { name: 'FRLS Flexible Single Core 0.5 sq mm', badge: '0.5 sq mm', spec: '16/.2 conductor | 5 A | pack 24', price: '2080' },
      { name: 'FRLS Flexible Single Core 0.75 sq mm', badge: '0.75 sq mm', spec: '24/.2 conductor | 8 A | pack 24', price: '2940' },
      { name: 'FRLS Flexible Single Core 1 sq mm', badge: '1 sq mm', spec: '32/.2 conductor | 13 A | pack 20', price: '3635' },
      { name: 'FRLS Flexible Single Core 1.5 sq mm', badge: '1.5 sq mm', spec: '30/.25 conductor | 17 A | pack 16', price: '5210' },
      { name: 'FRLS Flexible Single Core 2.5 sq mm', badge: '2.5 sq mm', spec: '50/.25 conductor | 24 A | pack 12', price: '8615' },
      { name: 'FRLS Flexible Single Core 6 sq mm', badge: '6 sq mm', spec: '84/.3 conductor | 38 A | pack 6', price: '20000' },
      { name: 'FRLS Flexible Single Core 16 sq mm', badge: '16 sq mm', spec: '126/.4 conductor | 70 A | pack 1', price: '54200' },
      { name: 'FRLS Flexible Single Core 25 sq mm', badge: '25 sq mm', spec: '196/.4 conductor | 88 A | pack 1', price: '84300' }
    ]
  },
  {
    title: 'FRLS Round Sheathed Multi Core',
    desc: 'FRLS multi-core flexible cables from Table 3, covering common 2-core to 6-core sizes.',
    unit: '/ 100 m',
    items: [
      { name: 'FRLS Round Sheathed 2 Core 1 sq mm', badge: '2 Core', spec: '32/.2 conductor | 13 A | pack 5', price: '8995' },
      { name: 'FRLS Round Sheathed 2 Core 2.5 sq mm', badge: '2 Core', spec: '50/.25 conductor | 24 A | pack 4', price: '20050' },
      { name: 'FRLS Round Sheathed 3 Core 1 sq mm', badge: '3 Core', spec: '32/.2 conductor | 13 A | pack 5', price: '12400' },
      { name: 'FRLS Round Sheathed 3 Core 2.5 sq mm', badge: '3 Core', spec: '50/.25 conductor | 24 A | pack 4', price: '27700' },
      { name: 'FRLS Round Sheathed 4 Core 1 sq mm', badge: '4 Core', spec: '32/.2 conductor | 13 A | pack 5', price: '15900' },
      { name: 'FRLS Round Sheathed 4 Core 2.5 sq mm', badge: '4 Core', spec: '50/.25 conductor | 24 A | pack 4', price: '37100' },
      { name: 'FRLS Round Sheathed 5 Core 1 sq mm', badge: '5 Core', spec: '32/.2 conductor | 13 A | pack 5', price: '21200' },
      { name: 'FRLS Round Sheathed 5 Core 2.5 sq mm', badge: '5 Core', spec: '50/.25 conductor | 24 A | pack 4', price: '46900' },
      { name: 'FRLS Round Sheathed 6 Core 1 sq mm', badge: '6 Core', spec: '32/.2 conductor | 13 A | pack 5', price: '25425' },
      { name: 'FRLS Round Sheathed 6 Core 2.5 sq mm', badge: '6 Core', spec: '50/.25 conductor | 24 A | pack 4', price: '56600' }
    ]
  },
  {
    title: 'FRLS Multi Core 7-24 Core',
    desc: 'Higher core-count FRLS industrial flexible cables from Table 4.',
    unit: '/ 100 m',
    items: [
      { name: 'FRLS Round Sheathed 7 Core 0.75 sq mm', badge: '7 Core', spec: '24/.2 conductor | 8 A | industrial flexible', price: '22225' },
      { name: 'FRLS Round Sheathed 10 Core 1 sq mm', badge: '10 Core', spec: '32/.2 conductor | 13 A | industrial flexible', price: '41200' },
      { name: 'FRLS Round Sheathed 12 Core 1.5 sq mm', badge: '12 Core', spec: '30/.25 conductor | 17 A | industrial flexible', price: '68300' },
      { name: 'FRLS Round Sheathed 14 Core 0.75 sq mm', badge: '14 Core', spec: '24/.2 conductor | 8 A | industrial flexible', price: '44500' },
      { name: 'FRLS Round Sheathed 19 Core 1 sq mm', badge: '19 Core', spec: '32/.2 conductor | 13 A | industrial flexible', price: '76500' },
      { name: 'FRLS Round Sheathed 24 Core 2.5 sq mm', badge: '24 Core', spec: '50/.25 conductor | 24 A | industrial flexible', price: '226300' }
    ]
  },
  {
    title: 'Solar Cables EN 50618',
    desc: 'Flexible tinned copper solar cable range from Table 5.',
    unit: '/ 100 m',
    items: [
      { name: 'Solar Cable EN 50618 2.5 sq mm', badge: '2.5 sq mm', spec: 'Flexible tinned copper | E-beam LSZH insulation and sheath', price: '11400' },
      { name: 'Solar Cable EN 50618 4 sq mm', badge: '4 sq mm', spec: 'Flexible tinned copper | E-beam LSZH insulation and sheath', price: '16400' },
      { name: 'Solar Cable EN 50618 6 sq mm', badge: '6 sq mm', spec: 'Flexible tinned copper | E-beam LSZH insulation and sheath', price: '23900' },
      { name: 'Solar Cable EN 50618 10 sq mm', badge: '10 sq mm', spec: 'Flexible tinned copper | E-beam LSZH insulation and sheath', price: '41200' },
      { name: 'Solar Cable EN 50618 16 sq mm', badge: '16 sq mm', spec: 'Flexible tinned copper | E-beam LSZH insulation and sheath', price: '66500' },
      { name: 'Solar Cable EN 50618 25 sq mm', badge: '25 sq mm', spec: 'Flexible tinned copper | E-beam LSZH insulation and sheath', price: '105600' }
    ]
  },
  {
    title: 'Solar Cables 120C UV Resistant',
    desc: 'Cross-linked zero-halogen low-smoke solar cable series from Table 5.',
    unit: '/ 100 m',
    items: [
      { name: 'Solar Cable XLPO LSZH 2.5 sq mm', badge: '2.5 sq mm', spec: 'Single-core multistrand | heat resistant up to 120C | UV resistant', price: '10725' },
      { name: 'Solar Cable XLPO LSZH 4 sq mm', badge: '4 sq mm', spec: 'Single-core multistrand | heat resistant up to 120C | UV resistant', price: '15400' },
      { name: 'Solar Cable XLPO LSZH 6 sq mm', badge: '6 sq mm', spec: 'Single-core multistrand | heat resistant up to 120C | UV resistant', price: '23000' }
    ]
  },
  {
    title: 'BMS Cables',
    desc: 'Shielded Building Management System cable range with overall aluminium mylar tape and drain wire.',
    unit: '/ 100 m',
    items: [
      { name: 'BMS Cable 2 Core', badge: '2 Core', spec: '0.5 sq mm Rs 8375 | 0.75 sq mm Rs 10850 | 1.0 sq mm Rs 13150 | 1.5 sq mm Rs 17150 | 2.5 sq mm Rs 26725', price: '8375 onwards' },
      { name: 'BMS Cable 4 Core', badge: '4 Core', spec: '0.5 sq mm Rs 12900 | 0.75 sq mm Rs 17300 | 1.0 sq mm Rs 22200 | 1.5 sq mm Rs 30900 | 2.5 sq mm Rs 46600', price: '12900 onwards' },
      { name: 'BMS Cable 6 Core', badge: '6 Core', spec: '0.5 sq mm Rs 18100 | 0.75 sq mm Rs 24400 | 1.0 sq mm Rs 30400 | 1.5 sq mm Rs 43100 | 2.5 sq mm Rs 70200', price: '18100 onwards' },
      { name: 'BMS Cable 8 Core', badge: '8 Core', spec: '0.5 sq mm Rs 22800 | 0.75 sq mm Rs 30700 | 1.0 sq mm Rs 39800 | 1.5 sq mm Rs 54400 | 2.5 sq mm Rs 93000', price: '22800 onwards' },
      { name: 'BMS Cable 12 Core', badge: '12 Core', spec: '0.5 sq mm Rs 32000 | 0.75 sq mm Rs 44700 | 1.0 sq mm Rs 57600 | 1.5 sq mm Rs 80200 | 2.5 sq mm Rs 140500', price: '32000 onwards' },
      { name: 'BMS Cable 24 Core', badge: '24 Core', spec: '0.5 sq mm Rs 59700 | 0.75 sq mm Rs 85900 | 1.0 sq mm Rs 109400 | 1.5 sq mm Rs 158300', price: '59700 onwards' }
    ]
  }
];

function renderPolycabProducts() {
  const root = document.getElementById('polycab-products-root');
  if (!root) return;

  root.innerHTML = polycabGroups.map(group => `
    <div class="subcat-block">
      <div class="subcat-heading">
        <h3>${group.title}</h3>
        <p>${group.desc}</p>
      </div>
      <div class="products-grid">
        ${group.items.map(item => `
          <a href="#" class="product-card" onclick="openModal('${item.name}'); return false;">
            <div class="product-img">&#128268;<span class="product-badge">${item.badge}</span></div>
            <div class="product-body">
              <div class="product-brand">Polycab</div>
              <div class="product-name">${item.name}</div>
              <div class="product-spec">${item.spec.replaceAll('|', '&middot;')}</div>
              <div class="product-footer">
                <div class="product-price">&#8377;${item.price} <span>${item.unit || group.unit || '/ unit'}</span></div>
                <button class="product-quote-btn" onclick="openModal('${item.name}'); event.stopPropagation();">Get Quote</button>
              </div>
            </div>
          </a>
        `).join('')}
      </div>
    </div>
  `).join('');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderPolycabProducts, { once: true });
} else {
  renderPolycabProducts();
}
