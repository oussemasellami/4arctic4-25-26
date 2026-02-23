import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { SuggestionService } from '../Services/suggestion.service';
import { Router } from '@angular/router';
import { Suggestion } from '../models/suggestion';
@Component({
  selector: 'app-update',
  templateUrl: './update.component.html',
  styleUrl: './update.component.css',
})
export class UpdateComponent implements OnInit {
  id: any;

  suggform!: FormGroup;
  constructor(
    private suggservice: SuggestionService,
    private router: Router,
    private act: ActivatedRoute,
  ) {}


  categorie: string[] = ['sante', 'sport', 'education'];

  ngOnInit(): void {
    this.id = this.act.snapshot.params['id'];

    this.suggform = new FormGroup({
      title: new FormControl('', [
        Validators.required,
        Validators.maxLength(10),
        Validators.pattern('^[A-Z][A-Za-z]*$'),
      ]),
      description: new FormControl('', [
        Validators.required,
        Validators.minLength(10),
      ]),
      category: new FormControl('', Validators.required),
      date: new FormControl(new Date(), Validators.required),
      status: new FormControl('', [
        Validators.required,
        Validators.pattern('acceptee'),
      ]),
    });

    this.suggservice.getsugg(this.id).subscribe((data:any)=>{
      this.listsugg=data
      this.suggform.patchValue(this.listsugg as any)
console.log(data)
    })
  }
  listsugg:Suggestion=new Suggestion
  get description() {
    return this.suggform.get('description');
  }

  update() {
    this.suggservice.updatesugg(this.id, this.suggform.value).subscribe(() => {
      console.log('updeted');

      this.router.navigate(['/list']);
    });
  }
}
