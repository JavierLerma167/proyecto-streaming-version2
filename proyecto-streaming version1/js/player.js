// player.js - Fragmentos adaptados
async function saveRating(type, contentId, userId, rating) {
    const { error } = await supabase
        .from('ratings')
        .upsert({
            id: `${type}_${contentId}_${userId}`,
            type: type,
            content_id: contentId,
            user_id: userId,
            rating: rating,
            rated_at: new Date().toISOString()
        });
    
    if (error) throw error;
    
    // Actualizar el rating promedio en el contenido
    await updateContentRating(type, contentId);
}

async function updateContentRating(type, contentId) {
    const tableName = type === 'series' ? 'series' : 'movies';
    
    const { data, error } = await supabase
        .from('ratings')
        .select('rating')
        .eq('type', type)
        .eq('content_id', contentId);
    
    if (error || !data || data.length === 0) return;
    
    const total = data.reduce((sum, item) => sum + item.rating, 0);
    const average = total / data.length;
    
    await supabase
        .from(tableName)
        .update({
            rating: average,
            rating_count: data.length
        })
        .eq('id', contentId);
}