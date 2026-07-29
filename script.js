document.addEventListener("DOMContentLoaded", function() {
    
    // 1. DINOSAURIOS Y CORAZONES FLOTANTES
    const container = document.getElementById('animation-container');
    const flyingSymbols = ['❤️', '💖', '🦖', '🦕', '💕', '🤍', '🦕'];

    function createFloatingItem() {
        const item = document.createElement('div');
        item.classList.add('floating-item');
        item.innerText = flyingSymbols[Math.floor(Math.random() * flyingSymbols.length)];
        item.style.left = Math.random() * 100 + 'vw';
        item.style.fontSize = (Math.random() * 25 + 20) + 'px';
        item.style.animationDuration = (Math.random() * 4 + 4) + 's';
        container.appendChild(item);
        setTimeout(() => item.remove(), 8000);
    }
    setInterval(createFloatingItem, 400);

    // 2. EVENTOS DEL COLLAGE DE FOTOS
    const photos = document.querySelectorAll('.photo-card');
    const modal = document.getElementById('modal');
    const modalText = document.getElementById('modal-text');

    photos.forEach(photo => {
        photo.addEventListener('click', function(e) {
            const mensaje = this.getAttribute('data-msg');
            modalText.innerText = mensaje;
            modal.classList.remove('oculto');
            crearExplosionCorazones(e.clientX, e.clientY);
        });
    });
});

// 3. SISTEMA DE LOGIN (29072025)
function verificarPassword() {
    const input = document.getElementById('password').value;
    if (input === "29072025") {
        document.getElementById('login-screen').classList.add('oculto');
        document.getElementById('menu-screen').classList.remove('oculto');
    } else {
        document.getElementById('error-msg').classList.remove('oculto');
    }
}

// 4. NAVEGACIÓN ENTRE SECCIONES
function mostrarSeccion(idSeccion) {
    document.getElementById('menu-screen').classList.add('oculto');
    document.getElementById(idSeccion).classList.remove('oculto');
}

function volverMenu() {
    // Pausar todos los audios y videos
    document.querySelectorAll('video').forEach(media => media.pause());
    
    // Ocultar todas las secciones
    document.getElementById('section-music').classList.add('oculto');
    document.getElementById('section-photos').classList.add('oculto');
    document.getElementById('section-videos').classList.add('oculto');
    document.getElementById('section-future').classList.add('oculto');
    
    // Mostrar el menú
    document.getElementById('menu-screen').classList.remove('oculto');
}

// 5. CERRAR MODAL Y EXPLOSIÓN DE CORAZONES
function cerrarModal() {
    document.getElementById('modal').classList.add('oculto');
}

function crearExplosionCorazones(x, y) {
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.classList.add('mini-heart');
        heart.innerText = '💖';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 100 + 50;
        const tx = Math.cos(angle) * radius + 'px';
        const ty = Math.sin(angle) * radius + 'px';
        
        heart.style.setProperty('--tx', tx);
        heart.style.setProperty('--ty', ty);
        
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    }
}

// 6. LÓGICA DEL REPRODUCTOR DE MÚSICA
const playlist = [
    { title: "WELTiTA - Bad Bunny", src: "canciones/Weltita.mp3" },
    { title: "Say So Spanish Version", src: "canciones/Say So Spanish.mp3" },
    { title: "Isn't She Lovely - Stevie Wonder", src: "canciones/cancion3.mp3" },
    { title: "Made in Japan - Buck Owens", src: "canciones/cancion4.mp3" },
    { title: "Impostor Syndrome - Sidney Gish", src: "canciones/cancion5.mp3" },
    { title: "Agosto - Bad Bunny", src: "canciones/cancion6.mp3" },
    { title: "Feel It - d4vd", src: "canciones/cancion7.mp3" },
    { title: "Espresso - Sabrina Carpenter", src: "canciones/cancion8.mp3" },
    { title: "Feather - Sabrina Carpenter", src: "canciones/Feather.mp3" },
    { title: "Kiss Me More - Doja Cat, SZA", src: "canciones/Kiss Me More.mp3" },
    { title: "Juno - Sabrina Carpenter", src: "canciones/Juno.mp3" },
    { title: "Read your Mind - Sabrina Carpenter", src: "canciones/Sabrina Carpenter - Read your Mind.mp3" },
    { title: "Feather - Sabrina Carpenter", src: "canciones/Feather.mp3" },
    { title: "Please Please Pleasez - Sabrina Carpenter", src: "canciones/Please Please Please.mp3" },
    { title: "Agosto - Bad Bunny", src: "canciones/cancion9.mp3" },
    { title: "From The Start - Laufey", src: "canciones/From The Start.mp3" },
    { title: "From The Start - Good Kid x Laufey", src: "canciones/Good Kid.mp3" },
    { title: "Lover Girl - Laufey", src: "canciones/Laufey - Lover Girl.mp3" },
    { title: "Valentine - Laufey", src: "canciones/Laufey - Valentine.mp3" },
    { title: "I Wish You Love - Laufey", src: "canciones/Laufey - I Wish You Love.mp3" },
    { title: "Madwoman - Laufey", src: "canciones/Laufey - Madwoman.mp3" },
    { title: "The Way You Make Me Feel - Michael Jackson", src: "canciones/The Way You Make Me Feel.mp3" },
    { title: "Chicago - Michael Jackson", src: "canciones/Michael Jackson - Chicago.mp3" },
    { title: "Billie Jean - Michael Jackson", src: "canciones/Billie Jean.mp3" },
    { title: "Don't Stop 'Til You Get Enough - Michael Jackson", src: "canciones/Don't Stop 'Til You Get Enough.mp3" },
    { title: "Billie Jean - Michael Jackson", src: "canciones/Billie Jean.mp3" },
    { title: "I Want You Back - The Jackson 5", src: "canciones/I Want You Back.mp3" },
    { title: "Heaven Can Wait - Michael Jackson", src: "canciones/Michael Jackson - Heaven Can Wait.mp3" },
    { title: "Rock With You - Michael Jackson", src: "canciones/Rock With You.mp3" },
    { title: "Die With A Smile - Lady Gaga, Bruno Mars", src: "canciones/Lady Gaga, Bruno Mars - Die With A Smile.mp3" },
    { title: "ONLY - Lee Hi", src: "canciones/Lee Hi - ONLY.mp3" }    
];

let currentTrackIndex = 0;
let isShuffle = false;
let cancionesPendientes = [];

const mainAudio = document.getElementById('main-audio');
const trackTitle = document.getElementById('track-title');
const btnShuffle = document.getElementById('btn-shuffle');
const playlistList = document.getElementById('playlist-list');

// Renderizar la lista visible de canciones
function renderPlaylist() {
    playlistList.innerHTML = ''; 
    playlist.forEach((song, index) => {
        const li = document.createElement('li');
        li.classList.add('playlist-item');
        li.innerText = `${index + 1}. ${song.title}`;
        
        // Al hacer clic, reproduce esta canción específica
        li.onclick = () => playSpecificSong(index);
        
        playlistList.appendChild(li);
    });
}

// Resaltar visualmente la canción actual en la lista
function updateActiveItem() {
    const items = document.querySelectorAll('.playlist-item');
    items.forEach((item, index) => {
        if (index === currentTrackIndex) {
            item.classList.add('active-song');
        } else {
            item.classList.remove('active-song');
        }
    });
}

// Cargar pista y actualizar la interfaz
function loadTrack(index) {
    if(playlist.length > 0) {
        trackTitle.innerText = playlist[index].title;
        mainAudio.src = playlist[index].src;
        updateActiveItem();
    }
}

// Reproducir una canción específica desde la lista
function playSpecificSong(index) {
    currentTrackIndex = index;
    loadTrack(currentTrackIndex);
    mainAudio.play();
}

function prevSong() {
    currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    loadTrack(currentTrackIndex);
    mainAudio.play();
}

function llenarBolsa() {
    cancionesPendientes = [];
    for (let i = 0; i < playlist.length; i++) {
        if (i !== currentTrackIndex) { 
            cancionesPendientes.push(i);
        }
    }
}

function toggleShuffle() {
    isShuffle = !isShuffle;
    if (isShuffle) {
        btnShuffle.innerText = "🔀 ON";
        btnShuffle.classList.add('shuffle-active');
        llenarBolsa();
    } else {
        btnShuffle.innerText = "🔀 OFF";
        btnShuffle.classList.remove('shuffle-active');
    }
}

function nextSong() {
    if (isShuffle) {
        if (cancionesPendientes.length === 0) {
            llenarBolsa();
        }
        const randomBolsaIndex = Math.floor(Math.random() * cancionesPendientes.length);
        
        currentTrackIndex = cancionesPendientes.splice(randomBolsaIndex, 1)[0];
    } else {
        currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
    }
    
    loadTrack(currentTrackIndex);
    mainAudio.play();
}

// Inicialización
if (mainAudio) {
    mainAudio.addEventListener('ended', nextSong); // Autoplay al terminar
    renderPlaylist(); // Dibujar la lista
    loadTrack(currentTrackIndex); // Cargar la primera canción
}