// Animação de entrada dos elementos ao carregar a página
document.addEventListener('DOMContentLoaded', function() {
    // Animação suave ao rolar a página
    const sections = document.querySelectorAll('.section, .intro, header');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    
    // Animação dos cards de projeto
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
    });

    // Animação dos cards de habilidades
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8)';
        card.style.transition = `opacity 0.4s ease ${index * 0.05}s, transform 0.4s ease ${index * 0.05}s`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
        }, 200);
    });

    // Scroll suave para links internos (caso adicione futuramente)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Efeito de digitação no título (opcional)
    const title = document.querySelector('h1');
    const titleText = title.textContent;
    title.textContent = '';
    title.style.opacity = '1';
    
    let i = 0;
    function typeWriter() {
        if (i < titleText.length) {
            title.textContent += titleText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    setTimeout(typeWriter, 500);

    // Contador de visualizações (simulado)
    const counter = {
        projetos: 4,
        habilidades: 12,
        competencias: 8
    };

    // Tooltip nos cards de projeto
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });

    // Efeito parallax suave no background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.body;
        parallax.style.backgroundPosition = `center ${scrolled * 0.5}px`;
    });

    // Adiciona classe active nos links de contato ao passar o mouse
    const socialBtns = document.querySelectorAll('.social-btn');
    socialBtns.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Prevenção de clique duplo nos cards de projeto
    let clickTimeout;
    projectCards.forEach(card => {
        card.addEventListener('click', function(e) {
            clearTimeout(clickTimeout);
            clickTimeout = setTimeout(() => {
                // O onclick inline já cuida da abertura
            }, 250);
        });
    });

    // Animação de loading inicial
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);

    // Log de carregamento (pode remover em produção)
    console.log('Portfolio carregado com sucesso! 🚀');
    console.log('Projetos:', counter.projetos);
    console.log('Habilidades Técnicas:', counter.habilidades);
    console.log('Competências:', counter.competencias);
});

// Função para copiar email ao clicar (opcional)
function copyEmail() {
    const email = 'aleksanderoliveira94@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
        alert('Email copiado para a área de transferência!');
    });
}

// Adiciona ano atual automaticamente (caso queira adicionar um footer)
function updateYear() {
    const year = new Date().getFullYear();
    return year;
}