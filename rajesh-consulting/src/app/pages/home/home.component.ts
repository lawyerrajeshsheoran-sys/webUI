import { Component, OnInit } from '@angular/core';
import { faGavel, faBalanceScale, faUserTie, faEnvelope } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  faGavel = faGavel;
  faBalanceScale = faBalanceScale;
  faUserTie = faUserTie;
  faEnvelope  = faEnvelope;

  constructor() { }

  ngOnInit() {
  }

}
