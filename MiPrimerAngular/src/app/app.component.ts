import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

interface Product {
  id: number; name: string; category: string; price: number; rating: number; badge?: string; image: string; description: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
})
export class AppComponent {
  readonly categories = ['Todo', 'Casa', 'Escritorio', 'Cocina', 'Bienestar'];
  readonly products: Product[] = [
    { id: 1, name: 'Lámpara Lumen', category: 'Casa', price: 89, rating: 4.9, badge: 'Favorito', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85', description: 'Luz cálida, estructura de latón y una silueta serena.' },
    { id: 2, name: 'Jarra Calma', category: 'Cocina', price: 42, rating: 4.8, image: 'https://images.unsplash.com/photo-1572119865084-43c285814d63?auto=format&fit=crop&w=900&q=85', description: 'Cerámica artesanal para servir tus momentos lentos.' },
    { id: 3, name: 'Cuaderno Atlas', category: 'Escritorio', price: 24, rating: 4.7, badge: 'Nuevo', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85', description: 'Papel ahuesado y cubierta de lino para ideas duraderas.' },
    { id: 4, name: 'Vela Umbral', category: 'Bienestar', price: 28, rating: 4.9, image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85', description: 'Cedro, higo y 40 horas de una atmósfera tranquila.' },
    { id: 5, name: 'Bandeja Alba', category: 'Casa', price: 56, rating: 4.6, image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85', description: 'Madera de nogal para ordenar lo que importa.' },
    { id: 6, name: 'Taza Nube', category: 'Cocina', price: 19, rating: 4.8, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85', description: 'El café de cada día, en una pieza hecha a mano.' },
  ];
  search = signal(''); category = signal('Todo'); sort = signal('featured'); cartCount = signal(0); cartOpen = signal(false);
  filteredProducts = computed(() => {
    const term = this.search().toLowerCase();
    const result = this.products.filter(p => (this.category() === 'Todo' || p.category === this.category()) && `${p.name} ${p.description}`.toLowerCase().includes(term));
    return [...result].sort((a, b) => this.sort() === 'price-low' ? a.price - b.price : this.sort() === 'price-high' ? b.price - a.price : b.rating - a.rating);
  });
  addToCart() { this.cartCount.update(value => value + 1); }
  toggleCart() { this.cartOpen.update(open => !open); }
}
