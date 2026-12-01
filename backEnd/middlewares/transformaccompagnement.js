// validation avant de faire appel à la bibliothèque de validation JOI
//
export const transformaccompagnement = (req, res, next) =>{
// nettoyer le titre
if (req.body.titre){
    req.body.titre = req.body.titre.trim();
}
// normalisation pour la recherche car sensible à la case
// on sauvegarde en minuscules dans la db
if (req.body.titre){
req.body.titre = req.body.titre.toLowerCase();
}
if (req.body.icone){
req.body.icone = req.body.icone.toLowerCase();
}
if (req.body.sousTitre){
req.body.sousTitre = req.body.sousTitre.toLowerCase();
}
if (req.body.description){
req.body.description = req.body.description.toLowerCase();
}
next();
}
