import { catalogPage } from './catalog-page';
import { detailPage } from './detail-page';
import { loginPage } from './login-page';
import { checkoutPage } from './payment-page';


export const pages: { [key: string]: any } = {
	login: loginPage,
	catalog: catalogPage,
	checkout: checkoutPage,
	detail: detailPage
	
};
