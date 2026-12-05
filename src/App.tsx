import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Articles } from './pages/Articles';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { RootLayout } from './pages/RootLayout';
import { Works } from './pages/Works';
import { TheDeceivingLayout } from './pages/articles/TheDeceptiveLayout';
import { HowToFindTheLongestStreak } from './pages/articles/how-to-find-the-longest-streak/HowToFindTheLongestStreak';

export const App = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<RootLayout />}>
					<Route path='/' element={<Home />} />
					<Route path='/contact-me' element={<Contact />} />
					<Route path='/articles' element={<Articles />} />
					<Route path='/works' element={<Works />} />
					{/* Articles */}
					<Route
						path='/articles/how-to-find-the-longest-streak'
						element={<HowToFindTheLongestStreak />}
					/>
					<Route
						path='/articles/the-deceptive-layout'
						element={<TheDeceivingLayout />}
					/>

					<Route path='*' element={<NotFound />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
};
