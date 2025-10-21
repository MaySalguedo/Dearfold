import { Component, OnInit } from '@angular/core';
import { HeaderService } from '@feature/services/header/header.service';
import { AuthService } from '@auth/auth.service';
import { TokenService } from '@token/token.service';
import { User } from '@user/entity/user.entity';
import { Issued } from '@models/issued.model';

@Component({

	selector: 'app-home',
	templateUrl: 'home.page.html',
	styleUrls: ['home.page.scss'],
	standalone: false,

}) export class HomePage implements OnInit {

	public user: User & Issued | undefined;

	public constructor(private headerService: HeaderService) {

		this.headerService.show('Home');

	}

	public ngOnInit(): void {}

}