import { Component, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html'
})
export class App {

  protected readonly title = signal('This is the Angular Microfrontend Host!');

  subTitle = signal("An error occurred while loading the manifest...");
  manifest = signal("No loaded manifest...");

  loadManifest(){
    fetch('assets/manifest.json')
      .then(response => response.json())
      .then(data => {
        this.subTitle.set("This are the loaded manifest contents:");
        this.manifest.set(JSON.stringify(data));
      })
      .catch(error => {
        console.error('Error loading manifest in the frontend:', error)
        this.subTitle.set("Couldn't load the manifest...");
      });
  }
  constructor() {
    effect(() => {
      this.loadManifest();
    });
  }

}
