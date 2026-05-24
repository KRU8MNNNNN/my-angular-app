import { Component, inject } from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-details',
  standalone: true,
  templateUrl: './details.html',
  styleUrls: ['./details.css']
})
export class Details {

  route = inject(ActivatedRoute);

  http = inject(HttpClient);

  car: any;

  ngOnInit() {

    const id = this.route.snapshot.params['id'];

    this.http.get(
      `https://rentcar.stepprojects.ge/api/Car/${id}`
    )
    .subscribe((res: any) => {

      this.car = res;

    });

  }

}