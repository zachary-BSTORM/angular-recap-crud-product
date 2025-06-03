import { Routes } from '@angular/router';
import { HomeComponent } from '../Components/Pages/home/home.component';
import { ProductListComponent } from '../Components/Pages/Product/product-list/product-list.component';
import { ProductDetailsComponent } from '../Components/Pages/Product/product-details/product-details.component';
import { ProductUpdateComponent } from '../Components/Pages/Product/product-update/product-update.component';
import { ProductAddComponent } from '../Components/Pages/Product/product-add/product-add.component';
import { UserAddComponent } from '../Components/Pages/User/user-add/user-add.component';
import { UserUpdateComponent } from '../Components/Pages/User/user-update/user-update.component';
import { UserDetailsComponent } from '../Components/Pages/User/user-details/user-details.component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path : 'product-list', component : ProductListComponent},
    {path: 'product-details/:id' , component : ProductDetailsComponent},
    {path : 'product-update/:id' , component : ProductUpdateComponent},
    {path : 'product-add', component : ProductAddComponent},

    {path : 'user-add' , component : UserAddComponent},
    {path : 'user-update/:id' , component : UserUpdateComponent},
    {path : 'user-details/:id' , component : UserDetailsComponent}
];
