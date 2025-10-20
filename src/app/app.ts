import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

type Article = Readonly<{
  title: string;
  date: string;
  film: string;
  author: string;
  imageUrl: string;
  tint?: string;
}>;

type NavLink = Readonly<{
  label: string;
  href: string;
  active?: boolean;
}>;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly navLinks = signal<NavLink[]>([
    { label: 'INICIO', href: '#inicio', active: true },
    { label: 'ARTICULOS', href: '#articulos' },
    { label: 'RESENAS', href: '#resenas' },
    { label: 'PERFIL', href: '#perfil' }
  ]);

  protected readonly featuredArticle = signal<Article>({
    title: 'El story telling en la iluminacion',
    date: '30 Agosto 2025',
    film: 'La La Land (2017) - Damien Chazelle',
    author: 'ChinoJuegaGod',
    imageUrl:
      'https://www.themoviedb.org/t/p/original/8zvxbl1cketi5AszCAHy8URAhE6.jpg',
    tint: 'rgba(193, 190, 188, 0.75)'
  });

  protected readonly latestArticles = signal<Article[]>([
    {
      title: 'Cual es el arte de no contar nada?',
      date: '29 Agosto 2025',
      film: 'Fallen Leaves (2023) - Aki Kaurismaki',
      author: 'Moscovy_1600',
      imageUrl:
        'https://www.indiewire.com/wp-content/uploads/2023/05/KUOLLEET-LEHDET-2-copy.webp',
      tint: 'rgba(193, 190, 188, 0.75)'
    },
    {
      title: 'El cine de monstruos',
      date: '09 Agosto 2025',
      film: 'Godzilla x Kong (2024) - Adam Wingard',
      author: 'RedNoise',
      imageUrl:
        'https://4kwallpapers.com/images/wallpapers/godzilla-x-kong-the-1920x1200-15314.jpg',
      tint: 'rgba(193, 190, 188, 0.75)'
    },
    {
      title: 'China sabe hacer peliculas!',
      date: '18 Julio 2025',
      film: 'The Killer (1989) - John Woo',
      author: 'LittlePigeon',
      imageUrl:
        'https://thumbnails.odycdn.com/card/s:1280:720/quality:85/plain/https://www.themoviedb.org/t/p/original/sZKk9bbFwyYGHBdxNC7X0lQW0Rc.jpg',
      tint: 'rgba(193, 190, 188, 0.75)'
    },
    {
      title: 'El vacio que hay cuando lo consigues todo',
      date: '18 Julio 2025',
      film: 'La Chimera (2023) - Alice Rohrwacher',
      author: 'ChinoJuegaGod',
      imageUrl:
        'https://movieplayer.net-cdn.it/t/images/2023/04/13/la-chimera-josh-oconnor-alice-rohrwacher_jpg_1400x0_crop_q85.jpg',
      tint: 'rgba(193, 190, 188, 0.75)'
    },
  ]);
}
