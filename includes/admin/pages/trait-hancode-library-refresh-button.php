<?php
/**
 * Trait for the library refresh button (lite version).
 *
 * @package Hancode
 */

/**
 * Trait Hancode_Library_Refresh_Button.
 */
trait Hancode_Library_Refresh_Button {

	/**
	 * Add the "Check for Updates" button to the header.
	 * Lite version - simple button without update check logic.
	 *
	 * @return void
	 */
	public function add_check_for_updates_button() {
		$tooltip_text = esc_html__( 'Check for updates to your private library snippets.', 'hancode' );

		echo '<span class="hancode-help-tooltip"><button type="button" id="hancode-check-for-updates" class="hancode-button-just-icon">' . wp_kses( get_hancode_icon( 'sync', 16, 16, '0 0 20 21' ), hancode_get_icon_allowed_tags() ) . '</button>';
		echo '<span class="hancode-help-tooltip-text hancode-help-tooltip-text-down hancode-check-updates-tooltip">' . esc_html( $tooltip_text ) . '</span></span>';
	}
}
