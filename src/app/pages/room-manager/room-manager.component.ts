import { Component, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { RoomService } from '../../services/room.service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { Room } from '../../model/room';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RoomDialogComponent } from './room-dialog/room-dialog.component';

@Component({
  selector: 'app-room-manager',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatSortModule
  ],
  templateUrl: './room-manager.component.html',
  styleUrl: './room-manager.component.scss',
})
export class RoomManagerComponent {

  private readonly roomsService = inject(RoomService);    
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  
  protected $rooms = this.roomsService.$roomsChange;
  protected $dataSource = signal(new MatTableDataSource<Room>());
  protected displayedColumns: string[] = ['idRoom', 'roomNumber', 'type', 'price', 'price', 'actions'];

  protected $paginator = viewChild(MatPaginator);
  protected $sort = viewChild(MatSort);

  constructor(){
    this.roomsService.findAll().subscribe(data => this.roomsService.setRoomChange(data));
    this.initializeEffects();
  }

  private initializeEffects(){
    effect( () => {
       const data = this.$rooms();
       const p = this.$paginator();
       const s = this.$sort();
       
       const ds = this.$dataSource();
       ds.data = data;
       ds.paginator = p;
       ds.sort = s;
    });

    effect(() => {
      const message = this.roomsService.$messageChange();
      if (message) {
        this.snackBar.open(message, 'INFO', { duration: 2000, horizontalPosition: 'right', verticalPosition: 'top' });
        untracked(() => this.roomsService.setMessageChange(''));
      }
    });    
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    const ds = this.$dataSource();
    ds.filter = filterValue.trim().toLowerCase();
  }

  openDialog(room?: Room){
    this.dialog.open(RoomDialogComponent, {
      width: '650px',
      data: room,
      disableClose: true
    });
  }
}
