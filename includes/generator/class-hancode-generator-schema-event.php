<?php
/**
 * Generate a snippet for Event schema markup.
 *
 * @package Hancode
 */

	/**
	 * Hancode_Generator_Schema_Event class.
	 */
class Hancode_Generator_Schema_Event extends Hancode_Generator_Schema_Base {

	/**
	 * The generator slug.
	 *
	 * @var string
	 */
	public $name = 'schema-event';

	/**
	 * The categories for this generator.
	 *
	 * @var string[]
	 */
	public $categories = array(
		'schema',
	);

	/**
	 * Snippet code type for when it will be saved.
	 *
	 * @var string
	 */
	public $code_type = 'html';

	/**
	 * Default schema type to use.
	 *
	 * @var string
	 */
	private $schema_type = 'Event';

	/**
	 * Set the translatable strings.
	 *
	 * @return void
	 */
	protected function set_strings() {
		$this->title       = __( 'Event Schema', 'hancode' );
		$this->description = __( 'Generate schema markup for conferences, concerts, exhibitions, and other events.', 'hancode' );
	}

	/**
	 * Load the generator tabs.
	 *
	 * @return void
	 */
	protected function load_tabs() {
		$this->tabs = array(
			'info'      => array(
				'label'   => __( 'Info', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						array(
							'type'    => 'description',
							'label'   => __( 'Overview', 'hancode' ),
							'content' => __( 'This generator creates Event schema.org markup for improved SEO and rich search results.', 'hancode' ),
						),
					),
				),
			),
			'event'     => array(
				'label'   => __( 'Event Details', 'hancode' ),
				'columns' => array(
					// Column 1 - Basic event information.
					array(
						array(
							'type'            => 'text',
							'label'           => __( 'Event Name', 'hancode' ),
							'description'     => __( 'The name of the event.', 'hancode' ),
							'id'              => 'event_name',
							'default'         => '',
							'placeholder'     => __( 'My Awesome Event', 'hancode' ),
							'smart_tags'      => true,
							'predefined_tags' => array( 'title' ),
						),
						array(
							'type'            => 'textarea',
							'label'           => __( 'Event Description', 'hancode' ),
							'description'     => __( 'A description of the event.', 'hancode' ),
							'id'              => 'event_description',
							'default'         => '',
							'placeholder'     => __( 'Description of the event...', 'hancode' ),
							'smart_tags'      => true,
							'predefined_tags' => array( 'excerpt' ),
						),
						array(
							'type'            => 'text',
							'label'           => __( 'Event Image URL', 'hancode' ),
							'description'     => __( 'URL of an image representing the event.', 'hancode' ),
							'id'              => 'event_image',
							'default'         => '',
							'placeholder'     => 'https://example.com/event-image.jpg',
							'smart_tags'      => true,
							'predefined_tags' => array( 'featured_image' ),
							'is_image_url'    => true,
						),
					),
					// Column 2 - Dates and status.
					array(
						array(
							'type'        => 'date_and_time',
							'label'       => __( 'Start Date & Time', 'hancode' ),
							'description' => __( 'The start date and time (ISO 8601 format).', 'hancode' ),
							'id'          => 'event_start_date',
							'default'     => '',
							'placeholder' => '2025-04-15T09:00',
						),
						array(
							'type'        => 'date_and_time',
							'label'       => __( 'End Date & Time', 'hancode' ),
							'description' => __( 'The end date and time (ISO 8601 format).', 'hancode' ),
							'id'          => 'event_end_date',
							'default'     => '',
							'placeholder' => '2025-04-15T10:00',
						),
						array(
							'type'        => 'select',
							'label'       => __( 'Event Status', 'hancode' ),
							'description' => __( 'The current status of the event.', 'hancode' ),
							'id'          => 'event_status',
							'default'     => 'https://schema.org/EventScheduled',
							'options'     => array(
								'https://schema.org/EventScheduled'   => __( 'Scheduled', 'hancode' ),
								'https://schema.org/EventCancelled'   => __( 'Cancelled', 'hancode' ),
								'https://schema.org/EventPostponed'   => __( 'Postponed', 'hancode' ),
								'https://schema.org/EventRescheduled' => __( 'Rescheduled', 'hancode' ),
							),
						),
						array(
							'type'        => 'select',
							'label'       => __( 'Attendance Mode', 'hancode' ),
							'description' => __( 'Whether the event is online, offline, or mixed.', 'hancode' ),
							'id'          => 'event_attendance_mode',
							'default'     => 'https://schema.org/OfflineEventAttendanceMode',
							'options'     => array(
								'https://schema.org/OfflineEventAttendanceMode' => __( 'Offline', 'hancode' ),
								'https://schema.org/OnlineEventAttendanceMode'  => __( 'Online', 'hancode' ),
								'https://schema.org/MixedEventAttendanceMode'   => __( 'Mixed (Online & Offline)', 'hancode' ),
							),
						),
					),
				),
			),
			'location'  => array(
				'label'   => __( 'Location', 'hancode' ),
				'columns' => array(
					// Column 1 - Place information.
					array(
						array(
							'type'            => 'text',
							'label'           => __( 'Venue Name', 'hancode' ),
							'description'     => __( 'The name of the venue where the event takes place.', 'hancode' ),
							'id'              => 'location_name',
							'default'         => '',
							'placeholder'     => __( 'Event Center', 'hancode' ),
							'smart_tags'      => true,
							'predefined_tags' => array( 'custom_field' ),
						),
					),
					// Column 2 - Address information.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Street Address', 'hancode' ),
							'description' => __( 'The street address of the venue.', 'hancode' ),
							'id'          => 'location_street',
							'default'     => '',
							'placeholder' => __( '123 Main St', 'hancode' ),
							'smart_tags'  => true,
						),
						array(
							'type'        => 'text',
							'label'       => __( 'City', 'hancode' ),
							'description' => __( 'The city of the venue.', 'hancode' ),
							'id'          => 'location_city',
							'default'     => '',
							'placeholder' => __( 'New York', 'hancode' ),
							'smart_tags'  => true,
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Postal Code', 'hancode' ),
							'description' => __( 'The postal code of the venue.', 'hancode' ),
							'id'          => 'location_postal',
							'default'     => '',
							'placeholder' => __( '10001', 'hancode' ),
							'smart_tags'  => true,
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Country Code', 'hancode' ),
							'description' => __( 'The country code of the venue (e.g., US, UK, CA).', 'hancode' ),
							'id'          => 'location_country',
							'default'     => '',
							'placeholder' => __( 'US', 'hancode' ),
							'smart_tags'  => true,
						),
					),
				),
			),
			'performer' => array(
				'label'   => __( 'Performer', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						array(
							'type'        => 'select',
							'label'       => __( 'Performer Type', 'hancode' ),
							'description' => __( 'The type of performer at the event.', 'hancode' ),
							'id'          => 'performer_type',
							'default'     => 'PerformingGroup',
							'options'     => array(
								'none'            => __( 'No Performer', 'hancode' ),
								'Person'          => __( 'Person', 'hancode' ),
								'PerformingGroup' => __( 'Performing Group', 'hancode' ),
								'MusicGroup'      => __( 'Music Group', 'hancode' ),
								'DanceGroup'      => __( 'Dance Group', 'hancode' ),
								'TheaterGroup'    => __( 'Theater Group', 'hancode' ),
							),
						),
						array(
							'type'            => 'text',
							'label'           => __( 'Performer Name', 'hancode' ),
							'description'     => __( 'The name of the performer or group.', 'hancode' ),
							'id'              => 'performer_name',
							'default'         => '',
							'placeholder'     => __( 'The Performers', 'hancode' ),
							'smart_tags'      => true,
							'predefined_tags' => array( 'author_name' ),
						),
					),
				),
			),
			'offers'    => array(
				'label'   => __( 'Offers', 'hancode' ),
				'columns' => array(
					// Column 1 - Offer details.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Offer Name', 'hancode' ),
							'description' => __( 'The name of the offer (e.g., General Admission).', 'hancode' ),
							'id'          => 'offer_name',
							'name'        => 'offer_name[]',
							'repeater'    => 'offer_items',
							'default'     => '',
							'placeholder' => __( 'General Admission', 'hancode' ),
							'smart_tags'  => true,
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Price', 'hancode' ),
							'description' => __( 'The price of the ticket.', 'hancode' ),
							'id'          => 'offer_price',
							'name'        => 'offer_price[]',
							'repeater'    => 'offer_items',
							'default'     => '',
							'placeholder' => __( '25.00', 'hancode' ),
							'smart_tags'  => true,
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Currency', 'hancode' ),
							'description' => __( 'The currency code (e.g., USD, EUR, GBP).', 'hancode' ),
							'id'          => 'offer_currency',
							'name'        => 'offer_currency[]',
							'repeater'    => 'offer_items',
							'default'     => 'USD',
							'placeholder' => __( 'USD', 'hancode' ),
							'smart_tags'  => true,
						),
					),
					// Column 2 - Additional offer details.
					array(
						array(
							'type'        => 'date',
							'label'       => __( 'Valid From', 'hancode' ),
							'description' => __( 'The date when the ticket goes on sale (YYYY-MM-DD).', 'hancode' ),
							'id'          => 'offer_valid_from',
							'name'        => 'offer_valid_from[]',
							'repeater'    => 'offer_items',
							'default'     => '',
							'placeholder' => __( '2025-01-01', 'hancode' ),
							'smart_tags'  => false,
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Ticket URL', 'hancode' ),
							'description' => __( 'URL where tickets can be purchased.', 'hancode' ),
							'id'          => 'offer_url',
							'name'        => 'offer_url[]',
							'repeater'    => 'offer_items',
							'default'     => '',
							'placeholder' => 'https://example.com/tickets',
							'smart_tags'  => true,
						),
						array(
							'type'        => 'select',
							'label'       => __( 'Availability', 'hancode' ),
							'description' => __( 'The availability status of tickets.', 'hancode' ),
							'id'          => 'offer_availability',
							'name'        => 'offer_availability[]',
							'repeater'    => 'offer_items',
							'default'     => 'https://schema.org/InStock',
							'options'     => array(
								'https://schema.org/InStock'     => __( 'In Stock', 'hancode' ),
								'https://schema.org/SoldOut'     => __( 'Sold Out', 'hancode' ),
								'https://schema.org/PreOrder'    => __( 'Pre-Order', 'hancode' ),
								'https://schema.org/OutOfStock'  => __( 'Out of Stock', 'hancode' ),
								'https://schema.org/Discontinued' => __( 'Discontinued', 'hancode' ),
							),
						),
					),
					// Column 3 - Repeater button.
					array(
						array(
							'type'        => 'repeater_button',
							'id'          => 'offer_items',
							'button_text' => __( 'Add Another Offer', 'hancode' ),
						),
					),
				),
			),
		);
	}

	/**
	 * Generate the snippet code without processing smart tags.
	 *
	 * @return string
	 */
	protected function generate_snippet_code() {

		$schema = array(
			'@context'    => 'https://schema.org',
			'@type'       => 'Event',
			'name'        => $this->get_value( 'event_name' ),
			'description' => $this->get_value( 'event_description' ),
		);

		$image = $this->get_value( 'event_image' );
		if ( ! empty( $image ) ) {
			$schema['image'] = $image;
		}

		$start_date = $this->get_value( 'event_start_date' );
		if ( ! empty( $start_date ) ) {
			$schema['startDate'] = $start_date;
		}

		$end_date = $this->get_value( 'event_end_date' );
		if ( ! empty( $end_date ) ) {
			$schema['endDate'] = $end_date;
		}

		$schema['eventStatus']         = $this->get_value( 'event_status' );
		$schema['eventAttendanceMode'] = $this->get_value( 'event_attendance_mode' );

		$location_name = $this->get_value( 'location_name' );
		if ( ! empty( $location_name ) ) {
			$schema['location'] = array(
				'@type' => 'Place',
				'name'  => $location_name,
			);

			$street = $this->get_value( 'location_street' );
			if ( ! empty( $street ) ) {
				$schema['location']['address'] = array(
					'@type'         => 'PostalAddress',
					'streetAddress' => $street,
				);

				$city = $this->get_value( 'location_city' );
				if ( ! empty( $city ) ) {
					$schema['location']['address']['addressLocality'] = $city;
				}

				$postal = $this->get_value( 'location_postal' );
				if ( ! empty( $postal ) ) {
					$schema['location']['address']['postalCode'] = $postal;
				}

				$country = $this->get_value( 'location_country' );
				if ( ! empty( $country ) ) {
					$schema['location']['address']['addressCountry'] = $country;
				}
			}
		}

		$performer_type = $this->get_value( 'performer_type' );
		$performer_name = $this->get_value( 'performer_name' );
		if ( 'none' !== $performer_type && ! empty( $performer_name ) ) {
			$schema['performer'] = array(
				'@type' => $performer_type,
				'name'  => $performer_name,
			);
		}

		// Get the offer items.
		$offer_names        = $this->get_value( 'offer_name' );
		$offer_prices       = $this->get_value( 'offer_price' );
		$offer_currencies   = $this->get_value( 'offer_currency' );
		$offer_valid_from   = $this->get_value( 'offer_valid_from' );
		$offer_urls         = $this->get_value( 'offer_url' );
		$offer_availability = $this->get_value( 'offer_availability' );

		// If we have offer names, add them to the schema.
		if ( ! empty( $offer_names ) ) {
			// Convert to arrays if single values.
			if ( ! is_array( $offer_names ) ) {
				$offer_names        = array( $offer_names );
				$offer_prices       = array( $offer_prices );
				$offer_currencies   = array( $offer_currencies );
				$offer_valid_from   = array( $offer_valid_from );
				$offer_urls         = array( $offer_urls );
				$offer_availability = array( $offer_availability );
			}

			$schema['offers'] = array();

			// Add each offer to the schema.
			foreach ( $offer_names as $index => $offer_name ) {
				if ( ! empty( $offer_name ) ) {
					$offer = array(
						'@type' => 'Offer',
						'name'  => $offer_name,
					);

					if ( ! empty( $offer_prices[ $index ] ) ) {
						$offer['price']         = $offer_prices[ $index ];
						$offer['priceCurrency'] = $offer_currencies[ $index ] ?? 'USD';
					}

					if ( ! empty( $offer_valid_from[ $index ] ) ) {
						$offer['validFrom'] = $offer_valid_from[ $index ];
					}

					if ( ! empty( $offer_urls[ $index ] ) ) {
						$offer['url'] = $offer_urls[ $index ];
					}

					if ( ! empty( $offer_availability[ $index ] ) ) {
						$offer['availability'] = $offer_availability[ $index ];
					}

					$schema['offers'][] = $offer;
				}
			}
		}

		// Encode the schema to JSON with pretty print.
		$json = wp_json_encode( $schema, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES );

		// Return the properly formatted schema JSON-LD with script tags.
		return '<script type="application/ld+json">' . "\n" . $json . "\n" . '</script>';
	}
}
