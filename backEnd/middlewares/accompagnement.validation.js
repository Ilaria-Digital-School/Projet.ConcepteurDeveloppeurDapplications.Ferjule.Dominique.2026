//Vérification datas issues de l'API avant envoi au controller et à la db
//joi = bibliothèque de validation
import Joi from "joi";

// méthode qui sera injectée pour validation des datas avant d'aller au controller
export const validateAccompagnement = (req,res,next) => {
// déclaration du schéma du model (model.js)
const Schema = Joi.object({
icone : Joi.string().min(3).required().messages({
    "string.base":"l'icone doit être une chaîne de caractère",
    "string.empty":"l'icone est obligatoire",
    "string.min":"l'icone doit avoir au moins 3 caractères",
    "any.required":"l'icone est obligatoire"    
}),
titre : Joi.string().min(5).required().messages({
    "string.base":"le titre doit être une chaîne de caractère",
    "string.empty":"le titre est obligatoire",
    "string.min":"le titre doit avoir au moins 5 caractères",
    "any.required":"le titre est obligatoire"    
}),
sousTitre : Joi.string().min(10).required().messages({
    "string.base":"le soustitre doit être une chaîne de caractère",
    "string.empty":"le soustitre est obligatoire",
    "string.min":"le soustitre doit avoir au moins 20 caractères",
    "any.required":"le soustitre est obligatoire"    
}),
description : Joi.string().max(200).optional().allow("").messages({
    "string.base":"la description doit être une chaîne de caractère",    
    "string.max":"la description doit avoir moins de 200 caractères"       
}),
});
//vérification des datas et retour des messages erreurs de tous les champs
// req.body : ce que l'on reçoit de la requête
const {error} = Schema.validate(req.body, {abortEarly:false})

if(error){
    return res.status(400).json({
        message: "Erreur de validation",
        errors:error.details.map(err=>err.message)
    });    
}
// la validation est ok tu peux passer au middleware ou controller suivant
next();
}

