import {NgModule} from '@angular/core';
import {RouterModule, Routes} from "@angular/router";
import {AtrakcjeWPoblizuComponent} from "./atrakcje-w-poblizu/atrakcje-w-poblizu.component";
import {KontaktComponent} from "./kontakt/kontakt.component";
import {ONasComponent} from "./o-nas/o-nas.component";
import {PfronComponent} from "./pfron/pfron.component";
import {TurnusyRehabilitacyjneComponent} from "./turnusy-rehabilitacyjne/turnusy-rehabilitacyjne.component";
import {ZabiegiRehabilitacyjneComponent} from "./zabiegi-rehabilitacyjne/zabiegi-rehabilitacyjne.component";
import {HomeComponent} from "./home/home.component";
import {BipComponent} from './bip/bip.component';
import {FunduszeUnijneComponent} from './fundusze-unijne/fundusze-unijne.component';


export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'atrakcje-w-poblizu',
    component: AtrakcjeWPoblizuComponent
  },
  {
    path: 'kontakt',
    component: KontaktComponent
  },
  {
    path: 'o-nas',
    component: ONasComponent
  },
  {
    path: 'pfron',
    component: PfronComponent
  },
  {
    path: 'turnusy-rehabilitacyjne',
    component: TurnusyRehabilitacyjneComponent
  },
  {
    path: 'zabiegi-rehabilitacyjne',
    component: ZabiegiRehabilitacyjneComponent
  },
  {
    path: 'bip',
    component: BipComponent
  },
  {
    path: 'fundusze-unijne',
    component: FunduszeUnijneComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
