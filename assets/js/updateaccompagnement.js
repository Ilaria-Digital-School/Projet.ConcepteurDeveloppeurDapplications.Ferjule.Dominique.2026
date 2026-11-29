const API_URL = 'http://localhost:3000/api/accompagnements';
// Récupération des éléments HTML
const boutonCharger = document.getElementById('btn-charger');
const statutElement = document.getElementById('statut');
const listeElement = document.getElementById('liste-accompagnements');

async function listerAccompagnementAPI() {
    // Réinitialiser l'affichage avant de charger
    statutElement.textContent = 'Chargement en cours...';
    statutElement.classList.remove('erreur');
    //vider la liste à chaque clic => pas d'empilement des mêmes cartes
    listeElement.innerHTML = '';
//récupérer les datas depuis le serveur externe (API) sans recharger la page, à les convertir en objet utilisable,
//puis en extraire une liste (accompagnements)
    try {
// envoi requête réseau vers adresse API_URL
// await : mise en pause du code le temps que le serveur réponde.
// reposnse : contient uniquement les infos de base de la réponse (comme le code HTTP 200 ou 404)
        const reponse = await fetch(API_URL);
        if (!reponse.ok) {
            throw new Error(`Erreur HTTP : ${reponse.status}`);
        }
// La réponse brute envoyée par le serveur arrive sous forme de flux de texte brut au format JSON        
//reponse.json() : lit ce texte, le transforme en un véritable objet JavaScript manipulable par le code JS
//await : la lecture du contenu complet peut prendre un peu de temps, await sert à stocker le résultat final dans la variable data
const data = await reponse.json();
// data.accompagnements va chercher la liste des accompagnements à l'intérieur de data
const accompagnements = data.accompagnements;
// Une fois que tout a réussi et que les données sont prêtes, cette ligne efface le message d'attente "chargement en cours..."
        statutElement.textContent = '';

        if (accompagnements.length === 0) {
            statutElement.textContent = 'Aucun accompagnement disponible pour le moment.';
            return;
        }
        accompagnements.forEach(item => {
            const itemId = item._id?.$oid || item._id || item.id;
            const li = document.createElement('li');             
      const renderViewMode = (data) => {
   //             console.log("avant création card :", data.titre)
                li.innerHTML = `
            <div class="card testimonial-card text-center p-4">
                <button type="button" data-id="${itemId}" class="edit-btn theme-accent btn-solid" aria-label="Modifier">Modifier</button>
                <div class="card-body">
                    <span class="icon">Icône : ${data.icone || '📌'}</span>
                    <h2 class="titre">Titre : ${data.titre || 'Sans titre'}</h2>
                    <small class="text-muted">Sous-titre : ${data.sousTitre || 'Sans sous-titre'}</small>
                    <p class="mt-3">Description : ${data.description || 'Sans description'}</p>
                </div>
            </div>
        `;

                li.querySelector('.edit-btn').addEventListener('click', () => renderEditMode(data));
            };

            const renderEditMode = (data) => {
                li.innerHTML = `
            <div class="card testimonial-card text-center p-4">
                <div class="card-body d-flex flex-column gap-2">
                    <label>Icône : <input type="text" class="form-control edit-icone" value="${data.icone || ''}"></label>
                    <label>Titre : <input type="text" class="form-control edit-titre" value="${data.titre || ''}"></label>
                    <label>Sous-titre : <input type="text" class="form-control edit-soustitre" value="${data.sousTitre || ''}"></label>
                    <label>Description : <textarea class="form-control edit-description" rows="3">${data.description || ''}</textarea></label>
                    
                    <div class="mt-3">
                        <button type="button" class="save-btn btn btn-success">Enregistrer</button>
                        <button type="button" class="cancel-btn btn btn-secondary">Annuler</button>
                    </div>
                </div>
            </div>
        `;

                li.querySelector('.cancel-btn').addEventListener('click', () => renderViewMode(data));

                li.querySelector('.save-btn').addEventListener('click', async (e) => {
                    const saveBtn = e.target;
                    saveBtn.disabled = true;
                    saveBtn.textContent = "Enregistrement...";

                    const payload = {
                        icone: li.querySelector('.edit-icone').value,
                        titre: li.querySelector('.edit-titre').value,
                        sousTitre: li.querySelector('.edit-soustitre').value,
                        description: li.querySelector('.edit-description').value
                    };

                    try {
                        // 
                        const response = await fetch(`${API_URL}/${itemId}`, {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(payload)
                        });

                        if (!response.ok) {
                            throw new Error(`Erreur HTTP : ${response.status}`);
                        }

                        // Récupère la réponse du serveur ; l'objet mis à jour renvoyé par MongoDB
                        const updatedFromServer = await response.json();
     //                   console.log("retour avant appel à view mode", updatedFromServer);
                        // Extraction intelligente : vérifie si l'objet est imbriqué (ex: updatedFromServer.accompagnement ou .data)
                        const itemMisAJour = updatedFromServer.accompagnement || updatedFromServer.data || updatedFromServer;

                        // Si le serveur renvoie juste un message de succès sans l'objet, on garde les valeurs saisies (payload)
                        const donneesFinales = itemMisAJour.titre !== undefined ? itemMisAJour : { ...data, ...payload };
                        // Actualise la carte avec les données validées par la base

            // 1. AJOUT ICI : Actualise la carte avec les nouvelles données après la sauvegarde
            renderViewMode(donneesFinales);
                    } catch (error) {
                        console.error("Erreur lors de la sauvegarde :", error);
                        alert("Impossible d'enregistrer les modifications.");
                        saveBtn.disabled = false;
                        saveBtn.textContent = "Enregistrer";
                    }
                });
            };
//On passe "item" pour l'affichage initial de la carte
            renderViewMode(item);
            listeElement.appendChild(li);
        });
    } catch (erreur) {
        console.error('Erreur :', erreur);
        statutElement.textContent = "Impossible de charger la liste. Vérifiez que votre serveur est lancé.";
        statutElement.classList.add('erreur');
    }
};
// Lancement au chargement de la page (ou au clic sur boutonCharger)
listerAccompagnementAPI();
