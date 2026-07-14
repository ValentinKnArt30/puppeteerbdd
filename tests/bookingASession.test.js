const MainPage = require("../pages/main.page");
const HallPage = require("../pages/hall.page");
const PaymentPage = require("../pages/payment.page");

describe("Booking tickets", () => {
  let main;
  let hall;
  let payment;

  beforeEach(async () => {
    main = new MainPage(page);
    hall = new HallPage(page);
    payment = new PaymentPage(page);

    await main.open();
  });

  async function prepareBooking() {
    await main.chooseNextDay();
    await main.chooseSession("Сталкер", "13:00");
  }

  async function checkTicket(movie) {
    expect(await payment.getTitle()).toContain("Вы выбрали билеты:");

    expect(await payment.getMovie()).toContain(movie);

    expect(await payment.getDate()).toMatch(/\d{2}-\d{2}-\d{4}/);

    expect(await payment.getChairs()).toMatch(/\d+/);

    expect(await payment.getCost()).toMatch(/\d+/);
  }

  test("Happy path 1: booking one ticket", async () => {
    await prepareBooking();

    await hall.selectSeat();
    await hall.buy();

    await page.waitForSelector(".ticket__check-title");

    await checkTicket("Сталкер");
  });

  test("Happy path 2: booking two tickets", async () => {
    await prepareBooking();

    const before = await hall.getSelectedSeatsCount();

    await hall.selectSeat();
    await hall.selectSeat();

    const after = await hall.getSelectedSeatsCount();

    expect(after - before).toBe(2);

    await hall.buy();

    await page.waitForSelector(".ticket__check-title");

    await checkTicket("Сталкер");
  });

  test("Sad path: booking without seat selection", async () => {
    await prepareBooking();

    await hall.buy();

    expect(page.url()).toContain("hall.php");
  });
});
