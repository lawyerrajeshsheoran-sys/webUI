import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contact = {
    name: '',
    email: '',
    message: ''
  };

  submitted = false;

  submitForm() {
    if (this.contact.name && this.contact.email && this.contact.message) {
      this.submitted = true;

      // Placeholder: You could send the form data to a backend or email service here.
      console.log('Contact form submitted:', this.contact);
    }
  }
}
