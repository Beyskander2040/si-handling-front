import { Component, OnInit, ViewChild } from '@angular/core';
import { ModalConfig, ModalComponent } from '../../_metronic/partials';
import { AuthHTTPService } from 'src/app/modules/auth/services/auth-http';
import { AuthService } from 'src/app/modules/auth';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
    standalone: false
})
export class DashboardComponent implements OnInit {
  modalConfig: ModalConfig = {
    modalTitle: 'Modal title',
    dismissButtonLabel: 'Submit',
    closeButtonLabel: 'Cancel'
  };
  @ViewChild('modal') private modalComponent: ModalComponent;
  constructor(private authService:AuthService) {}

  async openModal() {
    return await this.modalComponent.open();
  }
  ngOnInit(): void {
  console.log("➡️ Dashboard init, currentUser =", this.authService.currentUserValue);
  this.authService.currentUser$.subscribe(user => {
    console.log("👤 currentUser$ update:", user);
  });
}
}
