// Função principal que configura o Modal (Lightbox)
function configurarModalGaleria() {
    // 1. Cria a estrutura do Modal no corpo do documento (DOM)
    const modal = document.createElement('div');
    modal.id = 'imageModal';
    modal.classList.add('modal-lightbox');

    // Cria a área de conteúdo para a imagem
    const modalContent = document.createElement('span');
    modalContent.classList.add('modal-content');
    
    // Cria o botão de fechar (X)
    const closeBtn = document.createElement('span');
    closeBtn.classList.add('fechar');
    closeBtn.innerHTML = '&times;'; // Caractere 'x' (times)

    // Adiciona o botão de fechar e a área de conteúdo ao Modal
    modal.appendChild(closeBtn);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // 2. Define o comportamento de fechar
    closeBtn.onclick = function() {
        modal.style.display = "none";
    }

    // Fecha o modal se o usuário clicar no fundo escuro (fora da imagem)
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
    
    // 3. Adiciona o evento de clique a todas as imagens da galeria
    const imagens = document.querySelectorAll('.gallery-photos img');

    imagens.forEach(img => {
        img.addEventListener('click', function() {
            // Quando a imagem é clicada:
            // a) Insere a imagem clicada dentro do modal
            modalContent.innerHTML = `<img src="${this.src}" alt="${this.alt}">`;
            
            // b) Torna o modal visível
            modal.style.display = "block";
        });
    });
}
