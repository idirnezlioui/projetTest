const ProfModule=require("../modls/profmodules")

const gettAllProfmod=async(req,res)=>{
    try {
        const profModule=await ProfModule.getAll()
        res.status(200).json(profModule)
    } catch (error) {
        res.status(500).json({error:"Erreure lors de la recupération des Profs et des modules et des niveaux"})
        
    }
}
const createAffectations = async (req, res) => {
  const { id_prof, ref_module, id_niveau } = req.body;

  try {
    const result = await ProfModule.createAffectation(id_prof, ref_module, id_niveau);

    if (result.affectedRows === 0) {
      return res.status(200).json({ message: "Affectation déjà existante." });
    }

    res.status(201).json({ message: "Affectation enregistrée avec succès." });
  } catch (error) {
    console.error("Erreur lors de l'affectation :", error);
    res.status(500).json({ error: "Erreur serveur." });
  }
};

const getAffectationsByProf = async (req, res) => {
  const id_prof = req.params.id;

  try {
    const data = await ProfModule.getByProf(id_prof);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "Erreur récupération affectations" });
  }
};

const deleteByModule = async (req, res) => {
  const { id_prof, ref_module } = req.body;
  if (!id_prof || !ref_module) return res.status(400).json({ error: "Paramètres manquants" });

  try {
    await ProfModule.deleteByModule(id_prof, ref_module);
    res.status(200).json({ message: "Tous les niveaux de ce module supprimés" });
  } catch (err) {
    res.status(500).json({ error: "Erreur suppression module" });
  }
};

const deleteByNiveau = async (req, res) => {
  const { id_prof, id_niveau } = req.body;
  if (!id_prof || !id_niveau) return res.status(400).json({ error: "Paramètres manquants" });

  try {
    await ProfModule.deleteByNiveau(id_prof, id_niveau);
    res.status(200).json({ message: "Tous les modules pour ce niveau supprimés" });
  } catch (err) {
    res.status(500).json({ error: "Erreur suppression niveau" });
  }
};

const addSingleAffectation = async (req, res) => {
  const { id_prof, ref_module, id_niveau } = req.body;

  if (!id_prof || !ref_module || !id_niveau) {
    return res.status(400).json({ error: "Paramètres manquants" });
  }

  try {
    await ProfModule.createAffectation(id_prof, ref_module, id_niveau);
    res.status(201).json({ message: "Affectation ajoutée" });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(200).json({ message: "Affectation déjà existante (ignorée)" });
    }
    console.error("Erreur insertion :", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};
const deleteSingle = async (req, res) => {
  const { id_prof, ref_module, id_niveau } = req.body;

  try {
    await ProfModule.deleteSingle({ id_prof, ref_module, id_niveau }); // ← ici la correction
    res.status(200).json({ message: 'Affectation supprimée' });
  } catch (error) {
    console.error('Erreur dans deleteSingle:', error);
    res.status(500).json({ error: 'Erreur lors de la suppression' });
  }

  
};
const getNiveauxByProfConnecte = async (req, res) => {
  const id_utilisateur = req.user.id; // vient du token JWT

  try {
    const niveaux = await ProfModule.getNiveauxByUtilisateur(id_utilisateur);
    res.status(200).json(niveaux);
  } catch (error) {
    console.error("Erreur getNiveauxByProfConnecte :", error);
    res.status(500).json({ error: "Erreur lors de la récupération des niveaux du prof." });
  }
};

// ✅ Modules du prof pour un niveau donné
const getModulesByProf = async (req, res) => {
  const id_utilisateur = req.user.id;
  const { id_niveau } = req.params;

  try {
    const modules = await ProfModule.getModulesByUtilisateurAndNiveau(id_utilisateur, id_niveau);
    res.status(200).json(modules);
  } catch (error) {
    console.error("Erreur getModulesByProf :", error);
    res.status(500).json({ error: "Erreur lors de la récupération des modules du prof." });
  }
};

// ✅ Étudiants pour présence (niveau + module du prof)
const getEtudiantsByModuleProf = async (req, res) => {
  const id_utilisateur = req.user.id;
  const { id_niveau, ref_module } = req.params;

  try {
    const etudiants = await ProfModule.getEtudiantsPourPresence(
      id_utilisateur,
      id_niveau,
      ref_module
    );
    res.status(200).json(etudiants);
  } catch (error) {
    console.error("Erreur getEtudiantsByModuleProf :", error);
    res.status(500).json({ error: "Erreur lors de la récupération des étudiants du module." });
  }
}




module.exports={gettAllProfmod ,createAffectations,getAffectationsByProf,deleteByModule,deleteByNiveau,addSingleAffectation,deleteSingle,getModulesByProf,getEtudiantsByModuleProf,getNiveauxByProfConnecte,getModulesByProf,getEtudiantsByModuleProf}