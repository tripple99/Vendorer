import {Routes} from "@angular/router";
import {VendorSignupComponent} from "./vendor/vendor-signup/vendor-signup.component";
import { Login } from "./login/login";
import { Registeration } from "./registeration/registeration";

export const authRoutes: Routes = [
    { path: 'vendor-signup', component: VendorSignupComponent },
    { path: 'login', component: Login },
    { path: 'registeration', component: Registeration },
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: '**', redirectTo: 'login' }
];