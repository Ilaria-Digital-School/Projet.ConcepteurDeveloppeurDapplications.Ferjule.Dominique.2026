//Définition des Routes Express utilisant le modèle Mongoose
//lien entre URLs et fonctions du contrôleur grâce à express.Router().
//cette route doit être ajoutée ensuite au fichier app.js de configuration
import express from "express";  
// les accolades permettent d'exporter une fonctionnalité du fichier controller
// sans les accolades JS recherche export default
import {addAccompagnement} from "../controllers/accompagnement.controller.js";
import {listAccompagnement} from "../controllers/accompagnement.controller.js";
import {deleteAccompagnement} from "../controllers/accompagnement.controller.js";
import {updateAccompagnement} from "../controllers/accompagnement.controller.js";
import {validateAccompagnement} from "../middlewares/accompagnement.validation.js";
import { transformaccompagnement } from "../middlewares/transformaccompagnement.js";
import {getAccompagnementById} from "../controllers/accompagnement.controller.js";
//lien entre URLs et fonctions du contrôleur grâce à express.Router().
const router = express.Router();
//on ajoute l'action, le path (API) pour lancer la methode "addAccompagnement"
// dans le controller ; idem pour les autres méthodes.
// "/accompagnements" : url nom que je choisis qui doit être identique au front End
// pour aller dans la bonne collection de documents
//méthode : addAccompagnement
router.post("/accompagnements", transformaccompagnement, validateAccompagnement, addAccompagnement);
//méthode : listAccompagnement
router.get("/accompagnements", listAccompagnement);
//méthode : deleteAccompagnement
router.delete("/accompagnements/:id", deleteAccompagnement);
//méthode : updateAccompagnement
router.put("/accompagnements/:id", updateAccompagnement);
//méthode : updateAccompagnement
router.get("/accompagnements/:id", getAccompagnementById);

// 1 default par fichier
export default router;