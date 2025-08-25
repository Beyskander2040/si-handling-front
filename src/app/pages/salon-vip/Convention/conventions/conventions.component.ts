import { AfterViewInit, Component, EventEmitter, OnInit } from '@angular/core';
import { Config } from 'datatables.net';
import { ConventionDto, ConventionService } from '../Service/ConventionService';
import { Router } from '@angular/router';

@Component({
  selector: 'app-conventions',
  templateUrl: './conventions.component.html',
  styleUrls: ['./conventions.component.scss'],
  standalone:false
})
export class ConventionsComponent implements   OnInit, AfterViewInit{
onDetail(id: number) {
    this.router.navigate(['/apps/SalonVIP/conventions', id]);
}
create() {
throw new Error('Method not implemented.');
}
  datatableConfig: Config = {};
  reloadEvent: EventEmitter<boolean> = new EventEmitter();

  constructor(
    private conventionService: ConventionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeTable();
  }

  ngAfterViewInit(): void {}

  // Redirection vers le formulaire d'update
  onEdit(id: number): void {
    this.router.navigate(['/apps/SalonVIP/conventions/update', id]);
  }

  // Suppression d'une convention
  delete(id: number): void {

    this.conventionService.deleteConvention(id).subscribe({
      next: () => {
        console.log(`Convention ID=${id} supprimée avec succès.`);
        this.reloadEvent.emit(true);
      },
      error: (err) => console.error(`Erreur suppression ID=${id}:`, err)
    });
  }

  // Initialisation du DataTable
  initializeTable(): void {
    this.datatableConfig = {
      serverSide: false,
      ajax: (dataTablesParameters: any, callback: (data: any) => void) => {
        this.conventionService.getAllConventions().subscribe(
          (resp: ConventionDto[]) => {
            const conventions = resp.map((c: ConventionDto) => ({
              id: c.id,
              reference: c.reference,
              organisation: c.organisation,
              dateDebut: c.dateDebut,
              dateFin: c.dateFin,
              active: c.active ? 'Oui' : 'Non',
              conditions: c.conditionsAcces?.map(cond => 
                `${cond.typeCarte} / ${cond.classeVoyage} (${cond.maxInvitationsParJour})`
              ).join(', ') ?? '-'
            }));

            callback({
              data: conventions,
              recordsTotal: conventions.length,
              recordsFiltered: conventions.length
            });
          },
          error => {
            console.error('Erreur chargement conventions', error);
            callback({ data: [], recordsTotal: 0, recordsFiltered: 0 });
          }
        );
      },
      columns: [
        { title: 'Référence', data: 'reference' },
        { title: 'Organisation', data: 'organisation' },
        { title: 'Date début', data: 'dateDebut' },
        { title: 'Date fin', data: 'dateFin' },
        // { title: 'Conditions d’accès', data: 'conditions' },
        { title: 'Active', data: 'active' },
        // {
        //   title: 'Actions',
        //   data: null,
        //   render: (data, type, row) => `
        //     <button class="btn btn-sm btn-primary" onclick="window.dispatchEvent(new CustomEvent('editConvention', { detail: ${row.id} }))">Modifier</button>
        //     <button class="btn btn-sm btn-danger" onclick="window.dispatchEvent(new CustomEvent('deleteConvention', { detail: ${row.id} }))">Supprimer</button>
        //   `
        // }
      ],
      drawCallback: () => {
        // Gestion des clics sur les boutons dynamiques
        
      }
    };
  }
}