document.addEventListener('DOMContentLoaded', () => {
    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
        header.addEventListener('click', () => {
            const currentItem = header.parentElement;
            const content = currentItem.querySelector('.accordion-content');
            const isActive = currentItem.classList.contains('active');

            // Si el ítem actual *está* activo, se debe cerrar (nuevo requisito)
            if (isActive) {
                closeItem(currentItem);
                return; // Termina la ejecución para evitar que se intente abrir de nuevo
            }

            // Si llegamos aquí, el ítem no estaba activo.
            
            // 1. Cierra todos los demás ítems antes de abrir el actual
            closeAllItems(currentItem);

            // 2. Abre el ítem actual
            openItem(currentItem);
        });
    });

    /**
     * Cierra todos los ítems del acordeón, excepto el que se le pase como excepción.
     * @param {HTMLElement} [exceptionItem=null] - El ítem que debe permanecer abierto (opcional).
     */
    function closeAllItems(exceptionItem = null) {
        document.querySelectorAll('.accordion-item.active').forEach(item => {
            if (item !== exceptionItem) {
                closeItem(item);
            }
        });
    }

    /**
     * Cierra un ítem específico.
     * @param {HTMLElement} item - El elemento .accordion-item a cerrar.
     */
    function closeItem(item) {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');

        // Remueve la clase 'active'
        item.classList.remove('active');
        header.setAttribute('aria-expanded', 'false');
        
        // Colapsa el contenido (esto activa la transición CSS)
        content.style.maxHeight = null;
    }

    /**
     * Abre un ítem específico.
     * @param {HTMLElement} item - El elemento .accordion-item a abrir.
     */
    function openItem(item) {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');

        // Marca como activo
        item.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
        
        // Abre el contenido: establece el max-height para la transición
        content.style.maxHeight = content.scrollHeight + "px";
    }

    // *** ELIMINACIÓN DEL ESTADO INICIAL ABIERTO ***
    // La lógica anterior para abrir el primer ítem al cargar la página ha sido eliminada.
    // El acordeón ahora inicia completamente cerrado.
});