// admin.js - Versión Supabase
async function uploadContent(contentData, videoFile, posterFile) {
    try {
        // 1. Subir el archivo de video a Storage
        const videoPath = `videos/${contentData.type}/${Date.now()}_${videoFile.name}`;
        const { data: videoData, error: videoError } = await supabase.storage
            .from('videos')
            .upload(videoPath, videoFile);
        
        if (videoError) throw videoError;
        
        const videoUrl = supabase.storage
            .from('videos')
            .getPublicUrl(videoPath).data.publicUrl;

        // 2. Subir el póster a Storage
        const posterPath = `posters/${contentData.type}/${Date.now()}_${posterFile.name}`;
        const { data: posterData, error: posterError } = await supabase.storage
            .from('posters')
            .upload(posterPath, posterFile);
        
        if (posterError) throw posterError;
        
        const posterUrl = supabase.storage
            .from('posters')
            .getPublicUrl(posterPath).data.publicUrl;

        // 3. Guardar datos en la base de datos
        const tableName = contentData.type === 'movie' ? 'movies' : 'series';
        const { data, error } = await supabase
            .from(tableName)
            .insert({
                ...contentData,
                video_url: videoUrl,
                poster_url: posterUrl,
                created_at: new Date().toISOString(),
                rating: 0,
                rating_count: 0
            })
            .select();
        
        if (error) throw error;
        
        return data[0].id;
    } catch (error) {
        console.error("Error subiendo contenido:", error);
        throw error;
    }
}