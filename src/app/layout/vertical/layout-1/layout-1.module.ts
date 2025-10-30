import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';






import { NavbarModule } from 'app/layout/components/navbar/navbar.module';

import { ToolbarModule } from 'app/layout/components/toolbar/toolbar.module';

import { VerticalLayout1Component } from 'app/layout/vertical/layout-1/layout-1.component';
import { ChatPanelModule } from 'app/layout/components/chat-panel/chat-panel.module';

@NgModule({
    imports: [
    RouterModule,
    ChatPanelModule,
    NavbarModule,
    ToolbarModule,
    VerticalLayout1Component
],
    exports: [
        VerticalLayout1Component
    ]
})
export class VerticalLayout1Module
{
}
