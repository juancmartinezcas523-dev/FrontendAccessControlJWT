import { Component, inject, OnInit, OnDestroy, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { LoaderService } from '../../../objetos/servicios/loader/loader.service';
import { LoaderState } from '../../../objetos/modelos/loader.model';

@Component({
  selector: 'app-loader',
  imports: [CommonModule],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.css'
})

export class LoaderComponent implements OnInit, OnDestroy {
  show = false;
  private subscription: Subscription;
  private loaderService = inject(LoaderService);

  ngOnInit(): void {
    this.subscription = this.loaderService.loaderState
    .subscribe((state : LoaderState) => {this.show = state.show});
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
  
}
