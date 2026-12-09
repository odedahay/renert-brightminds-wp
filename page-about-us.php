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
                                <a class="about-hero__home" href="<?php echo esc_url(home_url('/')); ?>"><?php esc_html_e('Home', 'calgarybrightminds-theme'); ?></a></li>
                            <li class="about-hero__current">
                                <span class="about-hero__separator" aria-hidden="true">›</span>
                                <span aria-current="page"><?php echo esc_html(get_the_title()); ?></span>
                            </li>
                        </ol>
                    </nav>
                    <h1 class="about-hero__title" id="about-hero-title"><?php echo esc_html(get_the_title()); ?></h1>
                    <p class="about-hero__tagline"><?php esc_html_e('The Renert name families know and trust in education.', 'calgarybrightminds-theme'); ?></p>
                </div>

                <!-- <img class="about-hero__artwork" src="<?php //echo esc_url(get_theme_file_uri('/assets/images/about-hero-banner.png')); ?>" width="709" height="366" alt=""> -->
            </div>
        </section>

        <section class="who-we-are" aria-labelledby="who-we-are-title">
            <div class="who-we-are__inner">
                <img
                    class="who-we-are__image"
                    src="<?php echo esc_url(get_theme_file_uri('/assets/images/renert-school-classroom.jpg')); ?>"
                    width="1536"
                    height="1024"
                    alt="<?php esc_attr_e('A teacher helps students with their work in a classroom.', 'calgarybrightminds-theme'); ?>"
                    loading="lazy"
                >

                <article id="post-<?php echo absint(get_the_ID()); ?>" <?php post_class('who-we-are__content'); ?>>
                    <h2 class="section-title" id="who-we-are-title">
                        <?php esc_html_e('Who We Are', 'calgarybrightminds-theme'); ?>
                    </h2>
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
