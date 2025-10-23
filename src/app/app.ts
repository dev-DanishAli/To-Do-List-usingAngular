import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('to-do-list');

  task=''
  taskList:{sNo:number, task:string}[]=[];

  taskAssign(event:Event){
    this.task=(event.target as HTMLInputElement).value;
  }

  addTask(){
      this.taskList.push({sNo:this.taskList.length+1, task:this.task})
      this.task=''
  }

  deleteTask(sNo:number){
    this.taskList = this.taskList.filter((item)=>item.sNo!=sNo);
  }


}
