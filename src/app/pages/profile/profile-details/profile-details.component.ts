import { AfterViewInit, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserServiceTest } from '../../user/services/user-service-test';
import { IProfile, ProfileService } from '../services/profile-service';

@Component({
  selector: 'app-profile-details',
  templateUrl: './profile-details.component.html',
  styleUrls: ['./profile-details.component.scss'],
  standalone: false

})
export class ProfileDetailsComponent implements OnInit, AfterViewInit {
  isCollapsed: boolean;
    profile: IProfile = { id: 0, nom: '', codeProfil: '',etat:'',roleCodes:[],created_at:'' };
  

 
 constructor(
    private profileservice: ProfileService,
    private route: ActivatedRoute,
    private changeDetectorRef: ChangeDetectorRef
  ) { }

   ngOnInit(): void {
      const id = Number(this.route.snapshot.paramMap.get('id'));
      this.profileservice.getProfileById(id).subscribe((res: IProfile) => {
        this.profile = res;
        this.changeDetectorRef.detectChanges();
      });
    }
  
    ngAfterViewInit(): void {
    }
  
}
