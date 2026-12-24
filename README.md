# Payment Rail

[Open Payment Rail](https://coolcode.ca/paymentrail/)

<!-- coolcode:guide -->
Search for KOHO or institution number 706. Compare its settlement role with the dated product notice for sending and receiving. Use the edition selector to check when a name or role first appeared.
<!-- /coolcode:guide -->

## Data and interpretation

The [Payments Canada directory](https://www.payments.ca/payment-resources/directories?field_directory_type=215) describes participation in the Real-Time Rail system. A directory listing does not establish customer access. Dated notes are reviewed manually and name the product covered by each source.

Selections run locally. Public selection links include an edition digest in the fragment. No login or personal details are needed. CoolCode's standard site metrics remain enabled. Source links open the publisher's site.

## Expand or customize

Edit settings.json. For example, add another search alias under 706 or add a verified product note with id, date, scope, send, receive and the provider URL. Retain the three-digit institution number. Review product evidence when features change. Check pagination if the directory grows.

Install Python 3.12, curl and Node 24. From the repository root run the following commands. The offline build uses only the committed public data.

```sh
python3 -m pip install -r requirements.txt
python3 scripts/refresh.py
python3 -m unittest discover -s tests
node --test tests/*.test.mjs
python3 scripts/build.py
python3 -m pip install -r tests/browser-requirements.txt
python3 -m playwright install chromium
python3 tests/browser_smoke.py
python3 -m http.server 8000 --directory dist
```

Inspect the public data and screenshots. Commit configuration, code and web/data together to main. The Pages workflow tests and deploys dist. Exclude build products. The refresh workflow runs daily and also accepts manual dispatch. A change creates a normalized edition under web/data/archive. The index keeps the capture time and SHA-256 of each edition and a separate successful-check time. Unchanged checks leave earlier editions intact. Earlier observations in the first capture describe the history available from the publisher on that day.

For changes to scope, update tool.json, this guide and the [CoolCode registrations](https://github.com/jsdyer/jsdyer.github.io/blob/main/docs/tool-lifecycle.md).
