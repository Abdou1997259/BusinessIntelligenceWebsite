import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './components/header/header';
import { HeroSection } from './components/hero-section/hero-section';
import { Footer } from './components/footer/footer';
import { Contactus } from './components/contactus/contactus';
import { Aboutus } from './components/aboutus/aboutus';
import { Services } from './components/services/services';
import { OurVision } from './components/our-vision/our-vision';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
@NgModule({
  declarations: [
    App,
    Header,
    HeroSection,
    Footer,
    Contactus,
    Aboutus,
    Services,
    OurVision,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FontAwesomeModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection()
  ],
  bootstrap: [App]
})
export class AppModule { }
