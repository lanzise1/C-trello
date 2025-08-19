import { Route, Router } from "@solidjs/router";
import type { Component } from 'solid-js';
import { lazy } from "solid-js";
const AppIndex = lazy(() => import('./page/app'));
const HomeIndex = lazy(() => import('./page/home'));
const LoginIndex = lazy(() => import('./page/login/Login'));
const RegisterIndex = lazy(() => import('./page/login/Register'));
const RestPasswordIndex = lazy(() => import('./page/login/ResetPassword'));
const LoginLayout = lazy(() => import('./page/login'));

const App: Component = () => {
    return (
        <Router >
            <Route path="/" component={AppIndex} />
            <Route path="/home" component={HomeIndex} />
            <Route component={LoginLayout}>
                <Route path="/login" component={LoginIndex} />
                <Route path="/register" component={RegisterIndex} />
                <Route path="/resetpassword" component={RestPasswordIndex} />
            </Route>
        </Router>
    );
};

export default App;
