import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HighlightDirective } from './highlight.directive';
import { UppercasePipe } from './uppercase.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, HighlightDirective, UppercasePipe],
  template: `
    <section class="page">
      <h2>Welcome Home</h2>
      <p>This is the home page.</p>
      <div class="dynamic-list">
        <input [(ngModel)]="newItem" placeholder="Add new item..." (keyup.enter)="addItem()" />
        <button (click)="addItem()" [disabled]="!newItem.trim()">Add</button>
      </div>
      <ul *ngIf="items.length > 0; else emptyList">
        <li *ngFor="let item of items; let i = index" appHighlight="#e6f9ed">
          {{ item | customUppercase }}
          <button class="remove-btn" (click)="removeItem(i)">Remove</button>
        </li>
      </ul>
      <ng-template #emptyList>
        <p class="empty-msg">No items yet. Add one above!</p>
      </ng-template>
    </section>
  `,
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  items: string[] = [];
  newItem = '';

  addItem() {
    const value = this.newItem.trim();
    if (value) {
      this.items.push(value);
      this.newItem = '';
    }
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
  }
}
