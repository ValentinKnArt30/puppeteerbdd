const { Given, When, Then, Before, After } = require("@cucumber/cucumber");

const { expect } = require("chai");

const puppeteer = require("puppeteer");

const MainPage = require("../pages/main.page");
const HallPage = require("../pages/hall.page");
const PaymentPage = require("../pages/payment.page");

let browser;
let page;

let main;
let hall;
let payment;

Before(async function () {
  browser = await puppeteer.launch({
    headless: false,
  });

  page = await browser.newPage();

  main = new MainPage(page);
  hall = new HallPage(page);
  payment = new PaymentPage(page);
});

After(async function () {
  await browser.close();
});

Given("я открываю сайт кинотеатра", async function () {
  await main.open();
});

When("я выбираю следующий день", async function () {
  await main.chooseNextDay();
});

When("я выбираю фильм {string}", async function (movie) {
  this.movie = movie;
});

When("я выбираю сеанс {string}", async function (time) {
  await main.chooseSession(this.movie, time);
});

When("я выбираю одно место", async function () {
  await hall.selectSeat();
});

When("я выбираю два места", async function () {
  await hall.selectSeat();
  await hall.selectSeat();
});

When("я нажимаю кнопку покупки", async function () {
  await hall.buy();
});

Then("страница билета содержит фильм {string}", async function (movie) {
  await page.waitForSelector(".ticket__check-title");

  const title = await payment.getMovie();

  expect(title).to.include(movie);
});

Then("страница оплаты не открывается", async function () {
  expect(page.url()).not.to.include("payment.php");
});
