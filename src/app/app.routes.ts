// import { Routes } from '@angular/router';
// import { PropertyListComponent } from './pages/property-list/property-list.component';

// export const routes: Routes = [
//     { path: '', component: PropertyListComponent }
// ];

import { Routes } from '@angular/router';
import { SavedPropertiesComponent } from './pages/saved-properties/saved-properties.component';
import { PropertyListComponent } from './pages/property-list/property-list.component';

export const routes: Routes = [
  { path: '', component: PropertyListComponent },
  { path: 'saved', component: SavedPropertiesComponent },
];
