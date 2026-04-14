import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detail1',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detail1.html',
  styleUrls: ['./detail1.css']
})
export class Detail1 {
slides = [
{
image:'assets/s1.jpg',
title:'Unity GDC Product Update',
desc:'Watch the pre-gdc livestream updateand watch new devices on it to show the theme the pre-gdc livestream updateand watch new devices on it to show the theme.'
},
{
image:'assets/s2.jpg',
title:'2026 Unity Game Development Report',
desc:'Discover five trends in game development.the pre-gdc livestream updateand watch new devices on it to show the theme'
},
{
image:'assets/s3.jpg',
title:'Unity Industry News',
desc:'Latest news from Unity ecosystem.the pre-gdc livestream updateand watch new devices on it to show the theme'
},
{
image:'assets/s4.jpg',
title:'Unity AI Tools',
desc:'New AI tools for developersthe pre-gdc livestream updateand watch new devices on it to show the theme.'
}
];

currentIndex = 0;

next(){
if(this.currentIndex < this.slides.length-2){
this.currentIndex++;
}
}

prev(){
if(this.currentIndex > 0){
this.currentIndex--;
}
}

}