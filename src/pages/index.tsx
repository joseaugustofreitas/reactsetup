import React, { Component } from 'react';
import Head from 'next/head'
import { Container } from '../styles/pages/Home';

const Home: React.FC = () => {
    return (
        <Container>
            <Head>
                <title>Homepage</title>
            </Head>


            <h1> Bem vindo</h1>

            <p>Esta é minha aplicação dev</p>

        </Container>
    )
}

export default Home

