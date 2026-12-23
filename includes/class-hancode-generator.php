<?php
/**
 * Load all generator types and expose them to the admin.
 *
 * @package Hancode
 */

/**
 * The Hancode_Generator class.
 */
class Hancode_Generator {

	/**
	 * The type of generators available.
	 *
	 * @var array
	 */
	public $types = array();

	/**
	 * The available categories.
	 *
	 * @var array
	 */
	public $categories;

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->load_types();
	}

	/**
	 * Require and load all the generators.
	 *
	 * @return void
	 */
	public function load_types() {
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-type.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-post-status.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-post-type.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-admin-bar.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-contact-methods.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-taxonomy.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-script.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-style.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-hooks.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-cronjob.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-menu.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-sidebar.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-query.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-widget.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-base.php';

		// Schema generators.
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-article.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-book.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-car.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-course.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-dataset.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-event.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-faq.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-fact-check.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-how-to.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-job-posting.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-movie.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-music.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-person.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-product.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-product-review.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-recipe.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-service.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-software.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/generator/class-hancode-generator-schema-video.php';

		$generators = array(
			'Hancode_Generator_Admin_Bar',
			'Hancode_Generator_Contact_Methods',
			'Hancode_Generator_Cronjob',
			'Hancode_Generator_Hooks',
			'Hancode_Generator_Menu',
			'Hancode_Generator_Post_Status',
			'Hancode_Generator_Post_Type',
			'Hancode_Generator_Script',
			'Hancode_Generator_Sidebar',
			'Hancode_Generator_Style',
			'Hancode_Generator_Taxonomy',
			'Hancode_Generator_Widget',
			'Hancode_Generator_Query',
			'Hancode_Generator_Schema',
			// Schema generators.
			'Hancode_Generator_Schema_Article',
			'Hancode_Generator_Schema_Book',
			'Hancode_Generator_Schema_Car',
			'Hancode_Generator_Schema_Course',
			'Hancode_Generator_Schema_Dataset',
			'Hancode_Generator_Schema_Event',
			'Hancode_Generator_Schema_FAQ',
			'Hancode_Generator_Schema_Fact_Check',
			'Hancode_Generator_Schema_How_To',
			'Hancode_Generator_Schema_Job_Posting',
			'Hancode_Generator_Schema_Movie',
			'Hancode_Generator_Schema_Music',
			'Hancode_Generator_Schema_Person',
			'Hancode_Generator_Schema_Product',
			'Hancode_Generator_Schema_Product_Review',
			'Hancode_Generator_Schema_Recipe',
			'Hancode_Generator_Schema_Service',
			'Hancode_Generator_Schema_Software',
			'Hancode_Generator_Schema_Video',
		);

		foreach ( $generators as $generator_class ) {
			if ( ! class_exists( $generator_class ) ) {
				continue;
			}
			$instance = new $generator_class();

			$instance_name                 = $instance->name ?? '';
			$this->types[ $instance_name ] = $instance;
		}
		// Sort by displayed title.
		uasort(
			$this->types,
			function ( $a, $b ) {
				return strcmp( $a->title, $b->title );
			}
		);
	}

	/**
	 * Load all the categories with their labels.
	 *
	 * @return void
	 */
	private function load_categories() {
		$categories       = array(
			'admin'   => __( 'Admin', 'hancode' ),
			'content' => __( 'Content', 'hancode' ),
			'core'    => __( 'Core', 'hancode' ),
			'design'  => __( 'Design', 'hancode' ),
			'query'   => __( 'Query', 'hancode' ),
			'schema'  => __( 'Schema', 'hancode' ),
		);
		$this->categories = array();
		foreach ( $categories as $slug => $name ) {
			$this->categories[] = array(
				'slug' => $slug,
				'name' => $name,
			);
		}
	}

	/**
	 * Get categories.
	 *
	 * @return array
	 */
	public function get_categories() {
		if ( ! isset( $this->categories ) ) {
			$this->load_categories();
		}

		return $this->categories;
	}

	/**
	 * Get all the generator instances.
	 *
	 * @return Hancode_Generator_Type[]
	 */
	public function get_all_generators() {
		return $this->types;
	}

	/**
	 * Get a generator by its name. If not found it returns false.
	 *
	 * @param string $name The name of the generator.
	 *
	 * @return Hancode_Generator_Type|false
	 */
	public function get_type( $name ) {
		$types = $this->get_all_generators();

		return isset( $types[ $name ] ) ? $types[ $name ] : false;
	}
}
