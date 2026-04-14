import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-detail6',
  imports: [CommonModule],
  templateUrl: './detail6.html',
  styleUrl: './detail6.css',
})
export class Detail6 {

    cards = [
    {
      title: 'Documentation',
      description: 'Harness the full power of Unity with detailed Manual and Scripting API reference. Find answers, deepen your understanding, and enhance your projects.',
      buttonText: 'ACCESS NOW',
      image: 'assets/d16.jpg'
    },
    {
      title: 'Learn with Unity',
      description: 'Start learning today with Unity Learn, your free path to mastering real-time 3D. Take courses and tutorials using hands-on projects.',
      buttonText: 'START LEARNING',
      image: 'assets/d26.jpg'
    },
    {
      title: 'Discussions',
      description: 'Unity Discussions is a space where creators of all levels can ask questions, collaborate, and stay up to date.',
      buttonText: 'JOIN NOW',
      image: 'assets/d36.jpg'
    }
  ];

}
