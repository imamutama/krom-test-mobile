@positive-feature
Feature: Positive Case

        @login-success
        Scenario Outline: Login with valid credentials
            Given I now on the "catalog" page
              And I click button native "home_menu"
              And I click button native "btn_login"
             When  I now on the "login" page
              And I set value "<username>" in field "input_username"
              And I set value "<password>" in field "input_password"
              And I click button native "btn_login"
             When I now on the "catalog" page
              And I click button native "home_menu"
             Then I check native "btn_logout" this exist
        Examples:
                  | username        | password |
                  | bod@example.com | 10203040 |

        @add-to-cart-without-login
        Scenario Outline: Add to cart without login
            Given I now on the "catalog" page
              And I click button native "product_catalog"
              And I click button native "add_cart"
             Then I check in field "cart_menu" value equals "1"

        @add-to-cart-with-login
        Scenario Outline: Add to cart with login
            Given I now on the "catalog" page
              And I click button native "btn_login"
             When  I now on the "login" page
              And I set value "<username>" in field "input_username"
              And I set value "<password>" in field "input_password"
              And I click button native "btn_login"
             When I now on the "catalog" page
              And I click button native "product_catalog"
              And I click button native "add_cart"
             Then I check in field "cart_menu" value equals "1"
        Examples:
                  | username        | password |
                  | bod@example.com | 10203040 |

        @payment-checkout-with-login
        Scenario Outline: Payment checkout with login
            Given I now on the "catalog" page
              And I click button native "home_menu"
              And I click button native "btn_login"
             When  I now on the "login" page
              And I set value "<username>" in field "input_username"
              And I set value "<password>" in field "input_password"
              And I click button native "btn_login"
             When I now on the "catalog" page
              And I click button native "product_catalog"
              And I click button native "add_cart"
             Then I check in field "cart_menu" value equals "1"
              And I click button native "cart_menu"
              And I click button native "process_checkout"
             When I now on the "checkout" page
              And I set value "<fullname>" in field "input_fullname"
              And I set value "<address_1>" in field "input_address_1"
              And I set value "<address_2>" in field "input_address_2"
              And I set value "<city>" in field "input_city"
              And I set value "<state>" in field "input_state"
              And I set value "<zip>" in field "input_zip"
              And I set value "<country>" in field "input_country"
              And I click button native "btn_payment"
             When I now on the "checkout" page
              And I set value "<card_name>" in field "card_name"
              And I set value "<card_number>" in field "card_number"
              And I set value "<card_date>" in field "card_date"
              And I set value "<card_security>" in field "card_security"
              And I click button native "btn_pay_order"
             When I now on the "detail" page
              And I swipe up on page
             Then I check in field "detail_fullname" value equals "<fullname>"
              And I check in field "detail_address" value equals "<address_1>"
              And I check in field "detail_card_holder" value equals "<card_name>"
              And I check in field "detail_card_number" value equals "<card_number>"
              And I click button native "payment_btn"
             Then I check text in page "Checkout Complete" this exist
              And I check native "continue_shopping" this exist
        Examples:
                  | username        | password | fullname  | address_1   | address_2 | city              | state     | zip   | country   | card_name | card_number   | card_date | card_security |
                  | bod@example.com | 10203040 | SDET Krom | Alam Sutera | BSD City  | Tangerang Selatan | Indonesia | 12345 | Indonesia | SDET Krom | 1235151313112 | 12/2023   | 123           |

        @payment-checkout-without-login
        Scenario Outline: Add to cart without login
            Given I now on the "catalog" page
              And I click button native "product_catalog"
              And I click button native "add_cart"
             Then I check in field "cart_menu" value equals "1"
              And I click button native "cart_menu"
              And I click button native "process_checkout"
             When I now on the "login" page
             Then I check native "input_username" this exist
              And I check native "input_password" this exist






