// Estado de la aplicación
const state = {
    ingredients: [],
    margin: 40 // Porcentaje inicial
};

// Referencias al DOM
const form = document.getElementById('ingredient-form');
const marginInput = document.getElementById('margin');
const marginRange = document.getElementById('margin-range');
const ingredientsList = document.getElementById('ingredients-list');
const emptyState = document.getElementById('empty-state');
const table = document.getElementById('ingredients-table');

// Referencias de Resultados
const totalCostEl = document.getElementById('total-cost');
const expectedProfitEl = document.getElementById('expected-profit');
const finalPriceEl = document.getElementById('final-price');

// Formateador de moneda (Pesos chilenos / genérico)
const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP',
        maximumFractionDigits: 0
    }).format(value);
};

// Manejador del formulario
form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Obtener valores
    const name = document.getElementById('name').value;
    const price = parseFloat(document.getElementById('price').value);
    const totalQty = parseFloat(document.getElementById('total-qty').value);
    const usedQty = parseFloat(document.getElementById('used-qty').value);

    // Calcular el costo exacto por regla de tres
    const calculatedCost = (price / totalQty) * usedQty;

    // Crear objeto ingrediente
    const newIngredient = {
        id: Date.now().toString(), // ID único simple
        name,
        calculatedCost
    };

    // Actualizar estado y renderizar
    state.ingredients.push(newIngredient);
    form.reset();
    document.getElementById('name').focus();
    render();
});

// Actualizar margen desde input numérico
marginInput.addEventListener('input', (e) => {
    let value = parseFloat(e.target.value) || 0;
    state.margin = value;
    marginRange.value = value;
    updateSummary();
});

// Actualizar margen desde el slider
marginRange.addEventListener('input', (e) => {
    let value = parseFloat(e.target.value) || 0;
    state.margin = value;
    marginInput.value = value;
    updateSummary();
});

// Eliminar ingrediente
const removeIngredient = (id) => {
    state.ingredients = state.ingredients.filter(ing => ing.id !== id);
    render();
};

// Renderizar la tabla
const render = () => {
    // Manejo del estado vacío
    if (state.ingredients.length === 0) {
        emptyState.style.display = 'flex';
        table.style.display = 'none';
    } else {
        emptyState.style.display = 'none';
        table.style.display = 'table';
    }

    // Limpiar tabla
    ingredientsList.innerHTML = '';

    // Llenar tabla
    state.ingredients.forEach(ing => {
        const tr = document.createElement('tr');
        tr.className = 'animate-in';
        
        tr.innerHTML = `
            <td>${ing.name}</td>
            <td>${formatCurrency(ing.calculatedCost)}</td>
            <td class="text-right">
                <button class="btn-delete" onclick="removeIngredient('${ing.id}')" title="Eliminar">
                    <i class="ph ph-trash"></i> Eliminar
                </button>
            </td>
        `;
        ingredientsList.appendChild(tr);
    });

    updateSummary();
};

// Calcular y actualizar resumen financiero
const updateSummary = () => {
    // Sumar todos los costos
    const totalCost = state.ingredients.reduce((acc, current) => acc + current.calculatedCost, 0);
    
    // Calcular ganancia y precio final
    const profitAmount = totalCost * (state.margin / 100);
    const finalPrice = totalCost + profitAmount;

    // Actualizar DOM
    totalCostEl.textContent = formatCurrency(totalCost);
    expectedProfitEl.textContent = formatCurrency(profitAmount);
    finalPriceEl.textContent = formatCurrency(finalPrice);
};

// Inicialización de la vista
render();