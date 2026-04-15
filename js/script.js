// ========================================
// PORTFÓLIO LAÍLA MARIA
// Script.js - Interatividade e Funcionalidades
// ========================================

// ========================================
// TEMA CLARO/ESCURO
// ========================================

const btnTema = document.querySelector('#btn-tema');
const body = document.body;

// Verificar tema salvo no localStorage
const temaSalvo = localStorage.getItem('tema');
if (temaSalvo === 'dark') {
    body.classList.add('dark-theme');
    btnTema.innerText = 'Claro';
}

// Alternar tema
function alternarTema() {
    body.classList.toggle('dark-theme');
    
    if (body.classList.contains('dark-theme')) {
        btnTema.innerText = 'Claro';
        localStorage.setItem('tema', 'dark');
    } else {
        btnTema.innerText = 'Escuro';
        localStorage.setItem('tema', 'light');
    }
}

btnTema.addEventListener('click', alternarTema);

// ========================================
// ARRAY DE PROJETOS
// ========================================

const meusProjetos = [
    {
        id: 1,
        titulo: "EduBoletim - Sistema de Gestão Escolar",
        descricao: "Plataforma para emissão de boletins, declarações, certificados e controle de faltas de professores e alunos.",
        link: "https://github.com/laila-maria",
        tags: ["HTML5", "CSS3", "JavaScript"]
    }
];

// ========================================
// RENDERIZAR PROJETOS
// ========================================

function renderizarProjetos() {
    const container = document.querySelector('.projetos-container');
    
    if (!container) return;
    
    container.innerHTML = "";

    meusProjetos.forEach((projeto, index) => {
        const tagsHTML = projeto.tags
            .map(tag => `<span class="project-tag">${tag}</span>`)
            .join('');

        const cardHTML = `
            <article class="card-projeto" style="animation-delay: ${index * 0.1}s">
                <div class="line-accent"></div>
                <h4>${projeto.titulo}</h4>
                <p>${projeto.descricao}</p>
                <div class="project-tags">
                    ${tagsHTML}
                </div>
                <a href="${projeto.link}" target="_blank" class="project-link">
                    Ver no GitHub
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
            </article>
        `;
        container.innerHTML += cardHTML;
    });
}

// Renderizar projetos ao carregar a página
document.addEventListener('DOMContentLoaded', renderizarProjetos);

// ========================================
// FORMULÁRIO DE CONTATO
// ========================================

const formulario = document.querySelector('#meu-formulario');

function validarFormulario(event) {
    event.preventDefault();

    const nome = document.querySelector('#nome').value.trim();
    const msg = document.querySelector('#msg').value.trim();

    if (nome === "" || msg === "") {
        alert("Por favor, preencha todos os campos antes de enviar.");
        return;
    }

    // Simular envio (em produção, enviar para um servidor)
    alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);
    
    // Mostrar mensagem de sucesso
    mostrarMensagemSucesso();
    
    // Limpar formulário
    formulario.reset();
}

function mostrarMensagemSucesso() {
    const formulario = document.querySelector('.formulario');
    const mensagem = document.createElement('div');
    mensagem.className = 'success-message';
    mensagem.innerText = '✓ Obrigado! Sua mensagem foi enviada com sucesso.';
    
    // Inserir mensagem após o formulário
    formulario.parentNode.insertBefore(mensagem, formulario.nextSibling);
    
    // Remover mensagem após 3 segundos
    setTimeout(() => {
        mensagem.remove();
    }, 3000);
}

if (formulario) {
    formulario.addEventListener('submit', validarFormulario);
}

// ========================================
// SCROLL SUAVE PARA ÂNCORAS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Ignorar o botão de tema
        if (href === '#' || this.id === 'btn-tema') {
            return;
        }

        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// EFEITOS DE SCROLL
// ========================================

// Adicionar classe ao header quando fazer scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// ========================================
// ANIMAÇÃO DE ENTRADA DOS ELEMENTOS
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar cards de projeto
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.querySelectorAll('.card-projeto').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(card);
        });
    }, 100);
});

// ========================================
// CONSOLE LOG - MENSAGEM DE BEM-VINDO
// ========================================

console.log('%c🎉 Bem-vindo ao Portfólio de Laíla Maria!', 'color: #0052CC; font-size: 16px; font-weight: bold;');
console.log('%cDesenvolvido com HTML5, CSS3 e JavaScript', 'color: #6C757D; font-size: 12px;');
console.log('%cGitHub: https://github.com/laila-maria', 'color: #0052CC; font-size: 12px;');
