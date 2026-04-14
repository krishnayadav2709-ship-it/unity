import { Component } from '@angular/core';
import { AfterViewInit, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})



export class Hero implements AfterViewInit {
  
 @ViewChild('heroVideo') video!: ElementRef<HTMLVideoElement>;

  async ngAfterViewInit() {
    const vid = this.video.nativeElement;

    try {
      vid.muted = true;
      await vid.play();
    } catch (error) {
      console.log("Video autoplay failed:", error);
    }
  }

}