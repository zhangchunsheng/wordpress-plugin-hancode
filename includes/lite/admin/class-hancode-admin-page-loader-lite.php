<?php
/**
 * Lite-specific admin page loader without upgrade menu items.
 *
 * @package Hancode
 */

/**
 * Class Hancode_Admin_Page_Loader_Lite.
 */
class Hancode_Admin_Page_Loader_Lite extends Hancode_Admin_Page_Loader {

	/**
	 * Require Lite-specific shared traits.
	 *
	 * @return void
	 */
	public function require_files() {
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/trait-hancode-library-refresh-button.php';
		parent::require_files();
	}
}
