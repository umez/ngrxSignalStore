import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Person } from './models/person.model';
import { patchState, signalState } from '@ngrx/signals';
import { ToolbarComponent } from "./components/toolbar/toolbar.component";
import { QuestionPresenterComponent } from "./components/question-presenter/question-presenter.component";
import { ProgressComponent } from './components/progress/progress.component';
import { DoneComponent } from './components/done/done.component';

@Component({
  imports: [CommonModule, ToolbarComponent, DoneComponent, QuestionPresenterComponent, ProgressComponent],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'nxrx-store-quiz';



}
