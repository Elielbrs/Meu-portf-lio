// =============================================
// Loading Screen - Game Style
// =============================================

const loadingScreen = document.getElementById('loadingScreen');
const progressFill = document.querySelector('.progress-fill');
const progressPercent = document.querySelector('.loading-percent');

let currentProgress = 0;
let loadingInterval;
let loadingStartTime;
let resourcesLoaded = false;
const MIN_LOADING_TIME = 2000; // Tempo mínimo de loading em ms (2 segundos)

function startLoadingAnimation() {
    // Desabilitar scroll enquanto carrega
    document.body.style.overflow = 'hidden';
    
    currentProgress = 0;
    loadingStartTime = Date.now();
    updateProgress();
    
    // Animar barra de progresso de forma fluida e realista
    loadingInterval = setInterval(() => {
        const elapsed = Date.now() - loadingStartTime;
        
        if (!resourcesLoaded) {
            // Enquanto recursos não carregaram, progresso sobe gradualmente
            // Usa uma fórmula que desacelera conforme se aproxima de 95%
            currentProgress = Math.min(95, (elapsed / MIN_LOADING_TIME) * 90);
            updateProgress();
        } else {
            // Recursos carregaram, finalizar até 100%
            const remainingTime = Math.max(0, MIN_LOADING_TIME - elapsed);
            if (remainingTime <= 0) {
                clearInterval(loadingInterval);
                currentProgress = 100;
                updateProgress();
                hideLoadingScreen();
            } else {
                // Manter progresso próximo a 100% enquanto espera pelo tempo mínimo
                currentProgress = 95 + (5 * (1 - remainingTime / MIN_LOADING_TIME));
                updateProgress();
            }
        }
    }, 50);
}

function updateProgress() {
    const percent = Math.floor(currentProgress);
    progressFill.style.width = percent + '%';
    progressPercent.textContent = percent + '%';
}

function hideLoadingScreen() {
    // Reativar scroll do body
    document.body.style.overflow = 'auto';
    
    // Esconder o loading screen com transição suave
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 500); // Pequeno delay antes de sumir
}

// Iniciar o loading quando a página começa a carregar
document.addEventListener('DOMContentLoaded', () => {
    startLoadingAnimation();
});

// Quando TODOS os recursos (imagens, estilos, etc) carregarem
window.addEventListener('load', () => {
    resourcesLoaded = true;
});

// Fallback: se por algum motivo tudo não carregar após 8 segundos
setTimeout(() => {
    if (!loadingScreen.classList.contains('hidden')) {
        resourcesLoaded = true;
    }
}, 8000);

// =============================================
// Typing Effect - Elemento .funcao
// =============================================

const funcaoElement = document.querySelector('#inicio .funcao');
const textosAlternados = [
    'Desenvolvedor Fullstack',
    'Estudante de ADS',
    'Futuro Engenheiro de Software'
];

let currentTextIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeSpeed = 100;      // Velocidade de digitação (ms)
const deleteSpeed = 50;     // Velocidade de apagamento (ms)
const pauseTime = 2000;     // Pausa ao fim da digitação (ms)

function typeEffect() {
    const currentText = textosAlternados[currentTextIndex];
    
    if (isDeleting) {
        // Apagando caracteres
        funcaoElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        
        if (charIndex === 0) {
            isDeleting = false;
            currentTextIndex = (currentTextIndex + 1) % textosAlternados.length;
            setTimeout(typeEffect, 500);
        } else {
            setTimeout(typeEffect, deleteSpeed);
        }
    } else {
        // Digitando caracteres
        funcaoElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        
        if (charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(typeEffect, pauseTime);
        } else {
            setTimeout(typeEffect, typeSpeed);
        }
    }
}

// Iniciar typing effect após a página carregar
window.addEventListener('load', () => {
    // Pequeno delay para garantir que o elemento está pronto
    setTimeout(() => {
        if (funcaoElement) {
            typeEffect();
        }
    }, 500);
});

// =============================================
// Validação de Formulário de Contato
// =============================================

const contatoForm = document.getElementById('contatoForm');
const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');
const mensagemInput = document.getElementById('mensagem');
const btnEnviar = document.querySelector('.btn-enviar');
const mensagemErroDiv = document.getElementById('mensagemErro');
const mensagemSucessoDiv = document.getElementById('mensagemSucesso');

// Validar email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Mostrar mensagem de erro
function mostrarErro(mensagem) {
    mensagemErroDiv.textContent = mensagem;
    mensagemErroDiv.classList.add('show');
    mensagemSucessoDiv.classList.remove('show');
    setTimeout(() => {
        mensagemErroDiv.classList.remove('show');
    }, 5000);
}

// Mostrar mensagem de sucesso
function mostrarSucesso() {
    mensagemErroDiv.classList.remove('show');
    mensagemSucessoDiv.textContent = '✓ Mensagem enviada com sucesso! Em breve entrarei em contato.';
    mensagemSucessoDiv.classList.add('show');
    
    setTimeout(() => {
        mensagemSucessoDiv.classList.remove('show');
    }, 5000);
}

// Event listener para o formulário
contatoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nome = nomeInput.value.trim();
    const email = emailInput.value.trim();
    const mensagem = mensagemInput.value.trim();
    
    // Validação local
    if (!nome) {
        mostrarErro('⚠ Por favor, preencha seu nome.');
        return;
    }
    
    if (!email) {
        mostrarErro('⚠ Por favor, preencha seu e-mail.');
        return;
    }
    
    if (!validarEmail(email)) {
        mostrarErro('⚠ Por favor, insira um e-mail válido.');
        return;
    }
    
    if (!mensagem) {
        mostrarErro('⚠ Por favor, escreva uma mensagem.');
        return;
    }
    
    // Desabilitar botão e mudar texto
    btnEnviar.disabled = true;
    const textoOriginal = btnEnviar.textContent;
    btnEnviar.textContent = 'Enviando...';
    
    try {
        // Preparar dados do formulário
        const formData = new FormData(contatoForm);
        
        // Enviar via fetch
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Sucesso
            mostrarSucesso();
            contatoForm.reset();
        } else {
            // Erro no servidor
            mostrarErro('⚠ Erro ao enviar mensagem. Tente novamente.');
        }
    } catch (error) {
        // Erro de rede ou parse
        console.error('Erro:', error);
        mostrarErro('⚠ Erro de conexão. Verifique sua internet e tente novamente.');
    } finally {
        // Restaurar botão
        btnEnviar.disabled = false;
        btnEnviar.textContent = textoOriginal;
    }
});
