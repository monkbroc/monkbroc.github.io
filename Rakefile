require 'bundler/setup'
require 'middleman-gh-pages'
require 'tmpdir'

# Task alias
task :deploy => :publish

desc "Encrypt recovery/content.html into source/recovery/index.html with StatiCrypt"
task :recovery do
  template = File.read("recovery/template.html")
  content_path = "recovery/content.html"
  abort "Missing #{content_path} (gitignored, create it locally)" unless File.exist?(content_path)

  page = template.sub("<!-- CONTENT -->") { File.read(content_path) }

  # Keep the plaintext page outside the repo so it can't be committed or published
  Dir.mktmpdir do |dir|
    File.write(File.join(dir, "index.html"), page)
    sh "npx", "--yes", "staticrypt@3.5.4", File.join(dir, "index.html"),
      "--directory", "source/recovery",
      "--config", "false",
      "--remember", "false",
      "--template-title", "Recovery"
  end
end
