import React from 'react';
import ErrorPage from '../Components/ErrorPage';
import { useRouteError } from 'react-router';

const Error = () => {
    const error = useRouteError();
    console.log(error);
    return (
        <ErrorPage></ErrorPage>
    );
};

export default Error;