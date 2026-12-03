// Change "edit source" into "edit"
( function () {
	if ( document.documentElement.classList.contains('skin-minerva') ) {
		return;
	}
	if (
		document.documentElement.classList.contains('ext-editorgrowth-single-edit-tab-v1-source-only')
		|| document.documentElement.classList.contains('ext-editorgrowth-single-edit-tab-v1-visual-only')
	) {
		document.addEventListener('DOMContentLoaded', () => {
			for (const selector of [
				'#ca-ve-edit a span', '#ca-edit a span'
			]) {
				const element = document.querySelector(selector);
				if (element) {
					element.textContent =
						mwEditorGrowth.experiments['single-edit-tab-v1'].messages['editorgrowth-editthispage'];
				}
			}
		});
	}
}() );
