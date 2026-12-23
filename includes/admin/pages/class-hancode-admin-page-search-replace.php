<?php
/**
 * Admin page promoting Search & Replace Everything.
 *
 * @package Hancode
 */

/**
 * Class Hancode_Admin_Page_Search_Replace.
 */
class Hancode_Admin_Page_Search_Replace extends Hancode_Admin_Page_Plugin_Promo {

	/**
	 * The page slug to be used when adding the submenu.
	 *
	 * @var string
	 */
	public $page_slug = 'hancode-search-replace';

	/**
	 * Installer slug.
	 *
	 * @var string
	 */
	protected $plugin_key = 'search-replace-wpcode';

	/**
	 * Plugin display name.
	 *
	 * @var string
	 */
	protected $plugin_name = 'Search & Replace Everything';

	/**
	 * Set the titles.
	 */
	public function __construct() {
		$this->page_title = __( 'Search & Replace Everything', 'hancode' );
		$this->menu_title = __( 'Search & Replace', 'hancode' );
		parent::__construct();
	}

	/**
	 * The Search & Replace screen under Tools, shared by both editions.
	 *
	 * @return string[]
	 */
	protected function get_plugin_menu_slugs() {
		return array( 'wsrw-search-replace' );
	}

	/**
	 * Inline SVG hero icon.
	 *
	 * @return void
	 */
	protected function output_hero_icon() {
		hancode_icon( 'logo-sr', 90, 90, '0 0 65 64' );
	}

	/**
	 * Headline.
	 *
	 * @return string
	 */
	protected function get_headline() {
		return __( 'Search & Replace Everything by Hancode', 'hancode' );
	}

	/**
	 * Description.
	 *
	 * @return string
	 */
	protected function get_description() {
		return __( 'Confidently replace any text in your database and update images without duplicating uploads, all with a single plugin.', 'hancode' );
	}

	/**
	 * Feature bullets.
	 *
	 * @return string[]
	 */
	protected function get_features() {
		return array(
			__( 'Replace Text Across Your Whole Database.', 'hancode' ),
			__( 'Preview Changes Every Time.', 'hancode' ),
			__( 'Replace Image Sources to Clear Up Space.', 'hancode' ),
			__( 'Support for Serialized Data.', 'hancode' ),
		);
	}

	/**
	 * Screenshot thumbnail.
	 *
	 * @return string
	 */
	protected function get_screenshot_thumb() {
		return 'sr-screenshot-thumb.jpg';
	}

	/**
	 * Full-size screenshot.
	 *
	 * @return string
	 */
	protected function get_screenshot_full() {
		return 'sr-screenshot.jpg';
	}
}
