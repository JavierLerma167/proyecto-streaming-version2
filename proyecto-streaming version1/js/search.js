async function searchContent(query) {
    const { data, error } = await supabase.rpc('search_content', {
        search_term: query
    });
    
    if (error) {
        console.error("Error en búsqueda:", error);
        return [];
    }
    
    return data;
}

// Crea esta función en SQL (Supabase > SQL Editor):
/*
create or replace function search_content(search_term text)
returns setof record
language sql
as $$
    (select 'movie' as type, * from movies where title ilike '%' || search_term || '%')
    union all
    (select 'series' as type, * from series where title ilike '%' || search_term || '%')
$$;
*/