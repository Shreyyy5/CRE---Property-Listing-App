import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filters-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filters-bar.component.html',
})
export class FiltersBarComponent implements OnInit {
  @Input() filters: any = {};
  @Input() allProperties: any[] = [];
  @Input() total: number = 0;
  @Output() filtersChange = new EventEmitter<any>();

  propertyTypes = ['Office', 'Warehouse', 'Retail', 'Industrial'];
  cities: string[] = [];

  amenities = [
    'Parking', 'Conference Rooms', 'Fiber Optic', 'Natural Light', 'Security',
    'Generator Backup', 'Reception Area', 'Handicap Accessible', 'Sprinkler System',
    'Loading Dock', 'Fire Safety', 'Truck Access', 'Retail Frontage',
    'Elevator', 'Drive-Through', 'Restrooms',
  ];

  priceMin = 0;
  priceMax = 10000000;
  sizeMin = 0;
  sizeMax = 50000;

  tempFilters: any = {
    type: [],
    minPrice: 0,
    maxPrice: 10000000,
    minSize: 0,
    maxSize: 50000,
    location: '',
    amenities: [],
  };

  ngOnInit() {
    this.tempFilters = { ...this.tempFilters, ...this.filters };

    const prices = this.allProperties
      .map(p => +p.price_per_sqft)
      .filter(v => !isNaN(v));

    const sizes = this.allProperties
      .map(p => +p.total_sqft)
      .filter(v => !isNaN(v));

    this.priceMin = prices.length ? Math.min(...prices) : 0;
    this.priceMax = prices.length ? Math.max(...prices) : 10000000;

    this.sizeMin = sizes.length ? Math.min(...sizes) : 0;
    this.sizeMax = sizes.length ? Math.max(...sizes) : 50000;

    // Correct numbers only
    this.tempFilters.minPrice = +this.tempFilters.minPrice || this.priceMin;
    this.tempFilters.maxPrice = +this.tempFilters.maxPrice || this.priceMax;

    this.tempFilters.minSize = +this.tempFilters.minSize || this.sizeMin;
    this.tempFilters.maxSize = +this.tempFilters.maxSize || this.sizeMax;

    this.cities = Array.from(
      new Set(
        this.allProperties
          .map(p => p.address?.city)
          .filter(c => !!c)
      )
    ).sort();
  }

  toggleType(type: string) {
    const idx = this.tempFilters.type.indexOf(type);
    idx > -1
      ? this.tempFilters.type.splice(idx, 1)
      : this.tempFilters.type.push(type);
  }

  toggleAmenity(amenity: string) {
    const idx = this.tempFilters.amenities.indexOf(amenity);
    idx > -1
      ? this.tempFilters.amenities.splice(idx, 1)
      : this.tempFilters.amenities.push(amenity);
  }

  applyFilters() {
    this.tempFilters.minPrice = +this.tempFilters.minPrice;
    this.tempFilters.maxPrice = +this.tempFilters.maxPrice;

    this.tempFilters.minSize = +this.tempFilters.minSize;
    this.tempFilters.maxSize = +this.tempFilters.maxSize;

    if (this.tempFilters.minPrice > this.tempFilters.maxPrice) {
      [this.tempFilters.minPrice, this.tempFilters.maxPrice] = [
        this.tempFilters.maxPrice,
        this.tempFilters.minPrice,
      ];
    }

    if (this.tempFilters.minSize > this.tempFilters.maxSize) {
      [this.tempFilters.minSize, this.tempFilters.maxSize] = [
        this.tempFilters.maxSize,
        this.tempFilters.minSize,
      ];
    }

    this.filtersChange.emit(this.tempFilters);
  }


  resetFilters() {
    this.tempFilters = {
      type: [],
      minPrice: this.priceMin,
      maxPrice: this.priceMax,
      minSize: this.sizeMin,
      maxSize: this.sizeMax,
      location: '',
      amenities: [],
    };

    this.filtersChange.emit(this.tempFilters);
  }
}
