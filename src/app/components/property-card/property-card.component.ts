import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-property-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './property-card.component.html',
  styleUrls: ['./property-card.component.css'],
})
export class PropertyCardComponent implements OnInit {

  @Input() property: any;
  @Input() selected = false;
  @Input() isSaved = false;

  // FIX: rename output
  @Output() select = new EventEmitter<any>();

  @Output() savedChange = new EventEmitter<void>();

  DEFAULT_IMG =
    'https://www.stewart.com/en/media_1046c2909e7e50ed4c4342e0b04a3c008aebaa51b.jpeg?width=750&format=jpeg&optimize=medium';

  imgSrc = this.DEFAULT_IMG;
  totalPrice = 0;
  location = '';

  ngOnInit() {
    if (this.property) {
      this.imgSrc = this.property.images?.[0] || this.DEFAULT_IMG;
      const price = this.property.price_per_sqft || 0;
      const sqft = this.property.total_sqft || 0;
      this.totalPrice = price * sqft;

      this.location = this.property.address
        ? `${this.property.address.street}, ${this.property.address.city}, ${this.property.address.state} ${this.property.address.zip}`
        : 'Location N/A';
    }

    const savedList = JSON.parse(localStorage.getItem('savedProperties') || '[]');
    this.isSaved = savedList.includes(this.property.id);
  }

  handleSave() {
    const savedList = JSON.parse(localStorage.getItem('savedProperties') || '[]');

    if (this.isSaved) {
      const updated = savedList.filter((id: string) => id !== this.property.id);
      localStorage.setItem('savedProperties', JSON.stringify(updated));
      this.isSaved = false;
    } else {
      const updated = [...savedList, this.property.id];
      localStorage.setItem('savedProperties', JSON.stringify(updated));
      this.isSaved = true;
    }

    this.savedChange.emit();
  }

  handleImageError() {
    this.imgSrc = this.DEFAULT_IMG;
  }

  // FIX HERE
  handleSelect() {
    this.selected = !this.selected;
    this.select.emit(this.property);
  }
}
