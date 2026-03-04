#!/usr/bin/env node
import { Command } from 'commander'
import axios from 'axios'

const program = new Command()

// --- Basic Commands ---

program
    .command('greet <name>')
    .description('Greet someone by name')
    .action((name) => {
        console.log(`Hello ${name}`)
    })

program
    .command('add <a> <b>')
    .description('Add two numbers')
    .action((a, b) => {
        console.log(Number(a) + Number(b))
    })

program
    .command('sub <a> <b>')
    .description('Subtract two numbers')
    .action((a, b) => {
        console.log(Number(a) - Number(b))
    })

program
    .command('mul <a> <b>')
    .description('Multiply two numbers')
    .action((a, b) => {
        console.log(Number(a) * Number(b))
    })

program
    .command('div <a> <b>')
    .description('Divide two numbers')
    .action((a, b) => {
        const divisor = Number(b)
        if (divisor === 0) {
            console.error('Error: Cannot divide by zero')
        } else {
            console.log(Number(a) / divisor)
        }
    })

// --- API Commands ---

program
    .command('joke')
    .description('Fetch a random joke')
    .action(async () => {
        try {
            const res = await axios.get("https://official-joke-api.appspot.com/random_joke")
            const { setup, punchline } = res.data
            console.log(`\n${setup}`)
            await new Promise(resolve => {
                setTimeout(resolve, 2000)
            })
            console.log(`${punchline}\n`)
        } catch (err) {
            console.error('Error fetching joke:', err.message)
        }
    })

program
    .command('quote')
    .description('Fetch a random inspirational quote')
    .action(async () => {
        try {
            const response = await axios.get("https://zenquotes.io/api/random")
            const data = response.data[0]
            console.log(`\n"${data.q}"\n  — ${data.a}\n`)
        } catch (error) {
            console.error('Error fetching quote:', error.message)
        }
    })

program
    .command('pokemon <name>')
    .description('Fetch information about a Pokémon')
    .action(async (name) => {
        try {
            const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`)
            const data = response.data
            console.log(`\nName:            ${data.name.toUpperCase()}`)
            console.log(`Height:          ${data.height}`)
            console.log(`Weight:          ${data.weight}`)
            console.log(`Base Experience: ${data.base_experience}`)
            const types = data.types.map((t: any) => t.type.name).join(', ')
            console.log(`Types:           ${types}\n`)
        } catch (error) {
            console.error(
                `Error fetching Pokémon "${name}":`,
                error.response?.status === 404 ? 'Not found' : error.message
            )
        }
    })

program
    .command('country <name>')
    .description('Fetch information about a country')
    .action(async (name) => {
        try {
            const response = await axios.get(`https://restcountries.com/v3.1/name/${encodeURIComponent(name)}`)
            const c = response.data[0]

            const capital = c.capital?.[0] ?? 'N/A'
            const region = c.region ?? 'N/A'
            const subregion = c.subregion ?? 'N/A'
            const population = c.population?.toLocaleString() ?? 'N/A'
            const area = c.area?.toLocaleString() ?? 'N/A'
            const currencies = c.currencies
                ? Object.values(c.currencies).map((cur: any) => `${cur.name} (${cur.symbol})`).join(', ')
                : 'N/A'
            const languages = c.languages
                ? Object.values(c.languages).join(', ')
                : 'N/A'
            const flag = c.flag ?? ''

            console.log(`\n${flag}  ${c.name.common} (${c.name.official})`)
            console.log(`Capital:     ${capital}`)
            console.log(`Region:      ${region} → ${subregion}`)
            console.log(`Population:  ${population}`)
            console.log(`Area:        ${area} km²`)
            console.log(`Currency:    ${currencies}`)
            console.log(`Languages:   ${languages}\n`)
        } catch (error) {
            console.error(
                `Error fetching country "${name}":`,
                error.response?.status === 404 ? 'Not found' : error.message
            )
        }
    })

// --- Personal Commands ---

program
    .command('bruh')
    .description('bruh')
    .action(() => {
        console.log('kuchv')
    })

program
    .command('ss')
    .description('ss')
    .action(() => {
        console.log('shutup')
    })

program.parse()