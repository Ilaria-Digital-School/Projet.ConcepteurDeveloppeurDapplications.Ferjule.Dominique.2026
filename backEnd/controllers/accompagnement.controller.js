// Qu'est ce que je dois faire ?
// c'est la logique métier (interaction avec la db)
// fonctions qui manipulent les données via le modèle
//get simple test : c'est la méthode
// paramètre req c'est pour la requete càd l'action
// et la destination de la requete

import Accompagnement from "../models/accompagnement.mode.js"

// paramètre res c'est pour la réponse de type JSON
// req = requete reçue du FrontEnd
// res = réponse retournée du BackEnd vers le FrontEnd
// 1 export/méthode est recommandé
//// Route pour ajouter une tâche (POST)
export const addAccompagnement = async (req, res) => {
    try {
        // récupération des datas à partir de la requête
        // à partir de la constante suivante
        const accompagnement = new Accompagnement(req.body);
        //sauvegarder de l'objet 
        // await : attendre jusqu'à ce que l'accompagnement soit sauvegardé
        await accompagnement.save();
        // retourner une réponse 
        res.status(201).json({
            message: "Message du Controller : Accompagnement ajouté !", accompagnement
        });
    } catch (error) {
        res.status(500).json({
            message: "Message du Controller : Erreur lors de l'ajout de l'accompagnement",
            error: error.message
        })
    }
}
export const listAccompagnement = async (req, res) => {
    try {
        // récupération des datas de la requête
        // await : attendre jusqu'à ce que...
        // renvoit un tableau contenant tous les documents.
        // Si base vide => renvoit un tableau vide []
        const accompagnements = await Accompagnement.find();
        // retourner une réponse - code standard lecture = 200
        res.status(200).json({
            message: "Message du Controller : Liste des accompagnements récupérés !", accompagnements
        });
    } catch (error) {
        res.status(500).json({
            message: "Message du Controller : Erreur lors de la récupération des accompagnements",
            error: error.message
        })
    }
}
export const deleteAccompagnement = async (req, res) => {
    try {
        // 1. On récupère l'ID envoyé dans l'URL (ex: /api/accompagnements/id)
        const { id } = req.params;

        // 2. On cherche et on supprime le document correspondant dans MongoDB
        const accompagnementSupprime = await Accompagnement.findByIdAndDelete(id);

        // 3. Si aucun document ne correspond à cet ID, on renvoie une 404
        if (!accompagnementSupprime) {
            return res.status(404).json({
                message: "Message du Controller : Accompagnement introuvable en base de données."
            });
        }

        // 4. Confirmation de la suppression (code 200)
        res.status(200).json({
            message: "Message du Controller : Accompagnement supprimé avec succès !",
            accompagnementSupprime
        });
    } catch (error) {
        res.status(500).json({
            message: "Message du Controller : Erreur lors de la suppression de l'accompagnement",
            error: error.message
        });
    }
};
export const updateAccompagnement = async (req, res) => {
    try {
        // 1. On récupère l'ID envoyé dans l'URL (ex: /api/accompagnements/id)
        const { id } = req.params;

        // 2. On cherche et on supprime le document correspondant dans MongoDB
        const accompagnementModifie = await Accompagnement.findByIdAndUpdate(
            id,
            req.body,//Un objet contenant uniquement les champs à modifier
            {
                new: true, // Retourne le document mis à jour (et non l'ancien)
                runValidators: true, // Vérifie que les nouvelles données respectent le schéma Mongoose   
            });

        // 3. Si aucun document ne correspond à cet ID, on renvoie une 404
        if (!accompagnementModifie) {
            return res.status(404).json({
                message: "Message du Controller : Accompagnement introuvable en base de données."
            });
        }

        // 4. Confirmation de la modification (code 200)
        res.status(200).json({
            message: "Message du Controller : Accompagnement modifié avec succès !",
            accompagnementModifie
        });
    } catch (error) {
        res.status(500).json({
            message: "Message du Controller : Erreur lors de la modification de l'accompagnement",
            error: error.message
        });
    }
};