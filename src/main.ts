import { enableProdMode, importProvidersFrom } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';


import { environment } from './environments/environment';
import { hmrBootstrap } from 'hmr';
import { AppComponent } from './app/app.component';
import { SocketIoModule, SocketIoConfig } from 'ngx-socket-io';
import { SampleModule } from 'app/main/sample/sample.module';
import { LayoutModule } from 'app/layout/layout.module';
import { fuseConfig } from 'app/fuse-config';
import { FuseModule } from '@fuse/fuse.module';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMomentDateModule } from '@angular/material-moment-adapter';
import { FakeDbService } from 'app/fake-db/fake-db.service';
import { InMemoryWebApiModule } from 'angular-in-memory-web-api';
import { TranslateModule } from '@ngx-translate/core';
import { provideRouter, Routes } from '@angular/router';
import { withInterceptorsFromDi, provideHttpClient, HTTP_INTERCEPTORS } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { MAT_DIALOG_DEFAULT_OPTIONS, MatDialogModule } from '@angular/material/dialog';
import { HttpRequestInterceptor } from 'app/interceptors/http.interceptor';
import { ErrorInterceptor } from 'app/interceptors/error.interceptor';

// Sockets



const appRoutes: Routes = [
    {
        path: 'apps',
        loadChildren: () => import("./app/main/apps/apps.module").then(m => m.AppsModule),
        // canActivate: [SecurityGuard]
    },
    {
        path: 'pages',
        loadChildren: () => import("./app/main/pages/pages.module").then(m => m.PagesModule)
    },
    {
        path: '**',
        redirectTo: '/pages/auth/login'
    },
];


const config: SocketIoConfig = {
    url: environment.api_server ,
    options: {
      withCredentials: true, 
      transports: ['websocket']
    }
};

if ( environment.production )
{
    enableProdMode();
    console.log = () => {};
}

const bootstrap = () => bootstrapApplication(AppComponent, {
    
    providers: [
        importProvidersFrom(BrowserModule, SocketIoModule.forRoot(config), TranslateModule.forRoot(), InMemoryWebApiModule.forRoot(FakeDbService, {
            delay: 0,
            passThruUnknownUrl: true
        }), 
        // Material moment date module
        MatMomentDateModule, 
        // Material
        MatButtonModule, MatIconModule, MatDialogModule, MatInputModule, MatFormFieldModule, 
        // Fuse modules
        FuseModule.forRoot(fuseConfig), 
        // App modules
        LayoutModule, SampleModule, SocketIoModule.forRoot(config)),
        { provide: MAT_DIALOG_DEFAULT_OPTIONS, useValue: { disableClose: true, hasBackdrop: true } },
        provideAnimations(),
        provideHttpClient(withInterceptorsFromDi()),
        {
            provide: HTTP_INTERCEPTORS,
            useClass: HttpRequestInterceptor,
            multi: true
        },
        {
            provide: HTTP_INTERCEPTORS,
            useClass: ErrorInterceptor,
            multi: true
        },
        provideRouter(appRoutes),
        
      
    ]
});

if ( environment.hmr )
{
    if ( module['hot'] )
    {
        hmrBootstrap(module, bootstrap);
    }
    else
    {
        console.error('HMR is not enabled for webpack-dev-server!');
        console.log('Are you using the --hmr flag for ng serve?');
    }
}
else
{
    bootstrap().catch(err => console.error(err));
}

if ( environment.production ) {
    console.log = () => {};
}
