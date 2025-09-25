import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-journals',
  templateUrl: './journals.component.html',
  styleUrls: ['./journals.component.scss']
})
export class JournalsComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  blogs = [
    {
      title: 'Navigating Corporate Law in 2025',
      date: 'September 10, 2025',
      content: 'A comprehensive guide for businesses tackling evolving legal challenges.'
    },
    {
      title: 'The Role of Legal Tech in Modern Law Firms',
      date: 'August 22, 2025',
      content: 'Explore how technology is reshaping legal services and consulting.'
    }
  ];

}
