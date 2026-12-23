<?php
/**
 * Generate a snippet for adding a custom navigation menu.
 *
 * @package Hancode
 */

/**
 * Hancode_Generator_Menu class.
 */
class Hancode_Generator_Menu extends Hancode_Generator_Type {

	/**
	 * The generator slug.
	 *
	 * @var string
	 */
	public $name = 'menu';

	/**
	 * The categories for this generator.
	 *
	 * @var string[]
	 */
	public $categories = array(
		'design',
	);

	/**
	 * Set the translatable strings.
	 *
	 * @return void
	 */
	protected function set_strings() {
		$this->title       = __( 'Navigation Menu', 'hancode' );
		$this->description = __( 'Generate a snippet to register new navigation menus for your website.', 'hancode' );
	}

	/**
	 * Load the generator tabs.
	 *
	 * @return void
	 */
	protected function load_tabs() {
		$this->tabs = array(
			'info'     => array(
				'label'   => __( 'Info', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						// Column 1 fields.
						array(
							'type'    => 'description',
							'label'   => __( 'Overview', 'hancode' ),
							'content' => sprintf(
							// Translators: Placeholders add links to the wordpress.org references.
								__( 'This generator makes it easy to add new navigation menus to your website using the "register_nav_menus" function.', 'hancode' ),
								'<a href="https://developer.wordpress.org/reference/functions/register_nav_menus/" target="_blank">',
								'</a>'
							),
						),
					),
					// Column 2.
					array(
						// Column 2 fields.
						array(
							'type'    => 'list',
							'label'   => __( 'Usage', 'hancode' ),
							'content' => array(
								__( 'Fill in the forms using the menu on the left.', 'hancode' ),
								__( 'Click the "Update Code" button.', 'hancode' ),
								__( 'Click on "Use Snippet" to create a new snippet with the generated code.', 'hancode' ),
								__( 'Activate and save the snippet and you\'re ready to go', 'hancode' ),
							),
						),
					),
					// Column 3.
					array(
						// Column 3 fields.
						array(
							'type'    => 'description',
							'label'   => __( 'Examples', 'hancode' ),
							'content' => __( 'You can add a new navigation menu for your website to display in a flyout menu that is not part of the theme, for example.', 'hancode' ),
						),
					),
				),
			),
			'general'  => array(
				'label'   => __( 'General', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Function name', 'hancode' ),
							'description' => __( 'Make this unique to avoid conflicts with other snippets', 'hancode' ),
							'id'          => 'function_name',
							'placeholder' => 'add_custom_navigation_menu',
							'default'     => 'add_custom_navigation_menu' . time(),
						),
					),
					// Column 2.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Text Domain', 'hancode' ),
							'description' => __( 'Optional text domain for translations.', 'hancode' ),
							'id'          => 'text_domain',
							'placeholder' => 'text_domain',
							'default'     => 'text_domain',
						),
					),
				),
			),
			'schedule' => array(
				'label'   => __( 'Menus', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Menu name', 'hancode' ),
							'description' => __( 'This is the menu name slug, lowercase and no space.', 'hancode' ),
							'id'          => 'menu_name',
							'name'        => 'menu_name[]',
							'repeater'    => 'menus',
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Menu label', 'hancode' ),
							'description' => __( 'Add a descriptive label for this menu in the admin.', 'hancode' ),
							'id'          => 'menu_description',
							'name'        => 'menu_description[]',
							'repeater'    => 'menus',
						),
					),
					// Column 2.
					array(
						array(
							'type'    => 'description',
							'label'   => __( 'Add another menu', 'hancode' ),
							'content' => __( 'Use the "Add menu" button below to add as many menu locations as you need.', 'hancode' ),
						),
						array(
							'type'        => 'repeater_button',
							'button_text' => __( 'Add Menu', 'hancode' ),
							'id'          => 'menus', // Repeater to repeat when clicked.
						),
					),
				),
			),
		);
	}

	/**
	 * Get the snippet code with dynamic values applied.
	 *
	 * @return string
	 */
	public function get_snippet_code() {

		$menus        = $this->get_value( 'menu_name' );
		$descriptions = $this->get_value( 'menu_description' );
		$menus_code   = '';
		$textdomain   = $this->get_value( 'text_domain' );

		if ( ! empty( $menus ) ) {
			$array_code = '';
			foreach ( $menus as $key => $menu ) {
				if ( empty( $menu ) ) {
					continue;
				}
				$array_code .= "'$menu' => __( '$descriptions[$key]', '$textdomain' ),\n\t\t";
			}
			if ( ! empty( $array_code ) ) {
				$menus_code = "\$menus = array( 
		$array_code);
	register_nav_menus( \$menus );
			";
			}
		}

		return '// Add Custom Navigation Menus
function ' . $this->get_value( 'function_name' ) . '() {
    ' . $menus_code . '
}
add_action( \'init\', \'' . $this->get_value( 'function_name' ) . '\' );';
	}

}
