import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root'
})
export class SEOService {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  updateTitle(title: string) {
    const defaultTitle = 'Shree Harshadi High School, Velvad';
    this.titleService.setTitle(title ? `${title} | ${defaultTitle}` : defaultTitle);
  }

  updateMetaDescription(description: string) {
    this.metaService.updateTag({
      name: 'description',
      content: description || 'Official portal of Shree Harshadi High School, Velvad, Panchmahal, Gujarat. Providing quality GSEB Gujarati medium education since 1984.'
    });
  }

  updateKeywords(keywords: string[]) {
    this.metaService.updateTag({
      name: 'keywords',
      content: keywords.join(', ')
    });
  }
}
