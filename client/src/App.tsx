import { Route, Router } from "@solidjs/router";
import type { Component } from 'solid-js';
import { lazy } from "solid-js";
const AppIndex = lazy(() => import('./page/app'));
const LoginLayout = lazy(() => import('./page/login'));
const LoginIndex = lazy(() => import('./page/login/Login'));
const RegisterIndex = lazy(() => import('./page/login/Register'));
const ResetPasswordIndex = lazy(() => import('./page/login/ResetPassword'));
const Layout = lazy(() => import('./page/Layout'));
const HomeIndex = lazy(() => import('./page/home'));
const MineIndex = lazy(() => import('./page/mine'));

const App: Component = () => {
    return (
        <Router >
            <Route path="/" component={AppIndex} />
            <Route component={Layout} >
                <Route path="/home" component={HomeIndex} />
                <Route path="/about" component={MineIndex} />
            </Route>
            <Route component={LoginLayout}>
                <Route path="/login" component={LoginIndex} />
                <Route path="/register" component={RegisterIndex} />
                <Route path="/resetpassword" component={ResetPasswordIndex} />
            </Route>
        </Router>
    );
};

export default App;
