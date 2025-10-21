import { NgModule } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { UserFormComponent } from './components/user/user-form/user-form.component';

import { SwalService } from './services/swal/swal.service';

@NgModule({

	declarations: [

		UserFormComponent,

	], imports: [

		CommonModule,
		FormsModule,
		IonicModule.forRoot(),
		ReactiveFormsModule,
		RouterModule

	], exports: [

		CommonModule,
		FormsModule,
		IonicModule,
		ReactiveFormsModule,
		RouterModule,
		UserFormComponent

	], providers: [

		SwalService

	]

}) export class SharedModule {}