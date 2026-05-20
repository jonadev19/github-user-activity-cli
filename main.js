#!/usr/bin/env node
const githubUrlBase= 'https://api.github.com/users';
const githubUser = process.argv[2];

const getGithubUserActivity = async (username) => {
  if (!githubUser) {
    console.log('Por favor, proporciona una nombre de usuario')
    process.exit(1);
  }

  try {
    const response = await fetch(`${githubUrlBase}/${username}/events`)
    const data = await response.json();

    console.log(data)
  } catch (e) {
    console.log(e)
  }
}

getGithubUserActivity(githubUser);