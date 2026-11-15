<?php
/**
 * Math program page template.
 */
defined('ABSPATH') || exit;

get_header();

$about_programs = array(
    array(
        'slug' => 'math-program',
        'color' => 'blue',
        'icon' => 'calculator-line.svg',
        'title' => __('Math', 'calgarybrightminds-theme'),
        'description' => __('Build a strong understanding of key math concepts, improve problem-solving skills, and gain confidence at every level.', 'calgarybrightminds-theme'),
        'label' => __('Explore Math', 'calgarybrightminds-theme'),
    ),
    array(
        'slug' => 'writing-program',
        'color' => 'green',
        'icon' => 'file-edit-line.svg',
        'title' => __('Writing', 'calgarybrightminds-theme'),
        'description' => __('Develop clear, confident, and effective writing skills through personalized instruction and practical practice.', 'calgarybrightminds-theme'),
        'label' => __('Explore Writing', 'calgarybrightminds-theme'),
    ),
);
?>
<main id="primary" class="about-page">
    <?php while (have_posts()) : the_post(); ?>
        <section class="about-hero about-hero--math" aria-labelledby="math-hero-title">
            <div class="about-hero__inner">
                <div class="about-hero__content">
                    <nav class="about-hero__breadcrumb" aria-label="<?php esc_attr_e('Breadcrumb', 'calgarybrightminds-theme'); ?>">
                        <ol class="about-hero__breadcrumb-list">
                            <li><a class="about-hero__home" href="<?php echo esc_url(home_url('/')); ?>"><?php esc_html_e('Home', 'calgarybrightminds-theme'); ?></a></li>
                            <li class="about-hero__current">
                                <span class="about-hero__separator" aria-hidden="true">›</span>
                                <a class="about-hero__home" href="<?php echo esc_url(home_url('/about-us/')); ?>"><?php esc_html_e('About Us', 'calgarybrightminds-theme'); ?></a>
                            </li>
                            <li class="about-hero__current">
                                <span class="about-hero__separator" aria-hidden="true">›</span>
                                <span aria-current="page"><?php esc_html_e('Math', 'calgarybrightminds-theme'); ?></span>
                            </li>
                        </ol>
                    </nav>
                    <h1 class="about-hero__title" id="math-hero-title">
                        <?php esc_html_e('Math Program For Kids', 'calgarybrightminds-theme'); ?>
                    </h1>
                </div>

                <img class="about-hero__artwork" src="<?php echo esc_url(get_theme_file_uri('/assets/images/math-hero-artwork.png')); ?>" width="709" height="366" alt="">
            </div>
        </section>

        <section class="who-we-are who-we-are--program" aria-labelledby="math-program-title">
            <div class="who-we-are__inner">
                <header class="who-we-are__content">
                    <h2 class="section-title who-we-are__title" id="math-program-title">
                        <?php esc_html_e('About the Program', 'calgarybrightminds-theme'); ?>
                    </h2>
                    <a class="button who-we-are__back" href="<?php echo esc_url(home_url('/about-us/')); ?>">
                        <?php esc_html_e('Back to About Us', 'calgarybrightminds-theme'); ?>
                    </a>
                </header>

                <div class="who-we-are__copy">
                    <p><?php esc_html_e('The Renert Bright Minds Math program was created by Aaron and Moses Renert, two of Western Canada’s leading mathematics educators. Together, they bring over 40 years of combined experience teaching mathematics to over 25,000 students of all ages (kindergarten to university).', 'calgarybrightminds-theme'); ?></p>
                    <p><?php esc_html_e('Our after-school Math program is based on the most successful mathematics programs in the world, including Singapore Math, Russian Mathematics, Harvard Math Circles, mental math, and multiplication tables to build strong problem-solving skills.', 'calgarybrightminds-theme'); ?></p>
                    <p><?php esc_html_e('Our students progress through mathematical topics ahead of grade level, and when they encounter the same topics in school, they are already familiar with them and can handle them with ease. The longer students study with Renert Bright Minds, the more advanced they will be in mathematics and analytical reasoning as compared with their peers in school.', 'calgarybrightminds-theme'); ?></p>
                </div>
            </div>
        </section>

        <section class="programs programs--about programs--math" aria-labelledby="math-learning-title">
            <div class="programs__header">
                <h2 class="section-title" id="math-learning-title">
                    <?php esc_html_e('What students learn', 'calgarybrightminds-theme'); ?>
                </h2>
            </div>

            <div class="programs__grid">
                <article class="program-card program-card--summary program-card--learning">
                    <h3 class="program-card__title"><?php esc_html_e('Mental Math Skill', 'calgarybrightminds-theme'); ?></h3>
                    <p class="program-card__copy">
                        <?php esc_html_e('We instill complete mastery of arithmetic by developing mental math skills.', 'calgarybrightminds-theme'); ?>
                    </p>
                </article>

                <article class="program-card program-card--summary program-card--learning">
                    <h3 class="program-card__title"><?php esc_html_e('Deep Understanding', 'calgarybrightminds-theme'); ?></h3>
                    <p class="program-card__copy">
                        <?php esc_html_e('We don’t just focus on the “how,” but also on the “why” or theory behind the mathematics. Students are encouraged to find specific solutions, both individually and collectively, and to generalize those solutions to gain a broader understanding of problem-solving in general.', 'calgarybrightminds-theme'); ?>
                    </p>
                </article>

                <article class="program-card program-card--summary program-card--learning">
                    <h3 class="program-card__title"><?php esc_html_e('Creative Thinking', 'calgarybrightminds-theme'); ?></h3>
                    <p class="program-card__copy">
                        <?php esc_html_e('We foster creative thinking and problem solving skills by working on puzzles, riddles, math Olympiads problems, chess, and games of logic. Classes are highly interactive, fun, and students participate throughout by sharing solutions and ideas. As a result, kids practice the concepts we teach because they have fun doing them.', 'calgarybrightminds-theme'); ?>
                    </p>
                </article>
            </div>

            <div class="programs__actions">
                <a class="button program-card__link" href="<?php echo esc_url(home_url('/about-us/writing/')); ?>">
                    <?php esc_html_e('Explore Writing Program', 'calgarybrightminds-theme'); ?>
                </a>
            </div>
        </section>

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
