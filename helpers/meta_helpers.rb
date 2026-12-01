def page_title
  [
    "Julien Vanier",
    current_page.data.title || "Personal Website"
  ].join(" - ")
end

def page_description
  if current_page.data.description
    current_page.data.description
  else
    "This is the personal website of Julien Vanier - Entrepreneur and Developer"
  end
end

def page_keywords
  keywords = %w(julien vanier munirent personal profile projects ideas resume)

  if current_page.data.keywords
    keywords.concat(current_page.data.keywords)
  end

  keywords.uniq.join(", ")
end

