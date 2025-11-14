import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-compare-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './compare-modal.component.html',
})
export class CompareModalComponent {
  @Input() properties: any[] = [];
  @Output() close = new EventEmitter<void>();

  DEFAULT_IMG =
    'https://www.stewart.com/en/media_1046c2909e7e50ed4c4342e0b04a3c008aebaa51b.jpeg?width=750&format=jpeg&optimize=medium';

  get bestPrice(): number {
    return Math.min(...this.properties.map((x) => x.price_per_sqft || 0));
  }

  get bestSize(): number {
    return Math.max(...this.properties.map((x) => x.total_sqft || 0));
  }

  get newest(): number {
    return Math.max(
      ...this.properties.map((x) =>
        new Date(x.date_listed).getTime()
      )
    );
  }

  isNewest(date: string): boolean {
  return new Date(date).getTime() === this.newest;
}


  onCloseClick() {
    this.close.emit();
  }

  onImageError(event: Event): void {
  const img = event.target as HTMLImageElement | null;
  if (img) {
    img.src = this.DEFAULT_IMG;
  }
}

}
