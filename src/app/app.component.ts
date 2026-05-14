import { Component } from '@angular/core';
import { ResidusListComponent } from './components/residu-list/residu-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ResidusListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly any = new Date().getFullYear();
}
