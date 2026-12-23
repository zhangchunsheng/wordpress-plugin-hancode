<?php
/**
 * Generate a snippet to add a custom menu to the admin bar.
 *
 * @package Hancode
 */

/**
 * The Post Status generator.
 */
class Hancode_Generator_Admin_Bar extends Hancode_Generator_Type {

	/**
	 * The generator slug.
	 *
	 * @var string
	 */
	public $name = 'admin-bar';

	/**
	 * The categories for this generator.
	 *
	 * @var string[]
	 */
	public $categories = array(
		'admin',
	);

	/**
	 * Set the translatable strings.
	 *
	 * @return void
	 */
	protected function set_strings() {
		$this->title       = __( 'Admin Bar Menu', 'hancode' );
		$this->description = __( 'Add a custom admin bar menu with links or content.', 'hancode' );
	}

	/**
	 * Load the generator tabs.
	 *
	 * @return void
	 */
	protected function load_tabs() {
		$this->tabs = array(
			'info'    => array(
				'label'   => __( 'Info', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						// Column 1 fields.
						array(
							'type'    => 'description',
							'label'   => __( 'Overview', 'hancode' ),
							'content' => __( 'Generate a snippet to add a custom menu to the admin bar by filling in a simple form.', 'hancode' ),
						),
					),
					// Column 2.
					array(
						// Column 2 fields.
						array(
							'type'    => 'list',
							'label'   => __( 'Usage', 'hancode' ),
							'content' => array(
								__( 'Fill in the forms sections using the menu on the left.', 'hancode' ),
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
							'content' => __( 'You could add a new admin bar menu for links you use often, a list of posts, a site you often visit when in the admin, etc.', 'hancode' ),
						),
					),
				),
			),
			'general' => array(
				'label'   => __( 'General', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Function name', 'hancode' ),
							'description' => __( 'Make this unique to avoid conflicts with other snippets', 'hancode' ),
							'id'          => 'function_name',
							'placeholder' => 'add_admin_bar_item',
							'default'     => 'add_admin_bar_item' . time(),
						),
					),
					// Column 2.
					array(
						array(
							'type'        => 'select',
							'label'       => __( 'Position', 'hancode' ),
							'description' => __( 'Select where you want the menu item to be displayed on the admin bar.', 'hancode' ),
							'id'          => 'priority',
							'default'     => '1100',
							'options'     => array(
								'1100' => __( 'Last item on the left', 'hancode' ),
								'30'   => __( 'Before Site Name', 'hancode' ),
								'50'   => __( 'After Site Name', 'hancode' ),
								'70'   => __( 'Before "New" Button', 'hancode' ),
								'80'   => __( 'After "New" Button', 'hancode' ),
							),
						),
					),
				),
			),
			'menu'    => array(
				'label'   => __( 'Menu Structure', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Menu ID', 'hancode' ),
							'description' => __( 'Unique menu id for the admin bar menu.', 'hancode' ),
							'id'          => 'menu_id',
							'placeholder' => 'custom_menu_id',
							'default'     => 'custom_menu_id',
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Menu Title', 'hancode' ),
							'description' => __( 'Text or HTML that will show up in the admin bar top-level item. Use HTML if you want to display an image.', 'hancode' ),
							'id'          => 'menu_title',
							'placeholder' => '',
							'default'     => '',
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Menu item link', 'hancode' ),
							'description' => __( 'If left empty, the top level menu item will not be a link, just text.', 'hancode' ),
							'id'          => 'menu_href',
							'placeholder' => '',
							'default'     => '',
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Menu item target', 'hancode' ),
							'description' => __( 'The menu item is a link use this field to set the target attribute. Use "_blank" to open the link in a new tab.', 'hancode' ),
							'id'          => 'menu_target',
							'placeholder' => '',
							'default'     => '',
						),
					),
					// Column 2.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Submenu Item Title', 'hancode' ),
							'description' => __( 'Text or HTML for the submenu item.', 'hancode' ),
							'id'          => 'submenu_title',
							'name'        => 'submenu_title[]',
							'placeholder' => '',
							'repeater'    => 'submenu',
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Submenu item link', 'hancode' ),
							'description' => __( 'If left empty, this menu item will not be a link, just text.', 'hancode' ),
							'id'          => 'submenu_href',
							'name'        => 'submenu_href[]',
							'placeholder' => '',
							'repeater'    => 'submenu',
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Submenu item target attribute', 'hancode' ),
							'description' => __( 'If the menu item is a link use this for the target attribute. Use "_blank" to open in a new tab.', 'hancode' ),
							'id'          => 'submenu_target',
							'name'        => 'submenu_target[]',
							'placeholder' => '',
							'repeater'    => 'submenu',
						),
					),
					// Column 3.
					array(
						array(
							'type'    => 'description',
							'label'   => __( 'Add more submenu items', 'hancode' ),
							'content' => __( 'Use the "Add submenu item" button below to add multiple submenu items.', 'hancode' ),
						),
						array(
							'type'        => 'repeater_button',
							'button_text' => __( 'Add submenu item', 'hancode' ),
							'id'          => 'submenu', // Repeater to repeat when clicked.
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

		$submenu_titles  = $this->get_value( 'submenu_title' );
		$submenu_hrefs   = $this->get_value( 'submenu_href' );
		$submenu_targets = $this->get_value( 'submenu_target' );
		$submenus_code   = '';

		if ( ! empty( $submenu_titles ) ) {
			foreach ( $submenu_titles as $key => $submenu_title ) {
				if ( empty( $submenu_title ) ) {
					continue;
				}
				$submenu_href   = empty( $submenu_hrefs[ $key ] ) ? '' : $submenu_hrefs[ $key ];
				$submenu_target = empty( $submenu_targets[ $key ] ) ? '' : $submenu_targets[ $key ];

				$submenus_code .= "
	\$admin_bar->add_menu(
		array(
			'id'     => 'submenu_{$this->get_value( 'menu_id' )}_$key',
			'parent' => '{$this->get_value( 'menu_id' )}',
			'title'  => '$submenu_title',
			'href'   => '$submenu_href',
			'meta'   => array(
				'target' => '$submenu_target',
			),
 		)
	);
			";
			}
		}

		return '// Add a custom menu item.

function ' . $this->get_value( 'function_name' ) . '( $admin_bar ) {
	$admin_bar->add_menu(
		array(
			\'id\'     => \'' . $this->get_value( 'menu_id' ) . '\',
			\'title\'  => \'' . $this->get_value( 'menu_title' ) . '\',
			\'href\'   => \'' . $this->get_value( 'menu_href' ) . '\',
			\'meta\'   => array(
				\'target\' => \'' . $this->get_value( 'menu_target' ) . '\',
			),
		)
	);
	' . $submenus_code . '
}

add_action( \'admin_bar_menu\', \'' . $this->get_value( 'function_name' ) . '\', ' . $this->get_value( 'priority' ) . ' );
';
	}

}
