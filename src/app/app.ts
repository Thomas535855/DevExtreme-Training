import {ChangeDetectorRef, Component, signal, ViewChild} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DxDataGridComponent, DxLookupComponent, DxTabsComponent, DxTextBoxComponent } from 'devextreme-angular';
import { DxiItemComponent, DxoDropDownOptionsComponent } from 'devextreme-angular/ui/nested';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    DxTextBoxComponent,
    DxLookupComponent,
    DxoDropDownOptionsComponent,
    DxTabsComponent,
    DxiItemComponent,
    NgIf,
    DxDataGridComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  @ViewChild(DxDataGridComponent, { static: false }) dataGrid?: DxDataGridComponent;

  // Lookup
  protected readonly title = signal('DevExtreme-Training');
  employees = [
    { id: 1, name: 'John Heart' },
    { id: 2, name: 'Samantha Bright' },
    { id: 3, name: 'Arthur Morgan' },
    { id: 4, name: 'Robert Regan' },
    { id: 5, name: 'Greta Sims' }
  ];

  logLookupValue(event: any): void {
    const selectedItem = this.employees.find(emp => emp.id === event.value);
    console.log('Lookup value:', selectedItem?.name);
  }

  // Tabs
  selectedTabIndex = 0;
  onTabChange(event: any): void {
    this.selectedTabIndex = event.component.option('selectedIndex');
  }

  // DataGrid
  todos: any[] = [];
  columns: string[] = [];
  pageSize = 10;

  private usingTodos = true;

  constructor(private cdr: ChangeDetectorRef) {
    this.loadTodos();
  }

  loadTodos(): void {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then(response => response.json())
      .then(json => {
        this.todos = [...json.slice(0, 100)];
        this.columns = ['userId', 'id', 'title', 'completed'];

        // Update the grid immediately
        if (this.dataGrid) {
          this.dataGrid.instance.option('dataSource', this.todos);
          this.dataGrid.instance.refresh();
        }
        this.cdr.detectChanges();
      });
  }

  loadPosts(): void {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(json => {
        this.todos = [...json.slice(0, 50)];
        this.columns = ['userId', 'id', 'title', 'body'];

        // Update the grid immediately
        if (this.dataGrid) {
          this.dataGrid.instance.option('dataSource', this.todos);
          this.dataGrid.instance.refresh();
        }
        this.cdr.detectChanges();
      });
  }

  toggleDataSource(): void {
    if (this.usingTodos) {
      this.loadPosts();
    } else {
      this.loadTodos();
    }
    this.usingTodos = !this.usingTodos;
  }

  togglePageSize(): void {
    this.pageSize = this.pageSize === 10 ? 20 : 10;
    this.dataGrid?.instance.option('paging.pageSize', this.pageSize);
  }
}
