const db=require("../config/db")


const ProfModule={
    getAll:async()=>{
        const [rows]=await db.query(`SELECT * FROM profs_modules`)
        return rows
    },
    createAffectation: async (id_prof, ref_module, id_niveau) => {
  // Vérifier si l'affectation existe déjà
  const [existing] = await db.query(
    `SELECT * FROM profs_modules WHERE id_prof = ? AND ref_module = ? AND id_niveau = ?`,
    [id_prof, ref_module, id_niveau]
  );

  if (existing.length > 0) {
    // L'affectation existe déjà, on ne fait rien ou on peut retourner un message
    return { message: "Affectation déjà existante", affectedRows: 0 };
  }

  // Sinon, on insère
  const [result] = await db.query(
    `INSERT INTO profs_modules (id_prof, ref_module, id_niveau, date_affectation)
     VALUES (?, ?, ?, CURDATE())`,
    [id_prof, ref_module, id_niveau]
  );

  return result;
},

getByProf: async (id_prof) => {
  const [rows] = await db.query(
    `SELECT ref_module, id_niveau FROM profs_modules WHERE id_prof = ?`,
    [id_prof]
  );
  return rows;
},
deleteByModule: async (id_prof, ref_module) => {
  const [result] = await db.query(
    `DELETE FROM profs_modules WHERE id_prof = ? AND ref_module = ?`,
    [id_prof, ref_module]
  );
  return result;
},

deleteByNiveau: async (id_prof, id_niveau) => {
  const [result] = await db.query(
    `DELETE FROM profs_modules WHERE id_prof = ? AND id_niveau = ?`,
    [id_prof, id_niveau]
  );
  return result;
},
 deleteSingle: async ({ id_prof, ref_module, id_niveau }) => {
    const sql = `
      DELETE FROM profs_modules 
      WHERE id_prof = ? AND ref_module = ? AND id_niveau = ?
    `;
    return await db.query(sql, [id_prof, ref_module, id_niveau]);
  },
 getNiveauxByUtilisateur: async (id_utilisateur) => {
    const [rows] = await db.query(
      `SELECT DISTINCT n.id_niveau, n.niveau
       FROM profs_modules pm
       JOIN niveau n ON pm.id_niveau = n.id_niveau
       WHERE pm.id_utilisateur = ?
       ORDER BY n.niveau`,
      [id_utilisateur]
    );
    return rows;
  },

  // 2) Modules du prof pour un niveau donné
  getModulesByUtilisateurAndNiveau: async (id_utilisateur, id_niveau) => {
    const [rows] = await db.query(
      `SELECT DISTINCT 
          m.ref_module,
          m.intitule,
          m.nbr_seances,
          d.ref_domaine,
          d.intitule AS domaine
       FROM profs_modules pm
       JOIN modules m  ON pm.ref_module = m.ref_module
       JOIN domaines d ON m.ref_domaine = d.ref_domaine
       WHERE pm.id_utilisateur = ?
         AND pm.id_niveau = ?
       ORDER BY m.intitule`,
      [id_utilisateur, id_niveau]
    );
    return rows;
  },

  // 3) Étudiants d'un prof pour un niveau + module (pour la présence)
  getEtudiantsPourPresence: async (id_utilisateur, id_niveau, ref_module) => {
    const [rows] = await db.query(
      `SELECT 
          e.num_etudiant,
          e.nom,
          e.prenom,
          m.ref_module,
          m.intitule,
          m.nbr_seances AS nombre_seance
       FROM profs_modules pm
       JOIN modules m ON pm.ref_module = m.ref_module
       JOIN etudiants e 
            ON e.id_niveau = pm.id_niveau 
           AND e.id_domaine = m.ref_domaine
       WHERE pm.id_utilisateur = ?
         AND pm.id_niveau = ?
         AND pm.ref_module = ?
       ORDER BY e.nom, e.prenom`,
      [id_utilisateur, id_niveau, ref_module]
    );
    return rows;
  }

}

module.exports=ProfModule