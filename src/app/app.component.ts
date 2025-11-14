// import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [RouterOutlet],
//   templateUrl: './app.component.html',
//   styleUrl: './app.component.css'
// })
// export class AppComponent {
//   title = 'cre-property-finder';
// }

import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  // Wherever <app-root> appears, load this
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `
  <!-- Show the active page here → <router-outlet> showing based on current url -->
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}
