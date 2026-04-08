import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-word-counter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './word-counter.html',
})
export class WordCounter {
  text: string = '';
  words: number = 0;
  sentences: number = 0;
  characters: number = 0;

  analyzeText() {
    this.characters = this.text.length;

    this.words = this.text.trim()
      ? this.text.trim().split(/\s+/).length
      : 0;

    this.sentences = this.text
      ? this.text.split(/[.!?]+/).filter(s => s.trim().length > 0).length
      : 0;
  }

  toUpper() {
    this.text = this.text.toUpperCase();
    this.analyzeText();
  }

  toLower() {
    this.text = this.text.toLowerCase();
    this.analyzeText();
  }

  clearText() {
    this.text = '';
    this.analyzeText();
  }
}