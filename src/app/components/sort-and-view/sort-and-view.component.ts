import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sort-and-view-bar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './sort-and-view.component.html',
  styleUrls: ['./sort-and-view.component.css']
})
export class SortAndViewBarComponent {
  @Input() total = 0;
  @Input() sortBy = '';
  @Input() sortOrder: 'asc' | 'desc' = 'asc';
  @Input() view: 'grid' | 'list' = 'grid';

  @Output() sortByChange = new EventEmitter<string>();
  @Output() sortOrderChange = new EventEmitter<'asc' | 'desc'>();
  @Output() viewChange = new EventEmitter<'grid' | 'list'>();

  toggleSortOrder() {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    this.sortOrderChange.emit(this.sortOrder);
  }

  changeSortBy(value: string) {
    this.sortBy = value;
    this.sortByChange.emit(value);
  }

  changeView(mode: 'grid' | 'list') {
    this.view = mode;
    this.viewChange.emit(mode);
  }
}
