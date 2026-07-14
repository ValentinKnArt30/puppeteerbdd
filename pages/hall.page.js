class HallPage {
  constructor(page) {
    this.page = page;

    this.freeSeat =
      ".buying-scheme__chair_standart:not(.buying-scheme__chair_disabled):not(.buying-scheme__chair_selected)";

    this.selectedSeat = ".buying-scheme__chair_selected";

    this.buyButton = ".acceptin-button";
  }

  async selectSeat() {
    await this.page.waitForSelector(this.freeSeat);

    const seat = await this.page.$(this.freeSeat);

    if (!seat) {
      throw new Error("No free seats");
    }

    await seat.click();

    await this.page.waitForSelector(this.selectedSeat);
  }

  async buy() {
    await this.page.waitForSelector(this.buyButton);
    await this.page.click(this.buyButton);
  }

  async getSelectedSeatsCount() {
    const seats = await this.page.$$(this.selectedSeat);
    return seats.length;
  }
}

module.exports = HallPage;
