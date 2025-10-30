// Crea el comoponente ts de tidhome

import { Component, Inject, OnInit } from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ChileMapComponent } from 'app/main/components/chile-map/chile-map.component';
import { MiningDivision } from 'app/main/enums/mining-division';

@Component({
    selector: 'app-tid-home',
    templateUrl: './tid-home.component.html',
    styleUrls: ['./tid-home.component.scss'],
    standalone: true,
    imports: [
        ChileMapComponent
    ]
})

export class TidHomeComponent implements OnInit {
    selectedDivision = '';
    divisions: Array<{
        code: MiningDivision;
        title: string;
        image: SafeUrl;
    }>;
    chileMap: SafeUrl;
    constructor(
        private router: Router,
        private sanitizer: DomSanitizer
    ) {
        this.chileMap = this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/chile.svg');
        this.divisions = [{
            code: MiningDivision.RODOMIRO_TOMIC,
            title: 'Radomiro Tomic',
            image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/drt.png'),
        }, {
            code: MiningDivision.CHUQUICAMATA,
            title: 'Chuquicamata',
            image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/dch_sul.png'),
        }, {
            code: MiningDivision.MINISTRO_HALES,
            title: 'Ministro Hales',
            image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/dmh.png'),
        }, {
            code: MiningDivision.GABRIELA_MISTRAL,
            title: 'Gabriela Mistral',
            image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/dgm.png'),
        }, {
            code: MiningDivision.SALVADOR,
            title: 'El Salvador',
            image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/dsal.png'),
        }, {
            code: MiningDivision.VENTANAS,
            title: 'Ventanas',
            image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/dve.png'),
        }, {
            code: MiningDivision.ANDINA,
            title: 'Andina',
            image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/dand.png'),
        }, {
            code: MiningDivision.EL_TENIENTE,
            title: 'El Teniente',
            image: this.sanitizer.bypassSecurityTrustResourceUrl('assets/images/district-maps/dte.png'),
        }];
    }

    ngOnInit(): void {
    }

    redirectToDivision(division: string): void {
        this.router.navigate([`/apps/tableros/tid/${division}`]);
    }

    selectDivision(division: any): void {
        this.selectedDivision = division;
        setTimeout(() => {
            this.redirectToDivision(division);
        }, 1000);
    }
}
