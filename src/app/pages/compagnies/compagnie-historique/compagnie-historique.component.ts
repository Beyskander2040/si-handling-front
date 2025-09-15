import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CompagniesServiceTest, ModificationHistorique } from '../Service/compagnies-service-test';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap, of } from 'rxjs';

@Component({
  selector: 'app-compagnie-historique',
  templateUrl: './compagnie-historique.component.html',
  styleUrls: ['./compagnie-historique.component.scss'],
  standalone: false

})
export class CompagnieHistoriqueComponent implements OnInit {
  compagnieId!: number;
  historique: ModificationHistorique[] = [];
  loading = true;
  errorMessage: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private compagniesService: CompagniesServiceTest
  ) {
    this.router.routeReuseStrategy.shouldReuseRoute = () => false;
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.compagnieId = +id;
        this.loadData();
      }
    });
  }

  loadData(): void {
    this.loading = true;
    this.compagniesService.getHistoriqueByCompagnieId(this.compagnieId).subscribe({
      next: (data) => {
        console.log('[Historique] Response:', data);
        this.historique = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Erreur lors du chargement de l\'historique.';
        this.loading = false;
      }
    });
  }

  formatJsonDiff(jsonString: string): string {
    try {
      const obj = JSON.parse(jsonString);
      return JSON.stringify(obj, null, 2);
    } catch {
      return jsonString;
    }
  }
  getDifferences(beforeJson: string, afterJson: string): { key: string, before: any, after: any }[] {
  try {
    const before = JSON.parse(beforeJson || '{}');
    const after = JSON.parse(afterJson || '{}');
    const diffs: any[] = [];

    Object.keys({ ...before, ...after }).forEach(key => {
      if (before[key] !== after[key]) {
        diffs.push({
          key,
          before: before[key] ?? '-',
          after: after[key] ?? '-'
        });
      }
    });

    return diffs;
  } catch {
    return [];
  }
}

}