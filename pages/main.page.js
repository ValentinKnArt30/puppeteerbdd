class MainPage {
  constructor(page) {
    this.page = page;

    this.url = "https://qamid.tmweb.ru/client/index.php";

    this.nextDay = ".page-nav__day:nth-child(2)";
    this.movie = ".movie";
  }

  async open() {
    await this.page.goto(this.url, {
      waitUntil: "networkidle2",
    });
  }

  async chooseNextDay() {
    await this.page.waitForSelector(this.nextDay);
    await this.page.click(this.nextDay);
  }

  async findMovie(movieName) {
    await this.page.waitForSelector(this.movie);

    const movies = await this.page.$$(this.movie);

    for (const movie of movies) {
      const title = await movie.$eval(".movie__title", (el) => el.textContent);

      if (title.includes(movieName)) {
        return movie;
      }
    }

    throw new Error(`Movie "${movieName}" not found`);
  }

  async chooseSession(movieName, time) {
    const movie = await this.findMovie(movieName);

    const sessions = await movie.$$(".movie-seances__time");

    for (const session of sessions) {
      const sessionTime = await session.evaluate((el) => el.textContent.trim());

      const disabled = await session.evaluate((el) =>
        el.classList.contains("acceptin-button-disabled"),
      );

      if (sessionTime === time && !disabled) {
        await session.click();

        await this.page.waitForNavigation({
          waitUntil: "networkidle2",
        });

        return;
      }
    }

    throw new Error(`Session ${time} not found`);
  }
}

module.exports = MainPage;
