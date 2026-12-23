<?php
/**
 * Load classes used for importing data from other plugins.
 *
 * @package Hancode
 */

/**
 * Hancode_Importers class.
 */
class Hancode_Importers {

	/**
	 * Available importers.
	 *
	 * @var Hancode_Importer_Type[]
	 */
	public $importers = array();

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->require_files();
		$this->load_importers();
	}

	/**
	 * Require the importer classes.
	 *
	 * @return void
	 */
	private function require_files() {
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/importers/class-hancode-importer-type.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/importers/class-hancode-importer-code-snippets.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/importers/class-hancode-importer-woody.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/importers/class-hancode-importer-simple-custom-css-and-js.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/importers/class-hancode-importer-header-footer-code-manager.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/importers/class-hancode-importer-post-snippets.php';
	}

	/**
	 * Load the available importers instances.
	 *
	 * @return void
	 */
	private function load_importers() {
		if ( empty( $this->importers ) ) {
			$this->importers = array(
				'code-snippets'              => new Hancode_Importer_Code_Snippets(),
				'woody'                      => new Hancode_Importer_Woody(),
				'simple-custom-css-js'       => new Hancode_Importer_Simple_Custom_CSS_and_JS(),
				'header-footer-code-manager' => new Hancode_Importer_Header_Footer_Code_Manager(),
				'post-snippets'              => new Hancode_Importer_Post_Snippets(),
			);
		}
	}

	/**
	 * Get the importers with registered data.
	 *
	 * @return array
	 */
	public function get_importers() {

		$importers = array();

		foreach ( $this->importers as $importer ) {
			$importers = $importer->register( $importers );
		}

		return $importers;
	}
}
