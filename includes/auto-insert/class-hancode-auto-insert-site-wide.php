<?php
/**
 * Class to auto-insert snippets site-wide.
 *
 * @package hancode
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Hancode_Auto_Insert_Single.
 */
class Hancode_Auto_Insert_Site_Wide extends Hancode_Auto_Insert_Type {

	/**
	 * The type unique name (slug).
	 *
	 * @var string
	 */
	public $name = 'site_wide';
	/**
	 * The category of this type.
	 *
	 * @var string
	 */
	public $category = 'global';

	/**
	 * Load the available options and labels.
	 *
	 * @return void
	 */
	public function init() {
		$this->locations = array(
			'site_wide_header' => array(),
			'site_wide_body'   => array(),
			'site_wide_footer' => array(),
		);
	}

	/**
	 * Load the label.
	 *
	 * @return void
	 */
	public function load_label() {
		$this->label = __( 'Site Wide (Frontend)', 'hancode' );
	}

	/**
	 * Load the available locations.
	 *
	 * @return void
	 */
	public function load_locations() {
		$this->locations = array(
			'site_wide_header' => array(
				'label'       => esc_html__( 'Site Wide Header', 'hancode' ),
				'description' => esc_html__( 'Insert snippet between the head tags of your website on all pages.', 'hancode' ),
			),
			'site_wide_body'   => array(
				'label'       => esc_html__( 'Site Wide Body', 'hancode' ),
				'description' => esc_html__( 'Insert the snippet just after the opening body tag.', 'hancode' ),
			),
			'site_wide_footer' => array(
				'label'       => esc_html__( 'Site Wide Footer', 'hancode' ),
				'description' => esc_html__( 'Insert the snippet in the footer just before the closing body tag.', 'hancode' ),
			),
		);
	}

	/**
	 * Add hooks specific to this type.
	 *
	 * @return void
	 */
	public function hooks() {
		add_action( 'wp_head', array( $this, 'insert_header' ) );
		add_action( 'wp_footer', array( $this, 'insert_footer' ) );
		add_action( 'wp_body_open', array( $this, 'insert_body' ) );
	}

	/**
	 * Insert snippets in the header.
	 *
	 * @return void
	 */
	public function insert_header() {
		$this->output_location( 'site_wide_header' );
	}

	/**
	 * Insert snippets in the footer.
	 *
	 * @return void
	 */
	public function insert_footer() {
		$this->output_location( 'site_wide_footer' );
	}

	/**
	 * Insert snippets after the opening body tag.
	 *
	 * @return void
	 */
	public function insert_body() {
		$this->output_location( 'site_wide_body' );
	}
}

new Hancode_Auto_Insert_Site_Wide();
