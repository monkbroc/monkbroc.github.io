This is the personal website of Julien Vanier.
----------------------------------------------

[See it live at julienvanier.com](http://www.julienvanier.com)

The static pages are in the master branch and the Middleman template is
in the source branch.

### To install

1. Clone repository
2. Install ruby and bundler for your system
3. `bundle install`
4. `npx bower install`

### To run in development

`middleman`

### To deploy

`rake deploy`


### Recovery page

`/recovery` is encrypted with [StatiCrypt](https://github.com/robinmoisson/staticrypt).
Put the plaintext in `recovery/content.html` (gitignored), then run
`rake recovery` and enter the password when prompted. This writes the
encrypted page to `source/recovery/index.html`; commit that and deploy.
