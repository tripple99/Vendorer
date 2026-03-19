import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
  categories = [
    {
      name: 'Smart TV',
      image: 'https://img.icons8.com/isometric/100/monitor.png',
      count: '9 items',
    },
    {
      name: 'Speaker',
      image: 'https://img.icons8.com/isometric/100/speaker.png',
      count: '3 items',
    },
    { name: 'Tablets', image: 'https://img.icons8.com/isometric/100/tablet.png', count: '4 items' },
    {
      name: 'Airpods',
      image: 'https://img.icons8.com/isometric/100/airpods.png',
      count: '2 items',
    },
    {
      name: 'Smartwatches',
      image: 'https://img.icons8.com/isometric/100/smartwatch.png',
      count: '10 items',
    },
    {
      name: 'Smart Phones',
      image: 'https://img.icons8.com/isometric/100/iphone-x.png',
      count: '8 items',
    },
    {
      name: 'Headphones',
      image: 'https://img.icons8.com/isometric/100/headphones.png',
      count: '2 items',
    },
    { name: 'Laptops', image: 'https://img.icons8.com/isometric/100/laptop.png', count: '6 items' },
  ];

  trendingProducts = [
    {
      name: 'MacBook Pro',
      price: '$2,499.00',
      image: 'https://img.icons8.com/isometric/200/laptop.png',
      sale: true,
    },
    {
      name: 'iPhone 15 Pro',
      price: '$999.00',
      image: 'https://img.icons8.com/isometric/200/iphone-x.png',
      sale: false,
    },
    {
      name: 'Galaxy Watch 6',
      price: '$299.00',
      image: 'https://img.icons8.com/isometric/200/smartwatch.png',
      sale: true,
    },
    {
      name: 'AirPods Max',
      price: '$549.00',
      image: 'https://img.icons8.com/isometric/200/headphones.png',
      sale: false,
    },
  ];
}
