const state = {
  balance: 8500,
  escrowBalance: 3200,
  releasedAmount: 0,
  pendingReview: 2,
  user: null,
  transactions: [],
  complaints: [],
  currentRole: 'buyer',
  activeCategory: 'all',
  listings: [
    { title: 'Premium smart watch', price: 1200, category: 'physical', tag: 'Physical goods', note: 'Verified seller' },
    { title: 'Designer account access', price: 850, category: 'digital', tag: 'Accounts', note: 'Online writing account' },
    { title: 'Crypto wallet setup', price: 420, category: 'crypto', tag: 'Crypto', note: 'Secure wallet setup' },
    { title: 'Employee solutions package', price: 1600, category: 'service', tag: 'Services', note: 'Staffing and support' },
    { title: 'Gift cards & fullz', price: 380, category: 'service', tag: 'Services', note: 'Gift cards and fullz options' },
    { title: 'Designer keyboard set', price: 720, category: 'physical', tag: 'Physical goods', note: 'Premium gear' },
  ],
  escrowFeeWallet: 0,
  sellerTiers: [
    { name: 'Basic', price: 10, description: 'Urgent verified sellers' },
    { name: 'Gold', price: 50, description: 'Business verified sellers' },
    { name: 'Platinum', price: 100, description: 'Premium sellers' },
  ],
  orders: [
    {
      id: 1,
      title: 'Premium Smartwatch',
      amount: 1200,
      type: 'simple',
      status: 'Awaiting buyer confirmation',
      buyerConfirmed: false,
      sellerConfirmed: false,
    },
    {
      id: 2,
      title: 'Luxury Camera Kit',
      amount: 4200,
      type: 'complex',
      status: 'Pending manual review',
      buyerConfirmed: false,
      sellerConfirmed: false,
    },
  ],
};

const balanceValue = document.getElementById('balanceValue');
const escrowValue = document.getElementById('escrowValue');
const releasedValue = document.getElementById('releasedValue');
const pendingValue = document.getElementById('pendingValue');
const depositAmount = document.getElementById('depositAmount');
const depositFee = document.getElementById('depositFee');
const depositCredit = document.getElementById('depositCredit');
const withdrawAmount = document.getElementById('withdrawAmount');
const withdrawFee = document.getElementById('withdrawFee');
const withdrawPayout = document.getElementById('withdrawPayout');
const depositForm = document.getElementById('depositForm');
const withdrawForm = document.getElementById('withdrawForm');
const transferForm = document.getElementById('transferForm');
const ordersGrid = document.getElementById('ordersGrid');
const statusMessage = document.getElementById('statusMessage');
const depositMethod = document.getElementById('depositMethod');
const withdrawMethod = document.getElementById('withdrawMethod');
const depositDetails = document.getElementById('depositDetails');
const withdrawDetails = document.getElementById('withdrawDetails');
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const complaintForm = document.getElementById('complaintForm');
const complaintsList = document.getElementById('complaintsList');
const listingGrid = document.getElementById('listingGrid');
const sellerItemPanel = document.getElementById('sellerItemPanel');
const sellerItemForm = document.getElementById('sellerItemForm');
const sellerItemTitle = document.getElementById('sellerItemTitle');
const sellerItemCategory = document.getElementById('sellerItemCategory');
const sellerItemPrice = document.getElementById('sellerItemPrice');
const sellerItemDescription = document.getElementById('sellerItemDescription');
const escrowForm = document.getElementById('escrowForm');
const escrowDescription = document.getElementById('escrowDescription');
const escrowSeller = document.getElementById('escrowSeller');
const escrowAmount = document.getElementById('escrowAmount');
const escrowProof = document.getElementById('escrowProof');
const createEscrowButton = document.getElementById('createEscrowButton');
const dashboardGrid = document.getElementById('dashboardGrid');
const adminPanel = document.getElementById('adminPanel');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const logoutButton = document.getElementById('logoutButton');
const authStatus = document.getElementById('authStatus');
const loginRole = document.getElementById('loginRole');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const registerName = document.getElementById('registerName');
const registerRole = document.getElementById('registerRole');
const registerEmail = document.getElementById('registerEmail');
const registerPhone = document.getElementById('registerPhone');
const registerPassword = document.getElementById('registerPassword');
const signInLink = document.getElementById('signInLink');
const signUpLink = document.getElementById('signUpLink');
const dashboardLink = document.getElementById('dashboardLink');
const adminLink = document.getElementById('adminLink');
const mobileSignInLink = document.getElementById('mobileSignInLink');
const mobileDashboardLink = document.getElementById('mobileDashboardLink');
const mobileAdminLink = document.getElementById('mobileAdminLink');
const adminSection = document.getElementById('admin');
const transactionsList = document.getElementById('transactionsList');

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value);
}

function setStatus(text) {
  if (statusMessage) {
    statusMessage.textContent = text;
  }
  if (authStatus) {
    authStatus.textContent = text;
  }
}

function updateSummary() {
  if (balanceValue) balanceValue.textContent = formatCurrency(state.balance);
  if (escrowValue) escrowValue.textContent = formatCurrency(state.escrowBalance);
  if (releasedValue) releasedValue.textContent = formatCurrency(state.releasedAmount);
  if (pendingValue) pendingValue.textContent = state.pendingReview;
}

function renderOrders() {
  if (!ordersGrid) return;
  ordersGrid.innerHTML = '';

  state.orders.forEach((order) => {
    const card = document.createElement('article');
    card.className = 'order-card';

    const badgeText = order.type === 'simple' ? 'Simple' : 'Complex';
    card.innerHTML = `
      <div class="order-top">
        <h3>${order.title}</h3>
        <span class="pill">${badgeText}</span>
      </div>
      <p>${formatCurrency(order.amount)} • ${order.status}</p>
      <div class="order-actions">
        ${order.type === 'simple'
        ? `
            <button data-action="buyer-confirm" data-id="${order.id}">Buyer confirms delivery</button>
            <button class="secondary" data-action="seller-confirm" data-id="${order.id}">Seller confirms receipt</button>
          `
        : `
            <button data-action="manual-review" data-id="${order.id}">Request manual review</button>
            <button class="secondary" data-action="manual-approve" data-id="${order.id}">Approve release</button>
          `}
      </div>
    `;

    ordersGrid.appendChild(card);
  });
}

function renderListings() {
  if (!listingGrid) return;
  listingGrid.innerHTML = '';

  const categoryLabel = {
    physical: 'Physical goods',
    digital: 'Digital goods',
    crypto: 'Crypto',
    service: 'Services',
  };

  const filteredListings = state.listings.filter((listing) => {
    return state.activeCategory === 'all' || listing.category === state.activeCategory;
  });

  if (state.currentRole === 'seller') {
    sellerItemPanel?.classList.remove('hidden');
  } else {
    sellerItemPanel?.classList.add('hidden');
  }

  document.querySelectorAll('.role-tab').forEach((button) => {
    button.classList.toggle('active', button.dataset.role === state.currentRole);
  });
  document.querySelectorAll('.category-chip').forEach((button) => {
    button.classList.toggle('active', button.dataset.category === state.activeCategory);
  });

  if (!filteredListings.length) {
    const emptyState = document.createElement('div');
    emptyState.className = 'info-card marketplace-empty';
    emptyState.innerHTML = `
      <h3>No listings yet</h3>
      <p>There are no ${state.activeCategory === 'all' ? 'active' : state.activeCategory} offers in this view.</p>
    `;
    listingGrid.appendChild(emptyState);
    return;
  }

  filteredListings.forEach((listing) => {
    const card = document.createElement('article');
    card.className = 'listing-card';
    card.innerHTML = `
      <div class="listing-top">
        <h3>${listing.title}</h3>
        <span class="pill">${categoryLabel[listing.category] || listing.tag}</span>
      </div>
      <p>${listing.note}</p>
      <div class="listing-meta">
        <span>${formatCurrency(listing.price)}</span>
        <button class="button button-secondary" data-offer="${listing.title}">Make offer</button>
      </div>
    `;
    listingGrid.appendChild(card);
  });
}

function renderComplaints() {
  if (!complaintsList) return;
  complaintsList.innerHTML = '';

  state.complaints.forEach((complaint) => {
    const card = document.createElement('div');
    card.className = 'quote-card';
    card.innerHTML = `
      <p>${complaint.subject}</p>
      <strong>${formatCurrency(complaint.amount)}</strong>
      <p>Status: ${complaint.status}</p>
    `;
    complaintsList.appendChild(card);
  });
}

function renderTransactions() {
  if (!transactionsList) return;
  transactionsList.innerHTML = '';

  state.transactions.forEach((transaction) => {
    const item = document.createElement('div');
    item.className = 'quote-card';
    item.innerHTML = `
      <p>${transaction.type}</p>
      <strong>${formatCurrency(transaction.amount)}</strong>
      <p>${transaction.note}</p>
    `;
    transactionsList.appendChild(item);
  });
}

function renderDashboard() {
  if (!dashboardGrid) return;
  const role = state.user?.role || 'guest';

  const cards = [
    { title: 'Wallet balance', value: formatCurrency(state.balance), note: 'Available for deposits and withdrawals' },
    { title: 'Escrow held', value: formatCurrency(state.escrowBalance), note: 'Funds protected until release' },
    { title: 'Verification', value: role === 'admin' ? 'Admin verified' : 'KYC pending', note: 'Identity and business checks' },
  ];

  dashboardGrid.innerHTML = cards.map((card) => `
    <article class="info-card">
      <h3>${card.title}</h3>
      <p class="dashboard-value">${card.value}</p>
      <p>${card.note}</p>
    </article>
  `).join('');
}

function renderAdminPanel() {
  if (!adminPanel) return;
  adminPanel.innerHTML = `
    <article class="info-card">
      <h3>Escrow fee wallet</h3>
      <p>${formatCurrency(state.escrowFeeWallet)}</p>
    </article>
    <article class="info-card">
      <h3>Pending approvals</h3>
      <p>${state.pendingReview} orders awaiting review</p>
    </article>
    <article class="info-card">
      <h3>Revenue</h3>
      <p>${formatCurrency(state.releasedAmount + state.escrowBalance)}</p>
    </article>
    <article class="info-card">
      <h3>Admin controls</h3>
      <button id="releaseEscrowButton" class="button button-primary">Release escrow</button>
      <label>
        Add 30% fee to escrow wallet
        <input id="escrowFeeAmount" type="number" min="1" step="1" placeholder="Amount" />
      </label>
    </article>
  `;
  attachAdminRelease();
}

function updateDepositQuote() {
  const amount = Number(depositAmount.value) || 0;
  const fee = amount * 0.3;
  const credit = amount - fee;
  depositFee.textContent = formatCurrency(fee);
  depositCredit.textContent = formatCurrency(credit);
}

function updateWithdrawQuote() {
  const amount = Number(withdrawAmount.value) || 0;
  const fee = amount * 0.3;
  const payout = amount - fee;
  withdrawFee.textContent = formatCurrency(fee);
  withdrawPayout.textContent = formatCurrency(payout);
}

function updateDepositDetails() {
  const method = depositMethod.value;
  if (method === 'Bank') {
    depositDetails.innerHTML = `
      <label>
        Routing number
        <input type="text" name="routingNumber" placeholder="Enter RN" />
      </label>
      <label>
        Account number
        <input type="text" name="accountNumber" placeholder="Enter AN" />
      </label>
      <p>Manual bank funding is available for instant wallet credit with routing and account entry.</p>
    `;
  } else if (method === 'Visa' || method === 'Mastercard') {
    depositDetails.innerHTML = `
      <p>Instant card funding is enabled. Add funds and the wallet balance updates immediately.</p>
    `;
  } else {
    depositDetails.innerHTML = `
      <p>${method} deposits are supported. Send funds to the designated wallet and the funds will appear instantly.</p>
    `;
  }
}

function updateWithdrawDetails() {
  const method = withdrawMethod.value;
  if (method === 'USDT') {
    withdrawDetails.innerHTML = `
      <label>
        USDT wallet address
        <input type="text" name="usdtAddress" placeholder="Enter USDT address" />
      </label>
      <p>Withdrawals are processed to the wallet address you provide.</p>
    `;
  } else if (method === 'Mobile Money') {
    withdrawDetails.innerHTML = `
      <label>
        Mobile money number
        <input type="text" name="mobileNumber" placeholder="Enter mobile number" />
      </label>
      <p>Funds can be sent directly to supported mobile money wallets.</p>
    `;
  } else {
    withdrawDetails.innerHTML = `
      <label>
        Routing number
        <input type="text" name="routingNumber" placeholder="Enter RN" />
      </label>
      <label>
        Account number
        <input type="text" name="accountNumber" placeholder="Enter AN" />
      </label>
      <p>Direct deposit withdrawals can be sent using routing and account numbers.</p>
    `;
  }
}

function handleDeposit(event) {
  event.preventDefault();
  const amount = Number(depositAmount.value) || 0;
  const method = depositMethod.value;
  if (amount <= 0) {
    setStatus('Enter a valid funding amount.');
    return;
  }

  if (method === 'Bank') {
    const routing = depositForm.querySelector('input[name="routingNumber"]')?.value.trim();
    const account = depositForm.querySelector('input[name="accountNumber"]')?.value.trim();
    if (!routing || !account) {
      setStatus('Enter both routing and account numbers for bank funding.');
      return;
    }
  }

  const fee = amount * 0.3;
  const credit = amount - fee;
  state.balance += credit;
  state.escrowBalance += amount;
  state.transactions.unshift({ id: Date.now(), type: 'Deposit', amount: credit, note: `${method} funding` });
  updateSummary();
  renderTransactions();
  renderDashboard();
  setStatus(`Deposited ${formatCurrency(amount)} with a ${formatCurrency(fee)} platform fee. Wallet credit: ${formatCurrency(credit)}.`);
}

function handleWithdraw(event) {
  event.preventDefault();
  const amount = Number(withdrawAmount.value) || 0;
  const method = withdrawMethod.value;
  if (amount <= 0) {
    setStatus('Enter a valid withdrawal amount.');
    return;
  }

  if (amount > state.balance) {
    setStatus('Not enough available balance to process that withdrawal.');
    return;
  }

  if (method === 'USDT') {
    const address = withdrawForm.querySelector('input[name="usdtAddress"]')?.value.trim();
    if (!address) {
      setStatus('Enter a valid USDT wallet address before withdrawing.');
      return;
    }
  }

  if (method === 'Mobile Money') {
    const mobile = withdrawForm.querySelector('input[name="mobileNumber"]')?.value.trim();
    if (!mobile) {
      setStatus('Enter the mobile money number before withdrawing.');
      return;
    }
  }

  if (method === 'Direct Deposit') {
    const routing = withdrawForm.querySelector('input[name="routingNumber"]')?.value.trim();
    const account = withdrawForm.querySelector('input[name="accountNumber"]')?.value.trim();
    if (!routing || !account) {
      setStatus('Enter both routing and account numbers for direct deposit.');
      return;
    }
  }

  const fee = amount * 0.3;
  const payout = amount - fee;
  state.balance -= amount;
  state.releasedAmount += payout;
  state.transactions.unshift({ id: Date.now(), type: 'Withdrawal', amount: payout, note: `${method} payout` });
  updateSummary();
  renderTransactions();
  renderDashboard();
  setStatus(`Withdrawal requested for ${formatCurrency(amount)}. Service fee ${formatCurrency(fee)}. Net payout ${formatCurrency(payout)}.`);
}

function handleTransfer(event) {
  event.preventDefault();
  const amount = Number(document.getElementById('transferAmount').value) || 0;
  const recipient = document.getElementById('transferRecipient').value.trim();
  if (amount <= 0 || !recipient) {
    setStatus('Enter a valid transfer amount and recipient.');
    return;
  }
  if (amount > state.balance) {
    setStatus('Not enough balance for that transfer.');
    return;
  }
  state.balance -= amount;
  state.transactions.unshift({ id: Date.now(), type: 'Transfer', amount: amount, note: `To ${recipient}` });
  updateSummary();
  renderTransactions();
  renderDashboard();
  setStatus(`Transferred ${formatCurrency(amount)} to ${recipient}.`);
}

function handleOrderAction(event) {
  const button = event.target.closest('button[data-action]');
  if (!button) {
    return;
  }

  const id = Number(button.dataset.id);
  const action = button.dataset.action;
  const order = state.orders.find((item) => item.id === id);
  if (!order) {
    return;
  }

  if (order.type === 'simple') {
    if (action === 'buyer-confirm') {
      order.buyerConfirmed = true;
      order.status = 'Awaiting seller confirmation';
      setStatus(`Buyer confirmed delivery for ${order.title}. Waiting on seller confirmation.`);
    }

    if (action === 'seller-confirm') {
      order.sellerConfirmed = true;
      if (order.buyerConfirmed) {
        order.status = 'Released to seller';
        state.escrowBalance = Math.max(0, state.escrowBalance - order.amount);
        state.releasedAmount += order.amount;
        state.pendingReview = Math.max(0, state.pendingReview - 1);
        setStatus(`Escrow released for ${order.title}. Seller received ${formatCurrency(order.amount)}.`);
      } else {
        order.status = 'Waiting for buyer confirmation';
        setStatus(`Seller confirmed receipt for ${order.title}. Waiting on buyer confirmation.`);
      }
    }
  } else {
    if (action === 'manual-review') {
      order.status = 'Manual review pending';
      state.pendingReview += 1;
      setStatus(`Manual review requested for ${order.title}.`);
    }

    if (action === 'manual-approve') {
      order.status = 'Released to seller';
      state.escrowBalance = Math.max(0, state.escrowBalance - order.amount);
      state.releasedAmount += order.amount;
      state.pendingReview = Math.max(0, state.pendingReview - 1);
      setStatus(`Manual release approved for ${order.title}. Seller received ${formatCurrency(order.amount)}.`);
    }
  }

  updateSummary();
  renderOrders();
  renderAdminPanel();
  renderDashboard();
}

function setupTabs() {
  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((item) => item.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((panel) => panel.classList.remove('active'));
      tab.classList.add('active');
      const targetId = tab.dataset.target;
      document.getElementById(targetId).classList.add('active');
    });
  });
}

function setupMobileMenu() {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function updateAuthUI() {
  const isLoggedIn = Boolean(state.user);
  const isSeller = state.user?.role === 'seller';

  signInLink.classList.toggle('hidden', isLoggedIn);
  signUpLink.classList.toggle('hidden', isLoggedIn);
  dashboardLink.classList.toggle('hidden', !isLoggedIn);
  mobileSignInLink.classList.toggle('hidden', isLoggedIn);
  mobileDashboardLink.classList.toggle('hidden', !isLoggedIn);

  adminLink.classList.toggle('hidden', !isSeller);
  mobileAdminLink.classList.toggle('hidden', !isSeller);
  if (adminSection) {
    adminSection.classList.toggle('hidden', !isSeller);
  }

  if (!isLoggedIn) {
    authStatus.textContent = 'Sign in to access your wallet, marketplace offers, complaints, and seller tools.';
  }
}

function handleLogin(event) {
  event.preventDefault();
  const role = loginRole.value;
  const email = loginEmail.value.trim();
  const password = loginPassword.value;
  if (!email || !password) {
    setStatus('Enter your email and password to sign in.');
    return;
  }

  state.user = { role, email };
  setStatus(`Welcome back, ${email}. Your ${role} dashboard is ready.`);
  updateAuthUI();
  renderDashboard();
  renderAdminPanel();
}

function handleRegister(event) {
  event.preventDefault();
  if (!registerName.value.trim() || !registerEmail.value.trim() || !registerPhone.value.trim() || !registerPassword.value) {
    setStatus('Complete your registration details.');
    return;
  }
  const role = registerRole.value;
  const email = registerEmail.value.trim();
  state.user = { role, email };
  setStatus(`Account created for ${role}. You are now signed in as ${email}.`);
  updateAuthUI();
  renderDashboard();
  renderAdminPanel();
}

function handleLogout() {
  state.user = null;
  updateAuthUI();
  setStatus('You have been logged out.');
  renderDashboard();
  renderAdminPanel();
}

function handleComplaint(event) {
  event.preventDefault();
  const subject = document.getElementById('complaintSubject').value.trim();
  const amount = Number(document.getElementById('complaintAmount').value) || 0;
  const details = document.getElementById('complaintDetails').value.trim();
  if (!subject || !details || amount <= 0) {
    setStatus('Complete the complaint details before submitting.');
    return;
  }
  state.complaints.unshift({ id: Date.now(), subject, amount, status: 'Pending' });
  renderComplaints();
  renderAdminPanel();
  setStatus(`Complaint opened for ${formatCurrency(amount)}. Admin review is now pending.`);
}

function handleMarketplaceClick(event) {
  const button = event.target.closest('button[data-offer]');
  if (!button) return;
  setStatus(`Offer request prepared for ${button.dataset.offer}.`);
}

function setupMarketplaceControls() {
  document.querySelectorAll('.role-tab').forEach((button) => {
    button.addEventListener('click', () => {
      state.currentRole = button.dataset.role;
      renderListings();
    });
  });

  document.querySelectorAll('.category-chip').forEach((button) => {
    button.addEventListener('click', () => {
      state.activeCategory = button.dataset.category;
      renderListings();
    });
  });
}

function createEscrowTransaction() {
  const description = escrowDescription.value.trim();
  const seller = escrowSeller.value;
  const amount = Number(escrowAmount.value) || 0;
  const proof = escrowProof.value.trim();
  if (!description || !proof || amount <= 0) {
    setStatus('Complete the transaction description, amount, and proof before creating escrow.');
    return;
  }
  const newOrder = {
    id: Date.now(),
    title: description,
    amount,
    type: 'complex',
    status: `Pending proof for ${seller}`,
    buyerConfirmed: false,
    sellerConfirmed: false,
  };
  state.orders.unshift(newOrder);
  state.pendingReview += 1;
  state.escrowBalance += amount;
  updateSummary();
  renderOrders();
  renderAdminPanel();
  setStatus('Escrow transaction created. Review proof and release when ready.');
}

function handleReleaseEscrow() {
  const order = state.orders.find((o) => o.status.startsWith('Pending proof'));
  if (!order) {
    setStatus('No escrow transaction awaiting release.');
    return;
  }
  order.status = 'Released to seller';
  const fee = 0.3 * order.amount;
  state.escrowBalance = Math.max(0, state.escrowBalance - order.amount);
  state.escrowFeeWallet += fee;
  state.releasedAmount += order.amount - fee;
  state.pendingReview = Math.max(0, state.pendingReview - 1);
  updateSummary();
  renderOrders();
  renderAdminPanel();
  renderDashboard();
  setStatus('Escrow released and 30% fee deposited to admin wallet.');
}

function handleSellerItemSubmit(event) {
  event.preventDefault();
  const title = sellerItemTitle.value.trim();
  const category = sellerItemCategory.value;
  const price = Number(sellerItemPrice.value) || 0;
  const description = sellerItemDescription.value.trim();

  if (!title || !price || !description) {
    setStatus('Complete the item title, price, and description before listing.');
    return;
  }

  state.listings.unshift({
    title,
    price,
    category,
    tag: category === 'physical' ? 'Physical goods' : category === 'digital' ? 'Digital goods' : category === 'crypto' ? 'Crypto' : 'Services',
    note: description,
  });

  sellerItemForm.reset();
  state.activeCategory = category;
  renderListings();
  setStatus(`${title} has been added to the marketplace.`);
}

setupTabs();
setupMarketplaceControls();
setupMobileMenu();
updateAuthUI();
updateDepositQuote();
updateWithdrawQuote();
updateDepositDetails();
updateWithdrawDetails();
updateSummary();
renderOrders();
renderListings();
renderComplaints();
renderTransactions();
renderDashboard();
renderAdminPanel();

createEscrowButton?.addEventListener('click', createEscrowTransaction);

function attachAdminRelease() {
  const releaseButton = document.getElementById('releaseEscrowButton');
  if (releaseButton) {
    releaseButton.removeEventListener('click', handleReleaseEscrow);
    releaseButton.addEventListener('click', handleReleaseEscrow);
  }
}

attachAdminRelease();

depositAmount.addEventListener('input', updateDepositQuote);
depositMethod.addEventListener('change', updateDepositDetails);
depositForm.addEventListener('submit', handleDeposit);
withdrawAmount.addEventListener('input', updateWithdrawQuote);
withdrawMethod.addEventListener('change', updateWithdrawDetails);
withdrawForm.addEventListener('submit', handleWithdraw);
transferForm.addEventListener('submit', handleTransfer);
ordersGrid.addEventListener('click', handleOrderAction);
complaintForm.addEventListener('submit', handleComplaint);
listingGrid.addEventListener('click', handleMarketplaceClick);
sellerItemForm.addEventListener('submit', handleSellerItemSubmit);
loginForm.addEventListener('submit', handleLogin);
registerForm.addEventListener('submit', handleRegister);
logoutButton.addEventListener('click', handleLogout);
