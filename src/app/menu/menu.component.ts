import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu',
  imports: [MatButton, MatMenuModule, RouterLink],
  templateUrl: './menu.component.html',
})
export class MenuComponent {}
