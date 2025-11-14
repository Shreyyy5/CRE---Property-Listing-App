import { Component, Input, Output, EventEmitter, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnDestroy {
  @Input() query: string = '';
  @Output() queryChange = new EventEmitter<string>();
  @Output() onOpenFilters = new EventEmitter<void>();

  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor() {
    // ✅ Debounce setup: emits only when user stops typing for 400ms
    this.searchSubject
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe((query) => {
        this.queryChange.emit(query.trim());
      });
  }

  handleInput(event: Event) {
    const input = (event.target as HTMLInputElement).value;
    this.query = input;
    this.searchSubject.next(input);
  }

  openFilters() {
    this.onOpenFilters.emit();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
