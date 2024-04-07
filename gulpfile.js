// const { src, dest, series.dest, watch } = require('gulp');
import gulp from 'gulp';
import autoprefixer from 'gulp-autoprefixer';
// const babel from 'gulp-babel');
import cleanCSS from 'gulp-clean-css';
// import uglify from 'gulp-uglify-es').default;
import del from 'del';
import browserSync from 'browser-sync';
// import svgSprite from 'gulp-svg-sprite');
import sourcemaps from 'gulp-sourcemaps';
import htmlmin from 'gulp-htmlmin';
// import notify from 'gulp-notify');
import image from 'gulp-image';
import concat from 'gulp-concat';
import dotenv from 'dotenv';
import gulpif from 'gulp-if';
import dartSass from 'sass';
import gulpSass from 'gulp-sass';
const sass = gulpSass(dartSass);

browserSync.create();
dotenv.config();

console.log('process.env.NODE_ENV', process.env.NODE_ENV);

const isDev = process.env.NODE_ENV === 'development';
const isProd = process.env.NODE_ENV === 'production';

console.log({ isDev, isProd });

const clean = () => {
  return del(['dist/*']);
};

// export const styles = () => {
//   return gulp
//     .src('./src/css/**/*.css')
//     .pipe(gulpif(isDev, sourcemaps.init()))
//     .pipe(
//       autoprefixer({
//         cascade: false,
//       })
//     )
//     .pipe(cleanCSS({ level: 2 }))
//     .pipe(concat('main.css'))
//     .pipe(gulpif(isDev, sourcemaps.write('.')))
//     .pipe(gulp.dest('./dist/css/'))
//     .pipe(browserSync.stream());
// };

const buildStyles = () => {
  return (
    gulp
      // .src('./src/sass/**/*.scss')
      .src('./src/sass/style.scss')
      .pipe(sass().on('error', sass.logError))
      .pipe(gulpif(isDev, sourcemaps.init()))
      .pipe(cleanCSS({ level: 2 }))
      .pipe(concat('main.css'))
      .pipe(gulp.dest('./dist/css/'))
      .pipe(browserSync.stream())
  );
};

const resources = () => {
  return gulp.src('./src/fonts/**').pipe(gulp.dest('./dist/fonts'));
};

const images = () => {
  return gulp
    .src([
      './src/img/**.jpg',
      './src/img/**.png',
      './src/img/**.jpeg',
      './src/img/*.svg',
      './src/img/**/*.jpg',
      './src/img/**/*.png',
      './src/img/**/*.jpeg',
    ])
    .pipe(gulpif(isProd, image()))
    .pipe(gulp.dest('./dist/img'));
};

const scripts = () => {
  return (
    gulp
      .src(['./src/js/components/**.js', './src/js/main.js'])
      .pipe(gulpif(isDev, sourcemaps.init()))
      // .pipe(
      //   babel({
      //     presets: ['@babel/env'],
      //   })
      // )
      .pipe(concat('main.js'))
      // .pipe(gulpif(isProd, uglify().on('error', notify.onError())))
      .pipe(gulpif(isDev, sourcemaps.write('.')))
      .pipe(gulp.dest('./dist/js'))
      .pipe(browserSync.stream())
  );
};

const watchFiles = () => {
  browserSync.init({
    server: {
      baseDir: './dist',
    },
  });

  // gulp.watch('./src/css/**/*.css', styles);
  gulp.watch('./src/sass/**/*.scss', buildStyles);
  gulp.watch('./src/js/**/*.js', scripts);
  gulp.watch('./src/*.html', htmlMinify);
  // gulp.watch('./src/js/**/*.js', scripts);
  gulp.watch('./src/resources/**', resources);
  gulp.watch('./src/img/*.{jpg,jpeg,png,svg}', images);
  gulp.watch('./src/img/**/*.{jpg,jpeg,png}', images);
  // gulp.watch('./src/img/svg/**.svg', svgSprites);
};

export const htmlMinify = () => {
  return gulp
    .src('src/**/*.html')
    .pipe(
      gulpif(
        isProd,
        htmlmin({
          collapseWhitespace: true,
        })
      )
    )
    .pipe(gulp.dest('dist'))
    .pipe(browserSync.stream());
};

// exports.htmlMinify = htmlMinify;

export default isDev
  ? gulp.series(clean, scripts, buildStyles, resources, images, htmlMinify, watchFiles)
  : gulp.series(clean, scripts, buildStyles, resources, images, htmlMinify);
