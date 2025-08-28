import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section class="page">
      <h2>Contact</h2>
      <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" novalidate>
        <div class="form-group">
          <label for="name">Name</label>
          <input id="name" formControlName="name" type="text" />
          <div class="error" *ngIf="contactForm.get('name')?.touched && contactForm.get('name')?.invalid">
            Name is required.
          </div>
        </div>
        <div class="form-group">
          <label for="email">Email</label>
          <input id="email" formControlName="email" type="email" />
          <div class="error" *ngIf="contactForm.get('email')?.touched && contactForm.get('email')?.invalid">
            <span *ngIf="contactForm.get('email')?.errors?.['required']">Email is required.</span>
            <span *ngIf="contactForm.get('email')?.errors?.['email']">Enter a valid email.</span>
          </div>
        </div>
        <div class="form-group">
          <label for="message">Message</label>
          <textarea id="message" formControlName="message" rows="4"></textarea>
          <div class="error" *ngIf="contactForm.get('message')?.touched && contactForm.get('message')?.invalid">
            Message is required.
          </div>
        </div>
        <button type="submit" [disabled]="contactForm.invalid">Send</button>
      </form>
      <div class="success" *ngIf="submitted">
        Thank you for your message!
      </div>
    </section>
  `,
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contactForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.submitted = true;
      this.contactForm.reset();
    }
  }
}
