// Redirect to login page if no user is logged in
if (!localStorage.getItem('insurepro_current_user')) {
  window.location.href = 'login.html';
}
const STORAGE_KEY = 'insurance_mgmt_system_v1';

const initialData = {
  policies: [
    { id: 'POL-1001', customer: 'Aarav Sharma', type: 'Life Insurance', coverage: 500000, premium: 1200, status: 'Active', expiryDate: '2027-05-15', agentId: 'AGT-01' },
    { id: 'POL-1002', customer: 'Priya Patel', type: 'Health Insurance', coverage: 100000, premium: 650, status: 'Active', expiryDate: '2027-01-20', agentId: 'AGT-02' },
    { id: 'POL-1003', customer: 'Rohan Verma', type: 'Auto Insurance', coverage: 35000, premium: 420, status: 'Expired', expiryDate: '2026-11-10', agentId: 'AGT-01' }
  ],
  claims: [
    { id: 'CLM-501', policyId: 'POL-1002', customer: 'Priya Patel', amount: 4500, reason: 'Hospitalization', status: 'Under Review', date: '2026-12-18' }
  ],
  customers: [
    { id: 'CUST-01', name: 'Aarav Sharma', email: 'aarav@example.com', phone: '9876543210', age: 34 },
    { id: 'CUST-02', name: 'Priya Patel', email: 'priya@example.com', phone: '9876543211', age: 29 }
  ],
  agents: [
    { id: 'AGT-01', name: 'Vikram Singh', region: 'South Zone', commissionRate: 0.10 },
    { id: 'AGT-02', name: 'Sneha Nair', region: 'West Zone', commissionRate: 0.12 }
  ]
};

let state = loadState();

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(initialData));
  } catch (e) {
    return JSON.parse(JSON.stringify(initialData));
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderAll();
}

document.addEventListener('DOMContentLoaded', () => {
  cleanSidebar();
  renderTopbarUser();
  setupForms();
  renderAll();
});

// Automatically removes Login / Register from the sidebar on every page
function cleanSidebar() {
  document.querySelectorAll('.sidebar nav a').forEach(link => {
    if (link.getAttribute('href') === 'login.html' || link.textContent.includes('Login')) {
      link.remove();
    }
  });
}
// Dynamically injects the logged-in user's name, role, and Logout button into every topbar
function renderTopbarUser() {
  const isDark = localStorage.getItem('insurepro_dark_mode') === 'true';
  document.body.classList.toggle('dark-mode', isDark);

  const topbar = document.querySelector('.topbar');
  if (!topbar) return;

  const savedUser = JSON.parse(localStorage.getItem('insurepro_current_user') || 'null');
  const displayName = savedUser ? savedUser.fullName : 'Admin User';
  const displayRole = savedUser ? savedUser.role : 'Admin';

  let userBox = topbar.querySelector('.user-info');
  if (!userBox) {
    userBox = document.createElement('div');
    userBox.className = 'user-info';
    topbar.appendChild(userBox);
  }

  userBox.innerHTML = `
    <button type="button" id="themeToggleBtn" class="theme-toggle-btn" onclick="toggleDarkMode()">
      ${isDark ? '☀️ Light' : '🌙 Dark'}
    </button>
    <span style="font-weight: 600; color: var(--text-dark);">${displayName}</span>
    <span class="badge" style="margin: 0 0.5rem;">${displayRole}</span>
    <a href="login.html" onclick="logoutUser(event)" style="color: #EF4444; font-weight: 600;">Logout</a>
  `;
}

window.toggleDarkMode = function() {
  const isDark = document.body.classList.toggle('dark-mode');
  localStorage.setItem('insurepro_dark_mode', isDark);

  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.textContent = isDark ? '☀️ Light' : '🌙 Dark';
  }
};

window.logoutUser = function(e) {
  if (e) e.preventDefault();
  localStorage.removeItem('insurepro_current_user');
  window.location.href = 'login.html';
};

function setupForms() {
  // 1. Add Policy Form
  const policyForm = document.getElementById('policyForm');
  if (policyForm) {
    policyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(policyForm);
      state.policies.unshift({
        id: 'POL-' + Math.floor(1000 + Math.random() * 9000),
        customer: fd.get('customer'),
        type: fd.get('type'),
        coverage: Number(fd.get('coverage')),
        premium: Number(fd.get('premium')),
        status: fd.get('status') || 'Active',
        expiryDate: fd.get('expiryDate'),
        agentId: 'AGT-01'
      });
      policyForm.reset();
      saveState();
    });
  }

  // 2. Add Claim Form
  const claimForm = document.getElementById('claimForm');
  if (claimForm) {
    claimForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(claimForm);
      state.claims.unshift({
        id: 'CLM-' + Math.floor(100 + Math.random() * 900),
        policyId: fd.get('policyId'),
        customer: fd.get('customer'),
        amount: Number(fd.get('amount')),
        reason: fd.get('reason'),
        status: 'Filed',
        date: new Date().toISOString().split('T')[0]
      });
      claimForm.reset();
      saveState();
    });
  }

  // 3. Add Customer Form
  const customerForm = document.getElementById('customerForm');
  if (customerForm) {
    customerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(customerForm);
      state.customers.unshift({
        id: 'CUST-' + Math.floor(10 + Math.random() * 90),
        name: fd.get('name'),
        email: fd.get('email'),
        phone: fd.get('phone'),
        age: Number(fd.get('age'))
      });
      customerForm.reset();
      saveState();
    });
  }

  // 4. Add Agent Form
  const agentForm = document.getElementById('agentForm');
  if (agentForm) {
    agentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(agentForm);
      state.agents.unshift({
        id: 'AGT-' + Math.floor(10 + Math.random() * 90),
        name: fd.get('name'),
        region: fd.get('region'),
        commissionRate: Number(fd.get('commissionRate')) / 100
      });
      agentForm.reset();
      saveState();
    });
  }

  // 5. Premium Calculator Form
  const calcForm = document.getElementById('premiumCalcForm');
  if (calcForm) {
    calcForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(calcForm);
      const baseRates = {
        'Life Insurance': 0.002,
        'Health Insurance': 0.005,
        'Auto Insurance': 0.012,
        'Home Insurance': 0.003,
        'Travel Insurance': 0.015
      };
      let rate = baseRates[fd.get('type')] || 0.005;
      const age = Number(fd.get('age'));
      if (age > 45) rate *= 1.25;
      if (age > 60) rate *= 1.5;
      if (fd.get('risk') === 'high') rate *= 1.3;

      const result = Math.round(Number(fd.get('coverage')) * rate);
      setText('calculatedPremiumResult', '₹' + result.toLocaleString() + ' / year');
    });
  }
}

window.renewPolicy = function(policyId) {
  const policy = state.policies.find(p => p.id === policyId);
  if (policy) {
    const nextYear = new Date();
    nextYear.setFullYear(nextYear.getFullYear() + 1);
    policy.expiryDate = nextYear.toISOString().split('T')[0];
    policy.status = 'Renewed';
    saveState();
  }
};

window.deletePolicy = function(policyId) {
  state.policies = state.policies.filter(p => p.id !== policyId);
  saveState();
};

window.updateClaimStatus = function(claimId, newStatus) {
  const claim = state.claims.find(c => c.id === claimId);
  if (claim) {
    claim.status = newStatus;
    saveState();
  }
};

window.exportCSVReport = function() {
  const headers = ['Policy ID,Customer,Type,Coverage,Premium,Status,Expiry Date'];
  const rows = state.policies.map(p =>
    `${p.id},"${p.customer}",${p.type},${p.coverage},${p.premium},${p.status},${p.expiryDate}`
  );
  const blob = new Blob([headers.concat(rows).join('\n')], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'insurance_policies_report.csv';
  a.click();
};

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function renderAll() {
  const activePolicies = state.policies.filter(p => p.status === 'Active' || p.status === 'Renewed').length;
  const pendingClaims = state.claims.filter(c => c.status === 'Filed' || c.status === 'Under Review').length;
  const totalRevenue = state.policies.reduce((sum, p) => sum + p.premium, 0);

  setText('dashTotalPolicies', state.policies.length);
  setText('dashActivePolicies', activePolicies);
  setText('dashPendingClaims', pendingClaims);
  setText('dashTotalRevenue', '₹' + totalRevenue.toLocaleString());

  const policiesTbody = document.getElementById('policiesTableBody');
  if (policiesTbody) {
    policiesTbody.innerHTML = state.policies.map(p => `
      <tr>
        <td><strong>${p.id}</strong></td>
        <td>${p.customer}</td>
        <td>${p.type}</td>
        <td>₹${p.coverage.toLocaleString()}</td>
        <td>₹${p.premium.toLocaleString()}</td>
        <td><span class="badge">${p.status}</span></td>
        <td>${p.expiryDate}</td>
        <td>
          <button onclick="renewPolicy('${p.id}')">Renew</button>
          <button onclick="deletePolicy('${p.id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  }

  const claimsTbody = document.getElementById('claimsTableBody');
  if (claimsTbody) {
    claimsTbody.innerHTML = state.claims.map(c => `
      <tr>
        <td><strong>${c.id}</strong></td>
        <td>${c.policyId}</td>
        <td>${c.customer}</td>
        <td>₹${c.amount.toLocaleString()}</td>
        <td>${c.reason}</td>
        <td><span class="badge">${c.status}</span></td>
        <td>
          <button onclick="updateClaimStatus('${c.id}', 'Approved')">Approve</button>
          <button onclick="updateClaimStatus('${c.id}', 'Settled')">Settle</button>
          <button onclick="updateClaimStatus('${c.id}', 'Rejected')">Reject</button>
        </td>
      </tr>
    `).join('');
  }

  const customersTbody = document.getElementById('customersTableBody');
  if (customersTbody) {
    customersTbody.innerHTML = state.customers.map(c => `
      <tr>
        <td><strong>${c.id}</strong></td>
        <td>${c.name}</td>
        <td>${c.email}</td>
        <td>${c.phone}</td>
        <td>${c.age}</td>
      </tr>
    `).join('');
  }

  const agentsTbody = document.getElementById('agentsTableBody');
  if (agentsTbody) {
    agentsTbody.innerHTML = state.agents.map(a => {
      const earned = state.policies
        .filter(p => p.agentId === a.id)
        .reduce((sum, p) => sum + p.premium * a.commissionRate, 0);
      return `
        <tr>
          <td><strong>${a.id}</strong></td>
          <td>${a.name}</td>
          <td>${a.region}</td>
          <td>${(a.commissionRate * 100).toFixed(0)}%</td>
          <td>₹${earned.toFixed(2)}</td>
        </tr>
      `;
    }).join('');
  }

  const renewalsTbody = document.getElementById('renewalsTableBody');
  if (renewalsTbody) {
    renewalsTbody.innerHTML = state.policies.map(p => `
      <tr>
        <td><strong>${p.id}</strong></td>
        <td>${p.customer}</td>
        <td>${p.type}</td>
        <td>${p.expiryDate}</td>
        <td>${p.status}</td>
        <td><button onclick="renewPolicy('${p.id}')">Renew Now (+1 Yr)</button></td>
      </tr>
    `).join('');
  }
}
