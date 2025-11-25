const express = require("express")

const{getAllutilisateurs,createUtilisateur,updateUtilisateur, deleteUtilisateur,getProfs }=require("../controllers/utilisateursController")

const router=express.Router()

router.get('/',getAllutilisateurs)
router.post('/',createUtilisateur)
router.put('/:id', updateUtilisateur);
router.delete('/:id', deleteUtilisateur);
router.get('/profs', getProfs);


module.exports=router
