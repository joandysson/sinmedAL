var gulp = require("gulp"),
  sass = require("gulp-sass")(require("sass")),
  rename = require("gulp-rename"),
  cleanCSS = require("gulp-clean-css");

function swallowError(error) {
  console.log(error.toString());
  this.emit("end");
}

const sassOptions = {
  errLogToConsole: true,
  style: "compressed",
};

//SASS
gulp.task("sass", async function () {
  const { default: autoprefixer } = await import("gulp-autoprefixer");
  const stream = gulp
    .src([
      "assets/scss/bootstrap/bootstrap.scss",
      "assets/scss/global.scss",
      "assets/scss/home.scss",
      "assets/scss/list.scss",
      "assets/scss/contact.scss",
      "assets/scss/read.scss",
    ])
    .pipe(sass(sassOptions).on("error", sass.logError))
    .pipe(
      autoprefixer({
        overrideBrowserslist: ["last 4 versions"],
        cascade: false,
      })
    )
    .pipe(rename({ suffix: ".min" }))
    .pipe(cleanCSS({ compatibility: "ie8" }))
    .pipe(gulp.dest("assets/css/"));
  await new Promise((resolve, reject) => stream.on("finish", resolve).on("error", reject));
});

//Watch Task
gulp.task("watch", function () {
  gulp.watch([
    "assets/scss/bootstrap/bootstrap.scss",
    "assets/scss/global.scss",
    "assets/scss/home.scss",
    "assets/scss/list.scss",
    "assets/scss/contact.scss",
    "assets/scss/read.scss",
  ], gulp.series("sass"));
});

//Default task
gulp.task("default", gulp.series("sass", "watch"));
