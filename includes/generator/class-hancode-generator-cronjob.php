<?php
/**
 * Generate a snippet for scheduling a cronjob.
 *
 * @package Hancode
 */

/**
 * Hancode_Generator_Cronjob class.
 */
class Hancode_Generator_Cronjob extends Hancode_Generator_Type {

	/**
	 * The generator slug.
	 *
	 * @var string
	 */
	public $name = 'cronjob';

	/**
	 * The categories for this generator.
	 *
	 * @var string[]
	 */
	public $categories = array(
		'core',
	);

	/**
	 * Set the translatable strings.
	 *
	 * @return void
	 */
	protected function set_strings() {
		$this->title       = __( 'Schedule a Cron Job', 'hancode' );
		$this->description = __( 'Generate a snippet to schedule a recurring event using the WordPress cron.', 'hancode' );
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
								__( 'This generator makes it easy to generate a snippet that will schedule a recurring event using %1$swp_schedule_event%2$s.', 'hancode' ),
								'<a href="https://developer.wordpress.org/reference/functions/wp_schedule_event/" target="_blank">',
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
							'content' => __( 'You may want to run some code once every hour, day or week, for example you could use this to send an email with the number of published posts every week.', 'hancode' ),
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
							'placeholder' => 'add_custom_schedule',
							'default'     => 'add_custom_schedule' . time(),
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
				'label'   => __( 'Schedule', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						array(
							'type'        => 'select',
							'label'       => __( 'Recurrence', 'hancode' ),
							'description' => __( 'Choose how often you want this event to run.', 'hancode' ),
							'id'          => 'recurrence',
							'default'     => 'hourly',
							'options'     => array(
								'hourly'     => __( 'Hourly', 'hancode' ),
								'twicedaily' => __( 'Twice Daily', 'hancode' ),
								'daily'      => __( 'Daily', 'hancode' ),
								'custom'     => __( 'Custom', 'hancode' ),
							),
						),
					),
					// Column 2.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Custom Recurrence Name', 'hancode' ),
							'description' => __( 'This is the recurrence name slug, lowercase and no space.', 'hancode' ),
							'id'          => 'recurrence_name',
							'default'     => 'biweekly',
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Custom Recurrence Label', 'hancode' ),
							'id'          => 'recurrence_label',
							'default'     => 'Once every 2 weeks',
							'description' => __( 'This label will be used in a list of cron events, for example.', 'hancode' ),
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Custom Recurrence Interval', 'hancode' ),
							'id'          => 'recurrence_interval',
							'default'     => 1209600,
							'description' => __( 'The number of seconds of this interval.', 'hancode' ),
						),
					),
				),
			),
			'hook'     => array(
				'label'   => __( 'Code', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Hook name', 'hancode' ),
							'description' => __( 'Unique name of your hook used to run when scheduled.', 'hancode' ),
							'id'          => 'hook_name',
							'default'     => 'do_custom_event_' . time(),
						),
					),
					// Column 2.
					array(
						array(
							'type'        => 'textarea',
							'label'       => __( 'PHP Code', 'hancode' ),
							'description' => __( 'Custom PHP code that will run when the event is triggered.', 'hancode' ),
							'id'          => 'code',
							'code'        => true,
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

		$function_name       = $this->sanitize_function_name( $this->get_value( 'function_name' ) );
		$hook_name           = $this->sanitize_function_name( $this->get_value( 'hook_name' ) );
		$interval            = $this->get_value( 'recurrence' );
		$recurrence_interval = intval( $this->get_value( 'recurrence_interval' ) );
		$custom_recurrence   = '';

		if ( 'custom' === $interval ) {
			$recurrence_function_name = 'custom_cron_recurrence_' . time();
			$recurrence_name          = $this->sanitize_function_name( $this->get_value( 'recurrence_name' ) );
			$interval                 = $recurrence_name;

			$custom_recurrence = "
function $recurrence_function_name( \$schedules ) {
	\$schedules['$recurrence_name'] = array(
		'display' => __( '{$this->get_value('recurrence_label')}', '{$this->get_value('text_domain')}' ),
		'interval' => $recurrence_interval,
	);
				
	return \$schedules;
}
add_filter( 'cron_schedules', '$recurrence_function_name' );
			";
		}

		return '// Schedule a cron event.
function ' . $hook_name . '() {
    ' . $this->get_value( 'code' ) . '
}
add_action( \'' . $hook_name . '\', \'' . $hook_name . '\' );

' . $custom_recurrence . '
 
function ' . $function_name . '() {
    if ( ! wp_next_scheduled( \'' . $hook_name . '\' ) ) {
        wp_schedule_event( time(), \'' . $interval . '\', \'' . $hook_name . '\' );
    }
}
add_action( \'wp\', \'' . $function_name . '\' );';
	}

}
