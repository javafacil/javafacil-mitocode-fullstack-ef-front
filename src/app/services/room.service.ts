import { Injectable, signal } from '@angular/core';
import { GenericService } from './generic.service';
import { Room } from '../model/room';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class RoomService extends GenericService<Room> {
  protected override url: string = `${environment.HOST}/v1/rooms`;

  private readonly _rooms = signal<Room[]>([]);
  private readonly _message = signal<string>('');
  
  readonly $roomsChange = this._rooms.asReadonly();
  readonly $messageChange = this._message.asReadonly();

  setRoomChange(rooms: Room[]){
    this._rooms.set(rooms);
  }

  setMessageChange(message: string){
    this._message.set(message);
  }
}
