# Chitter

## Description

A full-stack Twitter-style web application where users can post **cheets** (short messages up to 50 characters) to a public timeline, follow other users, reply to cheets and send private direct messages. Built with React, Express and MySQL.

## Features

- &#x1F510; **Authentication:** Sign up, log in and maintain secure sessions
- &#x1F465; **User interactions:** Search for other users and follow/unfollow them
- &#x1F4F0; **Timeline:** View a feed of relevant cheets
- &#x1F426; **Cheets:** Post new cheets and reply to others
- &#x1F4AC; **Messages:** Send and receive private messages, view conversations

## Requirements

- [Node.js](https://nodejs.org/en)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

## Setup

1. Clone this repo:

```sh
  git clone https://github.com/lewisbensted/chitter.git
  cd chitter
```

&#x1F4DD; Run all commands from the project [root directory](/).

2. Install dependencies:

```sh
  npm run setup
```

3. Copy `.env.example` to `.env.development` and set local MySQL passwords. Use URL-encoded characters in `DATABASE_URL` if the password contains reserved URL characters.

```sh
  copy .env.example .env.development
```

4. Start the development database and apply its migrations:

```sh
  npm run dev:db:start
  npm run dev:migrate
```

5. Start the app:

```sh
  npm run dev:start
```

&#9888;&#xFE0F; To destructively reset the database:

```sh
  npm run dev:reset
```

&#x1F4DD; New migration files are only generated in `development` or `test` environments. Only existing migration files can be deployed to `production`.

## Getting Started

To start the server and frontend in `development`, run:

```sh
npm run start:dev
```

To run the app in `production`, first compile the code so that the frontend static files can be served:

```sh
npm run build:prod
npm run start:prod
```

## Testing

Backend features are covered by unit and integration tests. Run them with:

```sh
npm run test:server
```

## To-do

&#x2B1C; Handle prisma client Error

&#x2B1C; Add API documentation

&#x2B1C; Add Frontend testing

&#x2B1C; Add E2E Testing

&#x2B1C; Tag users in cheets and receive an email when tagged

&#x2B1C; Add change password functionality

## Tech Stack

[![My Skills](https://skillicons.dev/icons?i=nodejs,ts,express,react,prisma,mysql,vitest,materialui,vscode,github)](https://skillicons.dev)
