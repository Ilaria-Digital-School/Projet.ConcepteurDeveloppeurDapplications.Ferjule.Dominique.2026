// centralisation de la gestion des erreurs
// Express identifie un middleware de gestion d'erreurs uniquement s'il possède
// exactement 4 paramètres (err, req, res, next)
export const errorHandler = (err, req, res, next) =>{
    console.error(err);
// 500 = erreur côté serveur
    const statusCode = err.statusCode || 500;
res.status(statusCode).json({
  success : false,
message : err.message || "Erreur Serveur"   
});
next();
}
