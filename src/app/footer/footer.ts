import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  imports:[CommonModule],
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrls: ['./footer.css']
})
export class Footer {

  languages = [
    'English', 'Deutsch', '日本語', 'Français',
    'Português', '中文', 'Español', 'Русский', '한국어'
  ];

  sections = [
    {
      title: 'Purchase',
      links: ['Products', 'Unity Ads', 'Unity Asset Store', 'Resellers']
    },
    {
      title: 'Education',
      links: ['Students', 'Educators', 'Institutions', 'Certification', 'Learn', 'Skills Development Program']
    },
    {
      title: 'Download',
      links: ['Unity Hub', 'Download Archive', 'Beta Program']
    },
    {
      title: 'Unity Labs',
      links: ['Labs', 'Publications']
    },
    {
      title: 'Resources',
      links: ['Learn platform', 'Community', 'Documentation', 'Unity QA', 'FAQ', 'Services Status', 'Case Studies', 'Made with Unity']
    },
    {
      title: 'Unity',
      links: ['Our Company', 'Newsletter', 'Blog', 'Events', 'Careers', 'Help', 'Press', 'Partners', 'Investors', 'Affiliates', 'Security', 'Social Impact', 'Inclusion & Diversity', 'Contact us']
    }
  ];

}