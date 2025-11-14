import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { HeaderComponent } from '../../components/header/header.component';
import { SortAndViewBarComponent } from '../../components/sort-and-view/sort-and-view.component';
import { FiltersBarComponent } from '../../components/filters-bar/filters-bar.component';
import { PropertyCardComponent } from '../../components/property-card/property-card.component';
import { CompareBarComponent } from '../../components/compare-bar/compare-bar.component';
import { CompareModalComponent } from '../../components/compare-modal/compare-modal.component';

import propertyData from '../../../assets/properties.json';

@Component({
  selector: 'app-property-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HeaderComponent,
    SortAndViewBarComponent,
    FiltersBarComponent,
    PropertyCardComponent,
    CompareBarComponent,
    CompareModalComponent,
  ],
  templateUrl: './property-list.component.html',
})
export class PropertyListComponent implements OnInit {
  query = '';
  filtersVisible = false;


  // Get all properties from properties.json and store them.
  filters: any = {};
  properties = propertyData;
  filteredProperties = [...propertyData];

  sortBy = '';
  sortOrder: 'asc' | 'desc' = 'asc';
  view: 'grid' | 'list' = 'grid';

  savedProperties: any[] = [];

  selectedProperties: any[] = [];
  showCompareModal = false;

  private debounceTimer: any;

  ngOnInit() {

    // At the start, determine filter ranges from the data.
    // Compute default filter bounds from data and set initial filters
    const prices = this.properties.map((p: any) => p.price_per_sqft || 0).filter(Boolean);
    const sizes = this.properties.map((p: any) => p.total_sqft || 0).filter(Boolean);

    const priceMin = prices.length ? Math.min(...prices) : 0;
    const priceMax = prices.length ? Math.max(...prices) : 10000000;
    const sizeMin = sizes.length ? Math.min(...sizes) : 0;
    const sizeMax = sizes.length ? Math.max(...sizes) : 50000;

    // default filters use these bounds
    this.filters = {
      type: [],
      minPrice: priceMin,
      maxPrice: priceMax,
      minSize: sizeMin,
      maxSize: sizeMax,
      location: '',
      amenities: [],
    };

    this.applyFilters();

    // load saved
    const saved = localStorage.getItem('saved_properties');
    this.savedProperties = saved ? JSON.parse(saved) : [];
  }

  // Called from header hamburger
  toggleFilters() {
    this.filtersVisible = !this.filtersVisible;
  }

  // When FiltersBar emits new filters
  onFiltersChange(newFilters: any) {
    // normalize numbers in case inputs are strings
    const nf = { ...newFilters };
    nf.minPrice = nf.minPrice !== undefined && nf.minPrice !== null ? +nf.minPrice : this.filters.minPrice;
    nf.maxPrice = nf.maxPrice !== undefined && nf.maxPrice !== null ? +nf.maxPrice : this.filters.maxPrice;
    nf.minSize = nf.minSize !== undefined && nf.minSize !== null ? +nf.minSize : this.filters.minSize;
    nf.maxSize = nf.maxSize !== undefined && nf.maxSize !== null ? +nf.maxSize : this.filters.maxSize;

    this.filters = nf;
    this.applyFilters();
    // close mobile drawer after apply (drawer code calls toggle via apply in FiltersBar)
    this.filtersVisible = false;
  }

  applyFilters() {
    this.filteredProperties = this.properties.filter((p: any) => {
      const city = (p.address?.city || '').toString().toLowerCase();
      const type = (p.type || '').toString().toLowerCase();
      const price = p.price_per_sqft || 0;
      const size = p.total_sqft || 0;
      const propertyAmenities = (p.amenities || []).map((a: string) => a.toLowerCase());

      const selectedTypes = (this.filters.type || []).map((t: string) => t.toLowerCase());
      const selectedAmenities = (this.filters.amenities || []).map((a: string) => a.toLowerCase());

      const matchesCity = !this.filters.location || city.includes((this.filters.location || '').toLowerCase());
      const matchesType = selectedTypes.length === 0 || selectedTypes.some((t: string) => type.includes(t));
      const matchesPrice = (this.filters.minPrice === undefined || price >= +this.filters.minPrice)
        && (this.filters.maxPrice === undefined || price <= +this.filters.maxPrice);
      const matchesSize = (this.filters.minSize === undefined || size >= +this.filters.minSize)
        && (this.filters.maxSize === undefined || size <= +this.filters.maxSize);
      const matchesAmenities = selectedAmenities.length === 0 || selectedAmenities.every((a: string) => propertyAmenities.includes(a));

      return matchesCity && matchesType && matchesPrice && matchesSize && matchesAmenities;
    });

    this.sortProperties();
  }

  // Wait 300ms after user stops typing, then search.
  onQueryChange(query: string) {
    clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.query = query.toLowerCase();
      // simple search across title and city then apply filters to results
      this.filteredProperties = this.properties.filter((p: any) => {
        const matchesQuery =
          (p.title || '').toString().toLowerCase().includes(this.query) ||
          (p.address?.city || '').toString().toLowerCase().includes(this.query);
        if (!matchesQuery) return false;

        // apply the same filter checks as applyFilters
        const city = (p.address?.city || '').toString().toLowerCase();
        const type = (p.type || '').toString().toLowerCase();
        const price = p.price_per_sqft || 0;
        const size = p.total_sqft || 0;
        const propertyAmenities = (p.amenities || []).map((a: string) => a.toLowerCase());

        const selectedTypes = (this.filters.type || []).map((t: string) => t.toLowerCase());
        const selectedAmenities = (this.filters.amenities || []).map((a: string) => a.toLowerCase());

        const matchesCity = !this.filters.location || city.includes((this.filters.location || '').toLowerCase());
        const matchesType = selectedTypes.length === 0 || selectedTypes.some((t: string) => type.includes(t));
        const matchesPrice = (this.filters.minPrice === undefined || price >= +this.filters.minPrice)
          && (this.filters.maxPrice === undefined || price <= +this.filters.maxPrice);
        const matchesSize = (this.filters.minSize === undefined || size >= +this.filters.minSize)
          && (this.filters.maxSize === undefined || size <= +this.filters.maxSize);
        const matchesAmenities = selectedAmenities.length === 0 || selectedAmenities.every((a: string) => propertyAmenities.includes(a));

        return matchesCity && matchesType && matchesPrice && matchesSize && matchesAmenities;
      });

      this.sortProperties();
    }, 300);
  }

  onSortByChange(value: string) {
    this.sortBy = value;
    this.sortProperties();
  }

  onSortOrderChange(order: 'asc' | 'desc') {
    this.sortOrder = order;
    this.sortProperties();
  }

  onViewChange(view: 'grid' | 'list') {
    this.view = view;
  }

  private sortProperties() {
    if (!this.sortBy) return;

    const keyMap: any = {
      price: 'price_per_sqft',
      size: 'total_sqft',
      date: 'date_listed',
    };
    const sortKey = keyMap[this.sortBy];

    this.filteredProperties = [...this.filteredProperties].sort((a: any, b: any) => {
      const valA = sortKey === 'date_listed' ? new Date(a[sortKey]).getTime() : (a[sortKey] || 0);
      const valB = sortKey === 'date_listed' ? new Date(b[sortKey]).getTime() : (b[sortKey] || 0);
      const comp = valA > valB ? 1 : valA < valB ? -1 : 0;
      return this.sortOrder === 'asc' ? comp : -comp;
    });
  }

  // compare helpers (unchanged)
  isSelected(id: string): boolean {
    return this.selectedProperties.some((p) => p.id === id);
  }

  toggleSelectProperty(property: any) {
    const exists = this.isSelected(property.id);
    if (exists) {
      this.selectedProperties = this.selectedProperties.filter((p) => p.id !== property.id);
    } else if (this.selectedProperties.length < 4) {
      this.selectedProperties.push(property);
    }
  }

  removeProperty(id: string) {
    this.selectedProperties = this.selectedProperties.filter((p) => p.id !== id);
  }

  clearSelection() {
    this.selectedProperties = [];
  }

  openCompareModal() {
    if (this.selectedProperties.length >= 2) this.showCompareModal = true;
  }
  closeCompareModal() {
    this.showCompareModal = false;
  }

  // saved reload helper (if card emits savedChange)
  reloadSaved() {
    const s = localStorage.getItem('saved_properties');
    this.savedProperties = s ? JSON.parse(s) : [];
  }
}
