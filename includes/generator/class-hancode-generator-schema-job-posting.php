<?php
/**
 * Generate a snippet for Job Posting schema markup.
 *
 * @package Hancode
 */

/**
 * Hancode_Generator_Schema_Job_Posting class.
 */
class Hancode_Generator_Schema_Job_Posting extends Hancode_Generator_Schema_Base {

	/**
	 * The generator slug.
	 *
	 * @var string
	 */
	public $name = 'schema-job-posting';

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
	 * Set the translatable strings.
	 *
	 * @return void
	 */
	protected function set_strings() {
		$this->title       = __( 'Job Posting Schema', 'hancode' );
		$this->description = __( 'Generate schema markup for job listings and employment opportunities.', 'hancode' );
	}

	/**
	 * Load the generator tabs.
	 *
	 * @return void
	 */
	protected function load_tabs() {
		$this->tabs = array(
			'info'         => array(
				'label'   => __( 'Info', 'hancode' ),
				'columns' => array(
					// Column 1.
					array(
						array(
							'type'    => 'description',
							'label'   => __( 'Overview', 'hancode' ),
							'content' => __( 'This generator creates Job Posting schema.org markup for improved SEO and rich search results.', 'hancode' ),
						),
					),
				),
			),
			'job'          => array(
				'label'   => __( 'Job Details', 'hancode' ),
				'columns' => array(
					// Column 1 - Basic job information.
					array(
						array(
							'type'            => 'text',
							'label'           => __( 'Job Title', 'hancode' ),
							'description'     => __( 'The title of the job posting.', 'hancode' ),
							'id'              => 'job_title',
							'default'         => '',
							'placeholder'     => __( 'Software Engineer', 'hancode' ),
							'smart_tags'      => true,
							'predefined_tags' => array( 'title' ),
						),
						array(
							'type'            => 'textarea',
							'label'           => __( 'Job Description', 'hancode' ),
							'description'     => __( 'A detailed description of the job.', 'hancode' ),
							'id'              => 'job_description',
							'default'         => '',
							'placeholder'     => __( 'Description of the job...', 'hancode' ),
							'smart_tags'      => true,
							'predefined_tags' => array( 'excerpt' ),
						),
					),
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Industry', 'hancode' ),
							'description' => __( 'The industry of the job (e.g., IT, Healthcare, Education).', 'hancode' ),
							'id'          => 'job_industry',
							'smart_tags'  => true,
							'default'     => '',
							'placeholder' => __( 'Information Technology', 'hancode' ),
						),
						array(
							'type'        => 'select',
							'label'       => __( 'Employment Type', 'hancode' ),
							'description' => __( 'The type of employment.', 'hancode' ),
							'id'          => 'job_employment_type',
							'default'     => 'FULL_TIME',
							'options'     => array(
								'FULL_TIME' => __( 'Full Time', 'hancode' ),
								'PART_TIME' => __( 'Part Time', 'hancode' ),
								'CONTRACT'  => __( 'Contract', 'hancode' ),
								'TEMPORARY' => __( 'Temporary', 'hancode' ),
								'INTERN'    => __( 'Intern', 'hancode' ),
								'VOLUNTEER' => __( 'Volunteer', 'hancode' ),
								'PER_DIEM'  => __( 'Per Diem', 'hancode' ),
								'OTHER'     => __( 'Other', 'hancode' ),
							),
						),
						array(
							'type'        => 'select',
							'label'       => __( 'Job Location Type', 'hancode' ),
							'description' => __( 'The type of work location.', 'hancode' ),
							'id'          => 'job_location_type',
							'default'     => 'TELECOMMUTE',
							'options'     => array(
								'TELECOMMUTE' => __( 'Remote', 'hancode' ),
								'ONSITE'      => __( 'On-site', 'hancode' ),
								'HYBRID'      => __( 'Hybrid', 'hancode' ),
							),
						),
					),
					// Column 2 - Dates and requirements.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Work Hours', 'hancode' ),
							'description' => __( 'The number of hours per week.', 'hancode' ),
							'id'          => 'job_work_hours',
							'default'     => '',
							'placeholder' => '40',
							'smart_tags'  => true,
						),
						array(
							'type'        => 'date',
							'label'       => __( 'Date Posted', 'hancode' ),
							'description' => __( 'The date when the job was posted.', 'hancode' ),
							'id'          => 'job_date_posted',
							'default'     => '',
							'placeholder' => '2025-01-01',
						),
						array(
							'type'        => 'date',
							'label'       => __( 'Valid Through', 'hancode' ),
							'description' => __( 'The date when the job posting expires.', 'hancode' ),
							'id'          => 'job_valid_through',
							'default'     => '',
							'placeholder' => '2025-12-31',
						),
					),
				),
			),
			'organization' => array(
				'label'   => __( 'Organization', 'hancode' ),
				'columns' => array(
					// Column 1 - Organization details.
					array(
						array(
							'type'            => 'text',
							'label'           => __( 'Organization Name', 'hancode' ),
							'description'     => __( 'The name of the hiring organization.', 'hancode' ),
							'id'              => 'org_name',
							'default'         => '',
							'placeholder'     => __( 'Company Name', 'hancode' ),
							'smart_tags'      => true,
							'predefined_tags' => array(),
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Organization Website', 'hancode' ),
							'description' => __( 'The website URL of the organization.', 'hancode' ),
							'id'          => 'org_website',
							'default'     => '',
							'smart_tags'  => true,
							'placeholder' => 'https://example.com',
						),
						array(
							'type'            => 'text',
							'label'           => __( 'Organization Logo', 'hancode' ),
							'description'     => __( 'URL of the organization logo.', 'hancode' ),
							'id'              => 'org_logo',
							'default'         => '',
							'placeholder'     => 'https://example.com/logo.png',
							'smart_tags'      => true,
							'predefined_tags' => array( 'featured_image' ),
							'is_image_url'    => true,
						),
					),
				),
			),
			'location'     => array(
				'label'   => __( 'Location', 'hancode' ),
				'columns' => array(
					// Column 1 - Location details.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Street Address', 'hancode' ),
							'description' => __( 'The street address of the job location.', 'hancode' ),
							'id'          => 'location_street',
							'default'     => '',
							'placeholder' => __( '123 Main St', 'hancode' ),
							'smart_tags'  => true,
						),
						array(
							'type'        => 'text',
							'label'       => __( 'City', 'hancode' ),
							'description' => __( 'The city of the job location.', 'hancode' ),
							'id'          => 'location_city',
							'default'     => '',
							'placeholder' => __( 'New York', 'hancode' ),
							'smart_tags'  => true,
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Postal Code', 'hancode' ),
							'description' => __( 'The postal code of the job location.', 'hancode' ),
							'id'          => 'location_postal',
							'default'     => '',
							'placeholder' => __( '10001', 'hancode' ),
							'smart_tags'  => true,
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Country Code', 'hancode' ),
							'description' => __( 'The country code of the job location (e.g., US, UK, CA).', 'hancode' ),
							'id'          => 'location_country',
							'default'     => '',
							'placeholder' => __( 'US', 'hancode' ),
							'smart_tags'  => true,
						),
					),
				),
			),
			'salary'       => array(
				'label'   => __( 'Salary', 'hancode' ),
				'columns' => array(
					// Column 1 - Salary details.
					array(
						array(
							'type'        => 'text',
							'label'       => __( 'Base Salary', 'hancode' ),
							'description' => __( 'The base salary amount.', 'hancode' ),
							'id'          => 'salary_base',
							'default'     => '',
							'placeholder' => '50000',
							'smart_tags'  => true,
						),
						array(
							'type'        => 'text',
							'label'       => __( 'Currency', 'hancode' ),
							'description' => __( 'The currency code (e.g., USD, EUR, GBP).', 'hancode' ),
							'id'          => 'salary_currency',
							'default'     => 'USD',
							'placeholder' => __( 'USD', 'hancode' ),
							'smart_tags'  => true,
						),
						array(
							'type'        => 'select',
							'label'       => __( 'Salary Unit', 'hancode' ),
							'description' => __( 'The unit of time for the salary.', 'hancode' ),
							'id'          => 'salary_unit',
							'default'     => 'YEAR',
							'options'     => array(
								'HOUR'  => __( 'Per Hour', 'hancode' ),
								'DAY'   => __( 'Per Day', 'hancode' ),
								'WEEK'  => __( 'Per Week', 'hancode' ),
								'MONTH' => __( 'Per Month', 'hancode' ),
								'YEAR'  => __( 'Per Year', 'hancode' ),
							),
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
			'@type'       => 'JobPosting',
			'title'       => $this->get_value( 'job_title' ),
			'description' => $this->get_value( 'job_description' ),
		);

		// Add industry if set.
		$industry = $this->get_value( 'job_industry' );
		if ( ! empty( $industry ) ) {
			$schema['industry'] = $industry;
		}

		// Add employment type.
		$schema['employmentType'] = $this->get_value( 'job_employment_type' );

		// Add work hours if set.
		$work_hours = $this->get_value( 'job_work_hours' );
		if ( ! empty( $work_hours ) ) {
			$schema['workHours'] = $work_hours;
		}

		// Add dates.
		$date_posted = $this->get_value( 'job_date_posted' );
		if ( ! empty( $date_posted ) ) {
			$schema['datePosted'] = $date_posted;
		}

		$valid_through = $this->get_value( 'job_valid_through' );
		if ( ! empty( $valid_through ) ) {
			$schema['validThrough'] = $valid_through;
		}

		// Add job location type.
		$schema['jobLocationType'] = $this->get_value( 'job_location_type' );

		// Add organization details.
		$org_name = $this->get_value( 'org_name' );
		if ( ! empty( $org_name ) ) {
			$schema['hiringOrganization'] = array(
				'@type' => 'Organization',
				'name'  => $org_name,
			);

			$org_website = $this->get_value( 'org_website' );
			if ( ! empty( $org_website ) ) {
				$schema['hiringOrganization']['sameAs'] = $org_website;
			}

			$org_logo = $this->get_value( 'org_logo' );
			if ( ! empty( $org_logo ) ) {
				$schema['hiringOrganization']['logo'] = $org_logo;
			}
		}

		// Add location details.
		$street = $this->get_value( 'location_street' );
		if ( ! empty( $street ) ) {
			$schema['jobLocation'] = array(
				'@type'   => 'Place',
				'address' => array(
					'@type'         => 'PostalAddress',
					'streetAddress' => $street,
				),
			);

			$city = $this->get_value( 'location_city' );
			if ( ! empty( $city ) ) {
				$schema['jobLocation']['address']['addressLocality'] = $city;
			}

			$postal = $this->get_value( 'location_postal' );
			if ( ! empty( $postal ) ) {
				$schema['jobLocation']['address']['postalCode'] = $postal;
			}

			$country = $this->get_value( 'location_country' );
			if ( ! empty( $country ) ) {
				$schema['jobLocation']['address']['addressCountry'] = $country;
			}
		}

		// Add salary details.
		$base_salary = $this->get_value( 'salary_base' );
		if ( ! empty( $base_salary ) ) {
			$schema['baseSalary'] = array(
				'@type'    => 'MonetaryAmount',
				'currency' => $this->get_value( 'salary_currency' ),
				'value'    => array(
					'@type'    => 'QuantitativeValue',
					'value'    => $base_salary,
					'unitText' => $this->get_value( 'salary_unit' ),
				),
			);
		}

		// Encode the schema to JSON with pretty print.
		$json = wp_json_encode( $schema, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES );

		// Return the properly formatted schema JSON-LD with script tags.
		return '<script type="application/ld+json">' . "\n" . $json . "\n" . '</script>';
	}
}
