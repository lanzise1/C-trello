import { Route, Router } from "@solidjs/router";
import type { Component } from 'solid-js';
import { lazy } from "solid-js";
const AppIndex = lazy(() => import('./page/app'));
const HomeIndex = lazy(() => import('./page/home'));
const LoginIndex = lazy(() => import('./page/login'));
const RegisterIndex = lazy(() => import('./page/login/Register'));

const App: Component = () => {
    return (
        <Router >
            <Route path="/" component={AppIndex} />
            <Route path="/home" component={HomeIndex} />
            <Route path="/login" component={LoginIndex} />
            <Route path="/register" component={RegisterIndex} />
        </Router>
    );
};

export default App;
