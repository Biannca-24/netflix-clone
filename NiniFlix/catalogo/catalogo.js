// Lógica para perfil selecionado (catalogo.js)
document.addEventListener('DOMContentLoaded', () => {
    // CORREÇÃO 1: Lê a chave correta salva pelo primeiro script ('perfilNome')
    const perfilSelecionado = localStorage.getItem('perfilNome');
    const fotoSelecionada = localStorage.getItem('perfilFoto');
    
    const greetingElement = document.getElementById('greeting');
    const profileIconElement = document.querySelector('.profile-icon');

    if (perfilSelecionado) {
        // Alterar saudação e foto no topo
        greetingElement.textContent = `Olá, ${perfilSelecionado}`;
        if (profileIconElement && fotoSelecionada) {
            profileIconElement.src = "../" + fotoSelecionada;
        }

        // Alterar banner baseado no perfil
        const heroSection = document.querySelector('.hero');
        const heroTitle = document.querySelector('.hero-title'); // Usando a classe atualizada do seu HTML
        const heroSynopsis = document.querySelector('.hero-synopsis');

        if (perfilSelecionado === 'Lucas') {
            heroSection.style.backgroundImage = "linear-gradient(to bottom, rgba(0,0,0,0.1), #141414), url('/assets/imagens/anime-13.jpg')";
            heroTitle.textContent = 'Jujutsu kaisen';
            if (heroSynopsis) heroSynopsis.textContent = 'Um estudante do ensino médio se envolve em um mundo de maldições e feitiçaria após um encontro com um objeto amaldiçoado.';
        } else if (perfilSelecionado === 'Débora') {
            heroSection.style.backgroundImage = "linear-gradient(to bottom, rgba(0,0,0,0.1), #141414), url('/assets/imagens/filme-19.jpg')";
            heroTitle.textContent = 'Sussurros do Coração';
            if (heroSynopsis) heroSynopsis.textContent = 'Uma jovem estudante amante de livros descobre que todos os livros que ela pega na biblioteca já foram lidos pelo mesmo garoto.';
        }
        if (perfilSelecionado === 'Samuel') {
            heroSection.style.backgroundImage = "linear-gradient(to bottom, rgba(0,0,0,0.1), #141414), url('/assets/imagens/anime-32.jpg')";
            heroTitle.textContent = 'Blue Lock';
            if (heroSynopsis) heroSynopsis.textContent = 'Em um mundo onde o futebol japonês está em crise, um programa de treinamento radical chamado "Blue Lock" é criado para encontrar o melhor atacante do país.';
        } else if (perfilSelecionado === 'Miguel') {
            heroSection.style.backgroundImage = "linear-gradient(to bottom, rgba(0,0,0,0.1), #141414), url('/assets/imagens/anime-36.jpg')";
            heroTitle.textContent = 'Naruto shippuden';
            if (heroSynopsis) heroSynopsis.textContent = 'A história de Naruto Uzumaki, um jovem ninja que busca reconhecimento e sonha em se tornar o Hokage, o líder de sua vila.';
        }

        // Definir gêneros permitidos baseado no perfil logado
        let allowedGenres = [];
        
        if (perfilSelecionado === 'Lucas') {
            allowedGenres = ['acao', 'suspense', 'aventura'];
        } else if (perfilSelecionado === 'Débora') {
            allowedGenres = ['romance', 'drama', 'animacao', 'anime'];
        } else if (perfilSelecionado === 'Samuel') {
            allowedGenres = ['ficcao', 'guerra', 'anime', 'suspense'];
        } else if (perfilSelecionado === 'Miguel') {
            allowedGenres = ['superheroi', 'aventura'];
        } else {
            allowedGenres = ['ficcao', 'acao', 'drama', 'guerra', 'superheroi', 'suspense', 'crime', 'anime', 'romance', 'animacao', 'aventura'];
        }

        // CORREÇÃO 2: Filtrar as tags <img> dentro das fileiras simplificadas
        if (allowedGenres.length > 0) {
            const filmes = document.querySelectorAll('.fileira-filmes img');

            filmes.forEach(filme => {
                // Se você quiser usar filtros nas imagens, lembre-se de adicionar o atributo 'data-genre' nelas no seu HTML
                const genres = filme.getAttribute('data-genre')?.split(' ') || [];
                
                // Se o filme tiver um gênero que o usuário NÃO pode ver, ele some
                const hasAllowedGenre = genres.some(genre => allowedGenres.includes(genre));
                
                if (!hasAllowedGenre) {
                    filme.style.display = 'none';
                }
            });
        }
        
    } else {
        greetingElement.textContent = 'Olá, Visitante';
    }

    // Lógica para navbar fixa com fundo dinâmico
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 0) {
            navbar.classList.add('scrolled'); // Lembre-se de colocar .navbar.scrolled { background-color: #141414 !important; } no seu CSS!
        } else {
            navbar.classList.remove('scrolled');
        }
    });
});