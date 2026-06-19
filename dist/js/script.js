
// 1. Pegar os elementos da tela pelos IDs
const btnEye = document.getElementById('btn-toggle-eye');
const iconOpen = document.getElementById('eye-open-icon');
const iconClosed = document.getElementById('eye-closed-icon');

const txtSaldo = document.getElementById('txt-saldo');
const txtRecebimentos = document.getElementById('txt-recebimentos');
const txtGastos = document.getElementById('txt-gastos');

const navDashboardBtns = document.querySelectorAll('#nav-dashboard, #mobile-nav-dashboard');
const navRecebimentosBtns = document.querySelectorAll('#nav-recebimentos, #mobile-nav-recebimentos');
const navGastosBtns = document.querySelectorAll('#nav-gastos, #mobile-nav-gastos');
const navHistoricoBtns = document.querySelectorAll('#nav-historico, #mobile-nav-historico');

// Seleciona as páginas
const pageDashboard = document.getElementById('page-dashboard');
const pageRecebimentos = document.getElementById('page-recebimentos');
const pageGastos = document.getElementById('page-gastos');
const pageHistorico = document.getElementById('page-historico');

// 2. Guardar os valores reais em variáveis
const valoresReais = {
    saldo: "R$ 5.432,50",
    recebimentos: "R$ 8.500,00",
    gastos: "R$ 3.067,50"
};

// Estado inicial: os valores estão visíveis
let valoresEscondidos = false;

// 3. Escutar o clique no botão do olho
btnEye.addEventListener('click', () => {
    // Inverte o estado (se estava visível vira escondido, e vice-versa)
    valoresEscondidos = !valoresEscondidos;

    if (valoresEscondidos) {
    // Substitui os textos por bolinhas
    txtSaldo.textContent = "••••••••";
    txtRecebimentos.textContent = "••••••••";
    txtGastos.textContent = "••••••••";

    // Alterna os ícones usando a classe 'hidden' do Tailwind
    iconOpen.classList.add('hidden');
    iconClosed.classList.remove('hidden');
    } else {
    // Devolve os valores originais
    txtSaldo.textContent = valoresReais.saldo;
    txtRecebimentos.textContent = valoresReais.recebimentos;
    txtGastos.textContent = valoresReais.gastos;

    // Alterna os ícones de volta
    iconOpen.classList.remove('hidden');
    iconClosed.classList.add('hidden');
    }
});

// === LÓGICA DE TRANSIÇÃO DE PÁGINAS (SPA) ===
    
// Pegar referências das páginas e dos botões do menu


// === SISTEMA DE NAVEGAÇÃO SPA CENTRALIZADO ===





// Função central que esconde todas as telas e limpa o visual ativo de todos os botões
function resetarNavegacao() {
    // Ocultar todas as Divs de página
    pageDashboard.classList.add('hidden');
    pageRecebimentos.classList.add('hidden');
    pageGastos.classList.add('hidden');
    pageHistorico.classList.add('hidden');

    // Resetar botões do Dashboard para o padrão inativo
    navDashboardBtns.forEach(btn => {
    btn.classList.remove('bg-blue-600', 'text-white', 'hover:bg-blue-700');
    btn.classList.add('bg-gray-100/80', 'text-gray-500', 'hover:bg-gray-200');
    });

    // Resetar botões de Recebimentos para o padrão inativo
    navRecebimentosBtns.forEach(btn => {
    btn.classList.remove('bg-green-600', 'text-white', 'hover:bg-green-700');
    btn.classList.add('bg-gray-100/80', 'text-gray-500', 'hover:bg-gray-200');
    });

    // Resetar botões de Gastos para o padrão inativo
    navGastosBtns.forEach(btn => {
    btn.classList.remove('bg-orange-600', 'text-white', 'hover:bg-orange-700');
    btn.classList.add('bg-gray-100/80', 'text-gray-500', 'hover:bg-gray-200');
    });

    // Resetar botões de Histórico para o padrão inativo
    navHistoricoBtns.forEach(btn => {
    btn.classList.remove('bg-blue-600', 'text-white', 'hover:bg-blue-700');
    btn.classList.add('bg-gray-100/80', 'text-gray-500', 'hover:bg-gray-200');
    });
}

// Ativar cliques para o Dashboard (Aplica o evento em todos os botões encontrados)
navDashboardBtns.forEach(btnClick => {
    btnClick.addEventListener('click', () => {
    resetarNavegacao();
    pageDashboard.classList.remove('hidden');
    navDashboardBtns.forEach(btn => {
        btn.classList.remove('bg-gray-100/80', 'text-gray-500', 'hover:bg-gray-200');
        btn.classList.add('bg-blue-600', 'text-white', 'hover:bg-blue-700');
    });
    });
});

// Ativar cliques para Recebimentos
navRecebimentosBtns.forEach(btnClick => {
    btnClick.addEventListener('click', () => {
    resetarNavegacao();
    pageRecebimentos.classList.remove('hidden');
    navRecebimentosBtns.forEach(btn => {
        btn.classList.remove('bg-gray-100/80', 'text-gray-500', 'hover:bg-gray-200');
        btn.classList.add('bg-green-600', 'text-white', 'hover:bg-green-700');
    });
    });
});

// Ativar cliques para Gastos
navGastosBtns.forEach(btnClick => {
    btnClick.addEventListener('click', () => {
    resetarNavegacao();
    pageGastos.classList.remove('hidden');
    navGastosBtns.forEach(btn => {
        btn.classList.remove('bg-gray-100/80', 'text-gray-500', 'hover:bg-gray-200');
        btn.classList.add('bg-orange-600', 'text-white', 'hover:bg-orange-700');
    });
    });
});

// Ativar cliques para Histórico
navHistoricoBtns.forEach(btnClick => {
    btnClick.addEventListener('click', () => {
    resetarNavegacao();
    pageHistorico.classList.remove('hidden');
    navHistoricoBtns.forEach(btn => {
        btn.classList.remove('bg-gray-100/80', 'text-gray-500', 'hover:bg-gray-200');
        btn.classList.add('bg-blue-600', 'text-white', 'hover:bg-blue-700');
    });
    });
});

// === LÓGICA DE SELEÇÃO DA CATEGORIA DE GASTOS ===
const expenseCategoryGroup = document.getElementById('expense-category-group');
const expenseButtons = expenseCategoryGroup.querySelectorAll('button');

expenseButtons.forEach(button => {
    button.addEventListener('click', () => {
    // Reseta todos os 8 botões para cinza inativo
    expenseButtons.forEach(btn => {
        btn.classList.remove('border-2', 'border-orange-500', 'bg-orange-50/40');
        btn.classList.add('border', 'border-slate-200', 'hover:border-slate-300');


// === LÓGICA DE SELEÇÃO DO TIPO DE RECEBIMENTO ===
        
        const textSpan = btn.querySelector('span:last-child');
        textSpan.classList.remove('font-bold', 'text-slate-700');
        textSpan.classList.add('font-medium', 'text-slate-600');
    });

    // Aplica o visual ativo laranja no item clicado
    button.classList.remove('border', 'border-slate-200', 'hover:border-slate-300');
    button.classList.add('border-2', 'border-orange-500', 'bg-orange-50/40');
    
    const activeTextSpan = button.querySelector('span:last-child');
    activeTextSpan.classList.remove('font-medium', 'text-slate-600');
    activeTextSpan.classList.add('font-bold', 'text-slate-700');
    });
});
// 1. Seleciona todos os botões de dentro do grupo de categorias

// 2. Passa por cada botão adicionando o evento de clique
buttons.forEach(button => {
    button.addEventListener('click', () => {
    
    // Passo A: Resetar TODOS os botões para o estado visual inativo
    buttons.forEach(btn => {
        // Volta a borda cinza padrão e remove o fundo verde claro
        btn.classList.remove('border-2', 'border-green-500', 'bg-green-50/40');
        btn.classList.add('border', 'border-slate-200', 'hover:border-slate-300');
        
        // Reseta o texto interno (segundo span) para a cor e peso padrão
        const textSpan = btn.querySelector('span:last-child');
        textSpan.classList.remove('font-bold', 'text-slate-700');
        textSpan.classList.add('font-medium', 'text-slate-600');
    });

    // Passo B: Aplicar o estado visual ativo APENAS no botão que foi clicado
    button.classList.remove('border', 'border-slate-200', 'hover:border-slate-300');
    button.classList.add('border-2', 'border-green-500', 'bg-green-50/40');
    
    // Deixa o texto do botão clicado em negrito e mais escuro
    const activeTextSpan = button.querySelector('span:last-child');
    activeTextSpan.classList.remove('font-medium', 'text-slate-600');
    activeTextSpan.classList.add('font-bold', 'text-slate-700');
    
    });
});
  