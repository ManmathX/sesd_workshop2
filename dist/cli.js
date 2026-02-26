#!/usr/bin/env node
const { Command } = require("commander");
const axios = require("axios");
const chalk = require("chalk");
const program = new Command();
program
    .name("mycli")
    .description("A simple CLI tool with greet and quote commands")
    .version("1.0.0");
program
    .command("greet <name>")
    .description("Greet a person by name")
    .option("-u, --uppercase", "Display greeting in uppercase")
    .action((name, options) => {
    if (!name || name.trim() === "") {
        console.log(chalk.red("Error: Name cannot be empty"));
        return;
    }
    const greeting = `Hello, ${name}!`;
    console.log(chalk.green(options.uppercase ? greeting.toUpperCase() : greeting));
});
program
    .command("quote")
    .description("Fetch a random inspirational quote")
    .option("-a, --author <name>", "Filter by author name")
    .action(async (options) => {
    try {
        const response = await axios.get("https://zenquotes.io/api/random");
        const quote = response.data[0];
        if (options.author && !quote.a.toLowerCase().includes(options.author.toLowerCase())) {
            console.log(chalk.yellow(`No quote found for author: ${options.author}`));
            return;
        }
        console.log(chalk.cyan(`"${quote.q}"`));
        console.log(chalk.gray(`- ${quote.a}`));
    }
    catch (error) {
        console.log(chalk.red("Error fetching quote. Please try again."));
    }
});
program.parse(process.argv);
