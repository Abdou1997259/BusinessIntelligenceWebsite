import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-hero-section',
  standalone: false,
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss'
})
export class HeroSection implements AfterViewInit {
 @ViewChild('bgVideo') bgVideo!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
 const video = this.bgVideo.nativeElement;

    video.muted = true; // must be muted
    video.autoplay = true;
    video.loop = true;

    const tryPlay = () => {
      video.play().catch(err => {
        console.warn('Autoplay blocked:', err);
        // fallback: wait for first click
        document.body.addEventListener('click', () => video.play(), { once: true });
      });
    };

    tryPlay();
  }
}
