import { AfterViewInit, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CompagnieAerienneDTO, CompagniesServiceTest } from '../Service/compagnies-service-test';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-compagnie-details',
  templateUrl: './compagnie-details.component.html',
  styleUrls:[ './compagnie-details.component.scss'],
    standalone: false
})
export class CompagnieDetailsComponent implements OnInit, AfterViewInit {
  isCollapsed: boolean;
 Icomagnie: CompagnieAerienneDTO = { id: 0, nom: '',logo:'',codeIata:'',codeIcao:'' ,pays:'',type:'',adresseOperationnelle:'',statut:'',dateCreationSI:'',remarques:'', contacts: [
  {
    nom: '',
    fonction: '',
    email: '',
    telephone: ''
  }
]};  

 
 constructor(
    private profileservice: CompagniesServiceTest,
    private route: ActivatedRoute,
    private changeDetectorRef: ChangeDetectorRef
  ) { }

   ngOnInit(): void {
      const id = Number(this.route.snapshot.paramMap.get('id'));
      this.profileservice.getCompagnieById(id).subscribe((res: CompagnieAerienneDTO) => {
        this.Icomagnie = res;
        this.changeDetectorRef.detectChanges();
      });
    }
  
    ngAfterViewInit(): void {
    }
  
}
 {

}
