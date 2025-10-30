import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';






import { NavbarModule } from 'app/layout/components/navbar/navbar.module';

import { ToolbarModule } from 'app/layout/components/toolbar/toolbar.module';

import { VerticalLayout3Component } from 'app/layout/vertical/layout-3/layout-3.component';
import { ChatPanelModule } from 'app/layout/components/chat-panel/chat-panel.module';


@NgModule({
    imports: [
    RouterModule,
    ChatPanelModule,
    NavbarModule,
    ToolbarModule,
    VerticalLayout3Component
],
    exports: [
        VerticalLayout3Component
    ]
})
export class VerticalLayout3Module
{
}
