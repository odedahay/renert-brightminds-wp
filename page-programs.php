<?php

/**
 * About Us page template.
 */
defined('ABSPATH') || exit;

get_header();
?>
<main id="primary" class="about-page">
    <?php while (have_posts()) : the_post(); ?>
        <?php
        $about_blocks = array();
        $founder_blocks = array();
        foreach (parse_blocks(get_the_content()) as $block) {
            if ('founder-message' === ($block['attrs']['anchor'] ?? '')) {
                $founder_blocks[] = $block;
            } else {
                $about_blocks[] = $block;
            }
        }
        ?>
        <section class="about-hero" aria-labelledby="about-hero-title">
            <div class="about-hero__inner">
                <div class="about-hero__content">
                    <nav class="about-hero__breadcrumb" aria-label="<?php esc_attr_e('Breadcrumb', 'calgarybrightminds-theme'); ?>">
                        <ol class="about-hero__breadcrumb-list">
                            <li>
                                <a class="about-hero__home" href="<?php echo esc_url(home_url('/')); ?>"><?php esc_html_e('Home', 'calgarybrightminds-theme'); ?></a>
                            </li>
                            <li class="about-hero__current">
                                <span class="about-hero__separator" aria-hidden="true">›</span>
                                <span aria-current="page"><?php echo esc_html(get_the_title()); ?></span>
                            </li>
                        </ol>
                    </nav>
                    <h1 class="about-hero__title" id="about-hero-title"><?php echo esc_html(get_the_title()); ?></h1>
                    <!-- <p class="about-hero__tagline">
                        <?php esc_html_e('Math & Writing Programs for 
Kids in Calgary', 'calgarybrightminds-theme'); ?>
                    </p> -->
                </div>

                <img class="about-hero__artwork" src="<?php echo esc_url(get_theme_file_uri('/assets/images/about-hero-artwork.png')); ?>" width="709" height="366" alt="">
            </div>
        </section>

        <section class="who-we-are who-we-are--writing who-we-are--program" aria-labelledby="who-we-are-title">

            <div class="who-we-are__inner">

                <header class="who-we-are__content">
                    <h2 class="section-title" id="who-we-are-title">
                        <?php esc_html_e('Math & Writing Programs for Kids in Calgary', 'calgarybrightminds-theme'); ?>
                    </h2>
                </header>

                <!-- <img
                    class="who-we-are__image"
                    src="<?php echo esc_url(get_theme_file_uri('/assets/images/program-image.jpg')); ?>"
                    width="1536"
                    height="1024"
                    alt="<?php esc_attr_e('A teacher helps students with their work in a classroom.', 'calgarybrightminds-theme'); ?>"
                    loading="lazy"
                > -->

                <article id="post-<?php echo absint(get_the_ID()); ?>"
                    <?php post_class('who-we-are__content'); ?>>

                    <div class="who-we-are__copy">
                        <?php
                        echo apply_filters('the_content', post_password_required()
                            ? get_the_password_form()
                            : serialize_blocks($about_blocks));
                        ?>

                        <?php if (!post_password_required()) : ?>
                            <?php wp_link_pages(array(
                                'before' => '<nav class="page-links" aria-label="' . esc_attr__('Page sections', 'calgarybrightminds-theme') . '">',
                                'after' => '</nav>',
                            )); ?>
                        <?php endif; ?>
                    </div>
                </article>
            </div>
        </section>

        <section class="programs programs--about" id="our-programs" aria-labelledby="about-programs-title">
            <div class="programs__header">
                <h2 class="section-title programs__title" id="about-programs-title"><?php esc_html_e('Our Programs', 'calgarybrightminds-theme'); ?></h2>
                <p class="programs__copy">
                    <?php esc_html_e('Targeted learning support in key subject areas to help students build strong foundations and achieve their goals.', 'calgarybrightminds-theme'); ?></p>
            </div>

            <div class="programs__grid programs__grid-2-column">
                <?php
                $math_page = get_page_by_path('math-program');
                $math_url = $math_page && 'publish' === $math_page->post_status
                    ? get_permalink($math_page)
                    : home_url('/programs/math/');
                ?>
                <article class="program-card program-card--summary program-card--blue">
                    <h3 class="program-card__title">
                        <img src="<?php echo esc_url(get_theme_file_uri('/assets/icons/calculator-line.svg')); ?>" width="36" height="36" alt="">
                        <?php esc_html_e('Math', 'calgarybrightminds-theme'); ?>
                    </h3>
                    <p class="program-card__copy">
                        <?php esc_html_e('Build a strong understanding of key math concepts, improve problem-solving skills, and gain confidence at every level.', 'calgarybrightminds-theme'); ?>
                    </p>
                    <a class="button program-card__link" href="<?php echo esc_url($math_url); ?>">
                        <?php esc_html_e('Explore Math', 'calgarybrightminds-theme'); ?>
                    </a>
                </article>

                <?php
                $writing_page = get_page_by_path('writing-program');
                $writing_url = $writing_page && 'publish' === $writing_page->post_status
                    ? get_permalink($writing_page)
                    : home_url('/programs/writing/');
                ?>
                <article class="program-card program-card--summary program-card--green">
                    <h3 class="program-card__title">
                        <img src="<?php echo esc_url(get_theme_file_uri('/assets/icons/file-edit-line.svg')); ?>" width="36" height="36" alt="">
                        <?php esc_html_e('Writing', 'calgarybrightminds-theme'); ?>
                    </h3>
                    <p class="program-card__copy">
                        <?php esc_html_e('Develop clear, confident, and effective writing skills through personalized instruction and practical practice.', 'calgarybrightminds-theme'); ?>
                    </p>
                    <a class="button program-card__link" href="<?php echo esc_url($writing_url); ?>">
                        <?php esc_html_e('Explore Writing', 'calgarybrightminds-theme'); ?>
                    </a>
                </article>
            </div>
        </section>
        <section class="personalized-banner" aria-labelledby="personalized-banner-title">
            <div class="personalized-banner__panel">
                <img
                    class="personalized-banner__icon"
                    src="<?php echo esc_url(get_theme_file_uri('/assets/icons/personalized-assessment.svg')); ?>"
                    width="126"
                    height="134"
                    alt=""
                    loading="lazy">
                <div class="personalized-banner__content">
                    <h2 class="section-title personalized-banner__title" id="personalized-banner-title"><?php esc_html_e('A Personalized Learning Approach', 'calgarybrightminds-theme'); ?></h2>
                    <p class="personalized-banner__copy"><?php esc_html_e('Every child completes an assessment before entering the program and is matched with an appropriate peer group and instructor.', 'calgarybrightminds-theme'); ?></p>
                </div>
            </div>
        </section>

        <?php if ($founder_blocks && !post_password_required()) : ?>
            <section class="founder-message" aria-label="<?php esc_attr_e('Message from our founder', 'calgarybrightminds-theme'); ?>">
                <?php echo apply_filters('the_content', serialize_blocks($founder_blocks)); ?>
            </section>
        <?php endif; ?>

        <section class="contact-team" aria-labelledby="contact-team-title">
            <div class="contact-team__inner">
                <div class="contact-team__content">
                    <h2 class="section-title contact-team__title" id="contact-team-title"><?php esc_html_e('Contact Our Team', 'calgarybrightminds-theme'); ?></h2>
                    <p class="contact-team__copy"><?php esc_html_e('Learn how Renert Bright Minds can support your child’s learning journey.', 'calgarybrightminds-theme'); ?></p>
                </div>
                <a class="button button--primary contact-team__button" href="<?php echo esc_url(home_url('/contact/')); ?>"><?php esc_html_e('Contact Us', 'calgarybrightminds-theme'); ?></a>
            </div>
        </section>
    <?php endwhile; ?>
</main>
<?php get_footer(); ?>