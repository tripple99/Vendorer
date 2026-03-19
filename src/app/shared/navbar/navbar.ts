import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenubarModule } from 'primeng/menubar';
import { AvatarModule } from 'primeng/avatar';
import { MenuItem } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { BadgeModule } from 'primeng/badge';
@Component({
  selector: 'app-navbar',
  imports: [CommonModule, MenubarModule, AvatarModule, InputTextModule, BadgeModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  items: MenuItem[] = [];
  ngOnInit() {
    this.items = [
      {
        label: 'Home',
        icon: 'pi pi-home',
        routerLink: '/'
      },
      {
        label: 'Products',
        icon: 'pi pi-box',
        routerLink: '/products'
      },
      {
        label: 'Orders',
        icon: 'pi pi-shopping-cart',
        routerLink: '/orders'
      },
      {
        label: 'Profile',
        icon: 'pi pi-user',
        routerLink: '/profile'
      },
      {
        label: 'Logout',
        icon: 'pi pi-sign-out',
        routerLink: '/logout'
      }
    ];
  }

}
