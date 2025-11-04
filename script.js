document.addEventListener('DOMContentLoaded', () => {
    // Para carregar a imagem de perfil dinamicamente
    // Você pode substituir 'URL_DA_SUA_FOTO_AQUI' pela URL real da sua foto
    const profilePictureElement = document.getElementById('profile-picture');
    if (profilePictureElement) {
        profilePictureElement.src = 'aaa.png'; // Exemplo de URL de imagem
        // Se você for usar a imagem da sua máquina, use:
        // profilePictureElement.src = 'caminho/para/sua/foto.jpg';
    }

    // Você pode adicionar mais interatividade aqui se precisar,
    // como abrir links em uma nova aba ou animações.
    const linkButtons = document.querySelectorAll('.link-button');
    linkButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // Previne o comportamento padrão do link para demonstração
            // event.preventDefault();
            console.log(`Clicou em: ${button.querySelector('span').textContent}`);
            // window.open(button.href, '_blank'); // Abrir em nova aba
        });
    });

    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('click', (event) => {
            // event.preventDefault();
            console.log(`Clicou no ícone social: ${icon.querySelector('i').className}`);
        });
    });
});