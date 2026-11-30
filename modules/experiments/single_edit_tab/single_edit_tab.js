// Change "edit source" into "edit"
( function () {
	if (
		document.documentElement.classList.contains( 'ext-editorgrowth-single-edit-tab-v1-control' )
	) {
		return;
	}
	document.addEventListener( 'DOMContentLoaded', () => {
		for ( const selector of [
			'#ca-ve-edit a span', '#ca-edit a span'
		] ) {
			const element = document.querySelector( selector );
			if ( element ) {
				element.textContent =
          mwEditorGrowth.experiments[ 'single-edit-tab-v1' ].messages[ 'editorgrowth-editthispage' ];
			}
		}
	} );
}() );
