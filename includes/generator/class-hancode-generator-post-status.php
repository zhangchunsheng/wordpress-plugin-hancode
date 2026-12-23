<?php
/**
 * Generate a snippet to register a new post status.
 *
 * @package Hancode
 */

/**
 * The Post Status generator.
 */
class Hancode_Generator_Post_Status extends Hancode_Generator_Type {

	/**
	 * The generator slug.
	 *
	 * @var string
	 */
	public $name = 'post-status';

	/**
	 * The categories for this generator.
	 *
	 * @var string[]
	 */
	public $categories = array(
		'content',
	);

	/**
	 * Set the translatable strings.
	 *
	 * @return void
	 */
	protected function set_strings() {
		$this->title       = __( 'Post Status', 'hancode' );
		$this->description = __( 'Use this tool to generate a custom post status for your posts.', 'hancode' );
	}

	/**
	 * Load the generator tabs.
	 *
	 * @return void
	 */
	protected function load_tabs() {
		$this->tabs = array(
			'info'       => array(
				'label'   => __( 'Info', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						// Column 1 fields.
						array(
							'type'    => 'description',
							'label'   => __( 'Overview', 'hancode' ),
							'content' => __( 'Generate custom post statuses for your posts to improve the way you manage content.', 'hancode' ),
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
							'content' => __( 'You could add a new status called "Pending Review" that your authors can use before the content will be published', 'hancode' ),
						),
					),
				),
			),
			'general'    => array(
				'label'   => __( 'General', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Function name', 'hancode' ),
							'description' => __( 'Make this unique to avoid conflicts with other snippets', 'hancode' ),
							'id'          => 'function_name',
							'placeholder' => 'custom_post_status',
							'default'     => 'custom_post_status' . time(),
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
			'status'     => array(
				'label'   => __( 'Status', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Post Status', 'hancode' ),
							'description' => __( 'Name of status used in the code, lowercase maximum 32 characters.', 'hancode' ),
							'id'          => 'post_status',
							'placeholder' => 'pending',
							'default'     => 'pending',
						),
					),
					// Column 2.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Name', 'hancode' ),
							'description' => __( 'The singular name that will be displayed in the admin. ', 'hancode' ),
							'id'          => 'label',
							'placeholder' => 'Pending',
							'default'     => 'Pending',
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Name (Plural)', 'hancode' ),
							'description' => __( 'The post status plural name. For example: Drafts.', 'hancode' ),
							'id'          => 'label_count',
							'placeholder' => 'Pending',
							'default'     => 'Pending',
						),
					),
				),
			),
			'visibility' => array(
				'label'   => __( 'Visibility', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						array(
							'type'        => 'select',
							'label'       => __( 'Public', 'hancode' ),
							'description' => __( 'Should the posts with this status be visible in the frontend?', 'hancode' ),
							'id'          => 'public',
							'options'     => array(
								'true'  => __( 'Yes - Default', 'hancode' ),
								'false' => __( 'No', 'hancode' ),
							),
							'default'     => 'true',
						),
					),
					// Column 2.
					array(
						array(
							'type'        => 'select',
							'label'       => __( 'Exclude from search results', 'hancode' ),
							'description' => __( 'Should the posts with this status be visible in the frontend?', 'hancode' ),
							'id'          => 'exclude_from_search',
							'options'     => array(
								'true'  => __( 'Yes', 'hancode' ),
								'false' => __( 'No - Default', 'hancode' ),
							),
							'default'     => 'false',
						),
					),
					// Column 3.
					array(
						array(
							'type'        => 'select',
							'label'       => __( 'Show in admin all list', 'hancode' ),
							'description' => __( 'Show statuses in the edit listing of the post.', 'hancode' ),
							'id'          => 'show_in_admin_all_list',
							'options'     => array(
								'true'  => __( 'Yes - Default', 'hancode' ),
								'false' => __( 'No', 'hancode' ),
							),
							'default'     => 'true',
						),
						array(
							'type'        => 'select',
							'label'       => __( 'Show in admin status list', 'hancode' ),
							'description' => __( 'Show statuses list at the top of the edit listings. e.g. Published (12) Custom Status (2)', 'hancode' ),
							'id'          => 'show_in_admin_status_list',
							'options'     => array(
								'true'  => __( 'Yes', 'hancode' ),
								'false' => __( 'No - Default', 'hancode' ),
							),
							'default'     => 'false',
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
		return '// Register Custom Status
function '. $this->get_value( 'function_name' ) . '() {

	$args = array(
		\'label\'                     => _x( \'' . $this->get_value( 'label' ) . '\', \'Post Status Name\', \'' . $this->get_value( 'text_domain' ) . '\' ),
		\'label_count\'               => _n_noop( \'' . $this->get_value( 'label' ) . ' (%s)\',  \'' . $this->get_value( 'label_count' ) . ' (%s)\', \'' . $this->get_value( 'text_domain' ) . '\' ), 
		\'public\'                    => ' . $this->get_value( 'public' ) . ',
		\'show_in_admin_all_list\'    => ' . $this->get_value( 'show_in_admin_all_list' ) . ',
		\'show_in_admin_status_list\' => ' . $this->get_value( 'show_in_admin_status_list' ) . ',
		\'exclude_from_search\'       => ' . $this->get_value( 'exclude_from_search' ) . ',
	);
	register_post_status( \'' . $this->get_value( 'post_status' ) . '\', $args );

}
add_action( \'init\', \'' . $this->get_value( 'function_name' ) . '\', 5 );';
	}

}
