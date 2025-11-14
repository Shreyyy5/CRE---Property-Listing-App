import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PropertyCardComponent } from '../../components/property-card/property-card.component';
import { CompareBarComponent } from '../../components/compare-bar/compare-bar.component';
import { CompareModalComponent } from '../../components/compare-modal/compare-modal.component';
import data from '../../../assets/properties.json';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-saved-properties',
  standalone: true,
  imports: [
    CommonModule,
    PropertyCardComponent,
    CompareBarComponent,
    CompareModalComponent,
    HeaderComponent,
  ],
  templateUrl: './saved-properties.component.html',
})
export class SavedPropertiesComponent implements OnInit {
  savedIds: string[] = [];
  savedProperties: any[] = [];
  selected: any[] = [];
  showCompareModal = false;

  constructor(public router: Router) {}

  ngOnInit() {
    const stored = localStorage.getItem('savedProperties');
    this.savedIds = stored ? JSON.parse(stored) : [];
    this.savedProperties = data.filter((p: any) =>
      this.savedIds.includes(p.id)
    );
  }

  isSelected(property: any): boolean {
    return this.selected.some((p) => p.id === property.id);
  }

  toggleSelect(property: any) {
    const exists = this.isSelected(property);
    if (exists) {
      this.selected = this.selected.filter((p) => p.id !== property.id);
    } else if (this.selected.length < 4) {
      this.selected.push(property);
    }
  }

  removeProperty(id: string) {
    this.selected = this.selected.filter((p) => p.id !== id);
  }

  clearSelection() {
    this.selected = [];
  }

  openCompareModal() {
    if (this.selected.length >= 2) this.showCompareModal = true;
  }

  closeCompareModal() {
    this.showCompareModal = false;
  }
}
