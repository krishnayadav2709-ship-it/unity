import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-detail3',
  imports: [],
  templateUrl: './detail3.html',
  styleUrl: './detail3.css',
})
export class Detail3 {
   @ViewChild('myVideo') video!: ElementRef<HTMLVideoElement>;
    ngAfterViewInit() {
    this.playVideo();
  }

  playVideo() {
    const vid = this.video.nativeElement;

    vid.muted = true; // ensure muted
    vid.play().catch(err => {
      console.log('Autoplay blocked:', err);
    });
  }

}
