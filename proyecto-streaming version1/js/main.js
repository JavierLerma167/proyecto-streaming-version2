// main.js - Fragmento adaptado
async function loadMovies(elementId, queryOptions) {
    const container = document.getElementById(elementId);
    container.innerHTML = '';
    
    let query = supabase.from(queryOptions.table);
    
    if (queryOptions.filters) {
        queryOptions.filters.forEach(filter => {
            query = query[filter.operator](filter.column, filter.value);
        });
    }
    
    if (queryOptions.order) {
        query = query.order(queryOptions.order.column, { ascending: queryOptions.order.ascending });
    }
    
    if (queryOptions.limit) {
        query = query.limit(queryOptions.limit);
    }
    
    const { data, error } = await query.select('*');
    
    if (error) {
        console.error("Error cargando contenido:", error);
        container.innerHTML = '<p>Error cargando contenido</p>';
        return;
    }
    
    if (!data || data.length === 0) {
        container.innerHTML = '<p>No hay contenido disponible</p>';
        return;
    }
    
    data.forEach(item => {
        const movieElement = createMovieElement(item, item.id, elementId === 'series' ? 'series' : 'movies');
        container.appendChild(movieElement);
    });
}

// Ejemplo de cómo llamar a la función ahora:
loadMovies('new-releases', {
    table: 'movies',
    filters: [{ column: 'release_date', operator: 'gte', value: new Date().toISOString() }]
});

loadMovies('popular', {
    table: 'movies',
    order: { column: 'rating', ascending: false },
    limit: 10
});

loadMovies('series', {
    table: 'series',
    order: { column: 'release_date', ascending: false },
    limit: 10
});