document.addEventListener('DOMContentLoaded', () => {
    // --- UI Logic (Tabs & Toasts) ---
    const tabs = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab).classList.add('active');
        });
    });

    const showToast = (message, type = 'success') => {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast show ${type}`;
        setTimeout(() => toast.className = 'toast', 3500);
    };

    // --- State & API Integration ---
    let token = localStorage.getItem('api_token') || null;

    const tokenDisplay = document.getElementById('tokenDisplay');
    const bearerTokenInput = document.getElementById('bearerToken');
    const adminForms = document.getElementById('adminForms');

    const checkAuthStatus = () => {
        if (token) {
            tokenDisplay.classList.remove('hidden');
            bearerTokenInput.value = token;
            adminForms.classList.remove('hidden');
        } else {
            tokenDisplay.classList.add('hidden');
            adminForms.classList.add('hidden');
        }
    };
    checkAuthStatus();

    // 1. Registro
    document.getElementById('registerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = {
            firstname: document.getElementById('regFirstname').value,
            surname: document.getElementById('regSurname').value,
            email: document.getElementById('regEmail').value,
            password: document.getElementById('regPassword').value,
            confirmPassword: document.getElementById('regConfirm').value,
        };

        try {
            const res = await fetch('/v1/user', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();

            if (res.ok) {
                showToast('Conta criada com sucesso! Faça login.');
                tabs[0].click(); // Go to login
            } else {
                showToast(data.message || 'Erro ao criar conta', 'error');
            }
        } catch (error) {
            showToast('Erro de comunicação com servidor.', 'error');
        }
    });

    // 2. Login
    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        try {
            const res = await fetch('/v1/user/token', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();

            if (res.ok) {
                token = data.token;
                localStorage.setItem('api_token', token);
                checkAuthStatus();
                showToast('Login realizado com sucesso!');
            } else {
                showToast(data.message || 'E-mail ou senha incorretos', 'error');
            }
        } catch (error) {
            showToast('Erro de conexão.', 'error');
        }
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', () => {
        token = null;
        localStorage.removeItem('api_token');
        checkAuthStatus();
        showToast('Você saiu.');
    });

    // 3. Listar Produtos
    const resultsContainer = document.getElementById('resultsContainer');
    document.getElementById('btnLoadProducts').addEventListener('click', async () => {
        resultsContainer.innerHTML = '<div class="placeholder">Carregando produtos...</div>';
        try {
            const res = await fetch('/v1/product/search');
            const result = await res.json();
            
            if (result.data && result.data.length > 0) {
                resultsContainer.innerHTML = result.data.map(product => `
                    <div class="item-card">
                        <h3>🛍️ ${product.name}</h3>
                        <div class="price">R$ ${product.price_with_discount} <span style="text-decoration:line-through; color:var(--text-muted); font-size:0.8rem">R$ ${product.price}</span></div>
                        <p style="margin-top:0.5rem">${product.description || 'Sem descrição.'}</p>
                        <pre>ID: ${product.id} | Slug: ${product.slug} | Categorias: [${product.category_ids.join(', ')}]</pre>
                    </div>
                `).join('');
            } else {
                resultsContainer.innerHTML = '<div class="placeholder">Nenhum produto encontrado na loja.</div>';
            }
        } catch (error) {
            resultsContainer.innerHTML = '<div class="placeholder" style="color:var(--danger)">Erro ao buscar produtos.</div>';
        }
    });

    // 4. Listar Categorias
    document.getElementById('btnLoadCategories').addEventListener('click', async () => {
        resultsContainer.innerHTML = '<div class="placeholder">Carregando categorias...</div>';
        try {
            const res = await fetch('/v1/category/search');
            const result = await res.json();
            
            if (result.data && result.data.length > 0) {
                resultsContainer.innerHTML = result.data.map(cat => `
                    <div class="item-card">
                        <h3>🏷️ ${cat.name}</h3>
                        <pre>ID: ${cat.id} | Slug: ${cat.slug} | Menu: ${cat.use_in_menu}</pre>
                    </div>
                `).join('');
            } else {
                resultsContainer.innerHTML = '<div class="placeholder">Nenhuma categoria encontrada.</div>';
            }
        } catch (error) {
            resultsContainer.innerHTML = '<div class="placeholder" style="color:var(--danger)">Erro ao buscar categorias.</div>';
        }
    });

    // 5. Cadastrar Categoria via Form
    document.getElementById('formCategory').addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!token) return;
        
        const name = document.getElementById('catName').value;
        const useInMenu = document.getElementById('catMenu').checked;
        const slug = name.toLowerCase().replace(/ /g, '-');

        try {
            const res = await fetch('/v1/category', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ name, slug, use_in_menu: useInMenu })
            });
            
            if (res.ok) {
                showToast('Categoria criada com sucesso!');
                document.getElementById('formCategory').reset();
                document.getElementById('btnLoadCategories').click();
            } else {
                const err = await res.json();
                showToast(err.message || 'Erro ao criar categoria', 'error');
            }
        } catch (error) {
            showToast('Falha na conexão', 'error');
        }
    });

    // 6. Cadastrar Produto via Form
    document.getElementById('formProduct').addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!token) return;
        
        const name = document.getElementById('prodName').value;
        const desc = document.getElementById('prodDesc').value;
        const price = parseFloat(document.getElementById('prodPrice').value);
        const priceDiscount = parseFloat(document.getElementById('prodPriceDiscount').value);
        const stock = parseInt(document.getElementById('prodStock').value) || 0;
        
        const rawCats = document.getElementById('prodCats').value;
        const category_ids = rawCats ? rawCats.split(',').map(c => parseInt(c.trim())).filter(c => !isNaN(c)) : [];

        const payload = {
            name, 
            description: desc,
            slug: name.toLowerCase().replace(/ /g, '-'), 
            price,
            price_with_discount: priceDiscount,
            stock,
            category_ids
        };

        try {
            const res = await fetch('/v1/product', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify(payload)
            });
            
            if (res.ok) {
                showToast('Produto criado com sucesso!');
                document.getElementById('formProduct').reset();
                document.getElementById('btnLoadProducts').click();
            } else {
                const err = await res.json();
                showToast(err.message || 'Erro ao criar produto', 'error');
            }
        } catch (error) {
            showToast('Falha na conexão', 'error');
        }
    });
});
