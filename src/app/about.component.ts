import { Component } from '@angular/core';
import { UppercasePipe } from './uppercase.pipe';
import { HighlightDirective } from './highlight.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [UppercasePipe, HighlightDirective],
  template: `
    <section class="page">
      <h2>About</h2>
      <p>This app demonstrates <span appHighlight="#e6f9ed">Angular features</span> for learning purposes.</p>
      <ul>
        <li appHighlight="#fffae6">Navigation & Routing</li>
        <li appHighlight="#e6f9ed">Forms & Validation</li>
        <li appHighlight="#e6f9ed">Data Binding & Directives</li>
        <li appHighlight="#e6f9ed">Custom <span>{{ 'pipes' | customUppercase }}</span> & Directives</li>
        <li appHighlight="#e6f9ed">Responsive Design</li>
      </ul>
      <p><strong>Author:</strong> <span appHighlight="#e6f9ed">Your Name</span></p>
    </section>
  `,
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {}
