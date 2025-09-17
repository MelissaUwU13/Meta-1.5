 async function getDog() {
      try {
        const response = await fetch("https://dog.ceo/api/breeds/image/random");
        const data = await response.json();
        // Crear imagen
        const img = document.createElement("img");
        img.src = data.message;
        img.alt = "Perrito";
        img.className = "dog-img img-fluid";
        
        const container = document.getElementById("dogContainer");
        container.innerHTML = ""; // Limpia anterior
        container.appendChild(img); 
      } catch (error) {
        console.error("Error al obtener el perrito:", error);
      }
    }

    // Evento al botón
    document.getElementById("btnFetch").addEventListener("click", getDog);