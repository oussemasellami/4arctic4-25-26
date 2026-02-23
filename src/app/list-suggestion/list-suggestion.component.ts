import { Component, OnInit } from '@angular/core';
import { Suggestion } from '../models/suggestion';
import { SuggestionService } from '../Services/suggestion.service';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css',
})
export class ListSuggestionComponent implements OnInit {
  listfav: Suggestion[] = [];
  search = '';
  listsuggdatabase: Suggestion[] = [];
  constructor(private suggservice: SuggestionService) {}
  ngOnInit(): void {
    this.suggservice.getAllsugg().subscribe((data: any) => {
      this.listsuggdatabase = data;
    });
  }

  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description:
        "Suggestion pour organiser une journée de team building pour renforcer lesliens entre les membres de l'équipe.",
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 10,
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description:
        'Proposition pour améliorer la gestion des réservations en ligne avec unsystème de confirmation automatique.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0,
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description:
        "Mise en place d'un programme de récompenses pour motiver les employéset reconnaître leurs efforts.",
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      nbLikes: 0,
    },
    {
      id: 4,
      title: "Moderniser l'interface utilisateur",
      description:
        "Refonte complète de l'interface utilisateur pour une meilleure expérienceutilisateur.",
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes: 0,
    },
  ];

  like(sugg: Suggestion) {
    sugg.nbLikes++;
  }
  ajouter(sugg: Suggestion) {
    if (!this.listfav.includes(sugg)) {
      this.listfav.push(sugg);
      console.log(this.listfav);
    }
  }
  searchbytitle() {
    return this.listsuggdatabase.filter((s) =>
      s.title.toLowerCase().includes(this.search.toLowerCase()),
    );
  }

  deletesugg(id: any) {
    console.log('id: ' + id);
    this.suggservice.deletesugg(id).subscribe(()=>{
console.log('deleted!!!');
this.ngOnInit()
    });
    
  }
}
