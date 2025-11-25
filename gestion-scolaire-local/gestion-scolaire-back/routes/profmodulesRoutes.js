const express = require("express");
const passport = require("passport");
const authMiddleware = passport.authenticate("jwt", { session: false });
const {
  gettAllProfmod,
  createAffectations,
  getAffectationsByProf,
  deleteByModule,
  deleteByNiveau,
  addSingleAffectation,
  deleteSingle,
  getNiveauxByProfConnecte,
  getModulesByProf,
  getEtudiantsByModuleProf,
} = require("../controllers/pofmodulesController");
const router = express.Router();

router.get("/", gettAllProfmod);
router.post("/", createAffectations);
router.get("/:id", getAffectationsByProf);
router.delete("/module", deleteByModule);
router.delete("/niveau", deleteByNiveau);
router.post("/single", addSingleAffectation);
router.delete("/single", deleteSingle);

router.get('/prof/niveaux', authMiddleware, getNiveauxByProfConnecte);
router.get('/prof/niveaux/:id_niveau/modules', authMiddleware, getModulesByProf);
router.get(
  '/prof/niveaux/:id_niveau/modules/:ref_module/etudiants',
  authMiddleware,
  getEtudiantsByModuleProf
);


module.exports = router;
