import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name = '';
  lastName = '';
  email = '';
  password = '';
  passwordCheck = '';

  submitForm(form: NgForm) {
    if (form.valid && this.password === this.passwordCheck) {
      alert(`Registration is done!\n
Name: ${this.name}\n
Last name: ${this.lastName}\n
Email: ${this.email}`);
      form.resetForm();
    } else {
      alert('Form is invalid!\n');
    }
  }
}
