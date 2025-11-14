import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-compare-bar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './compare-bar.component.html',
})
export class CompareBarComponent {
  @Input() selected: any[] = [];
  @Output() compare = new EventEmitter<void>();
  @Output() clear = new EventEmitter<void>();
  @Output() removeProperty = new EventEmitter<string>();

  onCompareClick() {
    this.compare.emit();
  }

  onClearClick() {
    this.clear.emit();
  }

  onRemoveClick(id: string) {
    this.removeProperty.emit(id);
  }
}
