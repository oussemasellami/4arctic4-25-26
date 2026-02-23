import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { title } from 'node:process';
import { SuggestionService } from '../Services/suggestion.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addform',
  templateUrl: './addform.component.html',
  styleUrl: './addform.component.css',
})
export class AddformComponent implements OnInit {
  suggform!: FormGroup;
constructor(private suggservice:SuggestionService,private router:Router){}

categorie:string[]=[
  'sante','sport','education'
]
  ngOnInit(): void {
    this.suggform = new FormGroup({
      title: new FormControl('',
        [Validators.required,
          Validators.maxLength(10),
          Validators.pattern('^[A-Z][A-Za-z]*$')] ),
      description: new FormControl('', [Validators.required
        ,Validators.minLength(10)
      ]),
      category: new FormControl('', Validators.required),
      date: new FormControl(new Date(), Validators.required),
      status: new FormControl('', [Validators.required,
        Validators.pattern('en-attente')]),
    });
  }

  get description(){
    return this.suggform.get('description')
  }

  add() {
    this.suggservice.Createsugg(this.suggform.value).subscribe(()=>{
      this.router.navigate(['/list'])
      console.log('added!!!')
    })
    console.log(this.suggform.value);
  }
}
