import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule], // ✅ add FormsModule here
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  searchQuery = '';
  selectedCity = '';
  propertyType = '';

  cities = ['Bangalore', 'Mumbai', 'Delhi'];
  types = ['Apartment', 'Villa', 'Office'];

  onSearch() {
    console.log('Search Query:', this.searchQuery);
    console.log('Selected City:', this.selectedCity);
    console.log('Property Type:', this.propertyType);
  }
}
