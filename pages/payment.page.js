class PaymentPage {
  constructor(page) {
    this.page = page;

    this.title = ".ticket__check-title";
    this.movie = ".ticket__title";
    this.chairs = ".ticket__chairs";
    this.cost = ".ticket__cost";
  }

  async getTitle() {
    return this.page.$eval(this.title, (el) => el.textContent.trim());
  }

  async getMovie() {
    return this.page.$eval(this.movie, (el) => el.textContent.trim());
  }

  async getChairs() {
    return this.page.$eval(this.chairs, (el) => el.textContent.trim());
  }

  async getCost() {
    return this.page.$eval(this.cost, (el) => el.textContent.trim());
  }

  async getDate() {
    return this.page.$$eval(".ticket__info", (elements) => {
      const date = elements.find((el) => el.textContent.includes("Дата:"));

      return date.querySelector(".ticket__details").textContent.trim();
    });
  }
}

module.exports = PaymentPage;
