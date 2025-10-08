@negative-feature
Feature: Negative Case

        @login-username-empty
        Scenario Outline: Login username is empty
            Given I now on the "catalog" page
              And I click button native "home_menu"
              And I click button native "btn_login"
             When  I now on the "login" page
              And I set value "<password>" in field "input_password"
              And I click button native "btn_login"
             Then I check text in page "<message>" this exist
        Examples:
                  | password | message              |
                  | 10203040 | Username is required |

        @login-password-empty
        Scenario Outline: Login password is empty
            Given I now on the "catalog" page
              And I click button native "home_menu"
              And I click button native "btn_login"
             When  I now on the "login" page
              And I set value "<username>" in field "input_username"
              And I click button native "btn_login"
             Then I check text in page "<message>" this exist
        Examples:
                  | username        | message        |
                  | bod@example.com | Enter Password |

        @login-invalid-account
        Scenario Outline: Login invalid account
            Given I now on the "catalog" page
              And I click button native "home_menu"
              And I click button native "btn_login"
             When  I now on the "login" page
              And I set value "<username>" in field "input_username"
              And I set value "<password>" in field "input_username"
              And I click button native "btn_login"
             Then I check text in page "<message>" this exist
                  | username                       | password | message                              |
                  | alice@example.com (locked out) | 10203040 | Sorry this user has been locked out. |

        @field-checkout-is-empty
        Scenario Outline: Field checkout is empty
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
              And I click button native "btn_payment"
             Then I check text row value is exist
                  | Please provide your full name. |
                  | Please provide your address.   |
                  | Please provide your city.      |
                  | Please provide your zip        |
        Examples:
                  | username        | password |
                  | bod@example.com | 10203040 |

        @payment-field-is-empty
        Scenario Outline: Payment field is empty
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
              And I click button native "btn_pay_order"
             Then I check text in page "Value looks invalid." this exist
        Examples:
                  | username        | password | fullname  | address_1   | address_2 | city              | state     | zip   | country   |
                  | bod@example.com | 10203040 | SDET Krom | Alam Sutera | BSD City  | Tangerang Selatan | Indonesia | 12345 | Indonesia |

