import { Component, OnInit } from '@angular/core';
import { UserListService } from './user-list.service';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  errorMessage: string | null = null;
  isLoading: boolean = true;

  constructor(private readonly userService:UserListService) {}

  ngOnInit() {
   this.fetchUsers();
  }

  fetchUsers(){
    this.isLoading = true;
    this.errorMessage = "";

    this.userService.getUsers().subscribe({
      next: (loadedUsers)=>{
        this.users = loadedUsers;
        this.isLoading  = false
      },
      error:(err) =>{
        this.errorMessage = err?.message || "Something went wrong";
        this.isLoading = false;
      }
    })
  }
}