import { Component, EventEmitter, OnInit, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { UtilisateurService } from "../../service/utilisateur.service";
import { Utilisateur } from "./../../models/utilisateur.model";

@Component({
  selector: "app-teacher-search",
  imports: [CommonModule, FormsModule],
  templateUrl: "./teacher-search.component.html",
  styleUrl: "./teacher-search.component.css",
  standalone: true,
})
export class TeacherSearchComponent implements OnInit {
  @Output() profSelected = new EventEmitter<any>();
  prof: Utilisateur[] = [];
  filterProfs: Utilisateur[] = [];
  searchId = "";
  searchterm = "";
  showDropdown = false;

  constructor(private userService: UtilisateurService) {}

  ngOnInit(): void {
    this.userService.getProfs().subscribe((data) => {
      console.log("📥 Profs reçus:", data);
      this.prof = data;
      this.filterProfs = [...data];
    });
  }

  searchById() {
    const term = String(this.searchId || "").trim();

    this.filterProfs = term
      ? this.prof.filter((p) => p.id_utilisateur?.toString().startsWith(term))
      : [...this.prof];

    this.showDropdown = this.filterProfs.length > 0;
  }

  searchByName() {
    const term = (this.searchterm || "").trim().toLowerCase();

    this.filterProfs = term
      ? this.prof.filter((s) =>
          `${s.nom?.toLowerCase()} ${s.prenom?.toLowerCase()}`.includes(term)
        )
      : [...this.prof];

    this.showDropdown = this.filterProfs.length > 0;
  }

  selectProf(prof: any) {
    this.profSelected.emit(prof);
    this.showDropdown = false;
  }
}
