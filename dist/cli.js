#!/usr/bin/env node
const { Command } = require("commander");
const axios = require("axios");
const program = new Command();
program
    .command("greet <name>")
    .action((name) => {
    console.log(`Hello, ${name}!`);
});
program
    .command("add <n> <m>")
    .action((n, m) => {
    console.log(Number(n) + Number(m));
});
program
    .command("sub <n> <m>")
    .action((n, m) => {
    console.log(Number(n) - Number(m));
});
program
    .command("mul <n> <m>")
    .action((n, m) => {
    console.log(Number(n) * Number(m));
});
program
    .command("div <n> <m>")
    .action((n, m) => {
    console.log(Number(n) / Number(m));
});
program
    .command("quote")
    .action(async () => {
    const response = await axios.get("https://zenquotes.io/api/random");
    const quote = response.data[0];
    console.log(`"${quote.q}" - ${quote.a}`);
});
program.parse(process.argv);
