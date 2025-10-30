import { Component, ElementRef, Input, Renderer2, ViewEncapsulation } from '@angular/core';
import { NavbarVerticalStyle2Component } from './vertical/style-2/style-2.component';
import { NavbarVerticalStyle1Component } from './vertical/style-1/style-1.component';
import { NavbarHorizontalStyle1Component } from './horizontal/style-1/style-1.component';

@Component({
    selector: 'navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [NavbarHorizontalStyle1Component, NavbarVerticalStyle1Component, NavbarVerticalStyle2Component]
})
export class NavbarComponent
{
    // Private
    _variant: string;

    /**
     * Constructor
     *
     * @param {ElementRef} _elementRef
     * @param {Renderer2} _renderer
     */
    constructor(
        private _elementRef: ElementRef,
        private _renderer: Renderer2
    )
    {
        // Set the private defaults
        this._variant = 'vertical-style-1';
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Accessors
    // -----------------------------------------------------------------------------------------------------

    /**
     * Variant
     */
    get variant(): string
    {
        return this._variant;
    }

    @Input()
    set variant(value: string)
    {
        // Remove the old class name
        this._renderer.removeClass(this._elementRef.nativeElement, this.variant);

        // Store the variant value
        this._variant = value;

        // Add the new class name
        this._renderer.addClass(this._elementRef.nativeElement, value);
    }
}
