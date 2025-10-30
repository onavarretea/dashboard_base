import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';






import { NavbarModule } from 'app/layout/components/navbar/navbar.module';

import { ToolbarModule } from 'app/layout/components/toolbar/toolbar.module';

import { VerticalLayout2Component } from 'app/layout/vertical/layout-2/layout-2.component';
import { ChatPanelModule } from 'app/layout/components/chat-panel/chat-panel.module';

@NgModule({
    imports: [
    RouterModule,
    ChatPanelModule,
    NavbarModule,
    ToolbarModule,
    VerticalLayout2Component
],
    exports: [
        VerticalLayout2Component
    ]
})
export class VerticalLayout2Module
{
}
