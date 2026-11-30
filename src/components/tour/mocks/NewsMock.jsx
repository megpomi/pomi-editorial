import React from "react";

// The real In the News screen, shown as it appears in the app: the top of the
// digest, then a further story below it, read as one continuous page.
const newsTop =
  "https://base44.app/api/apps/6afc241cb31d2d0419b1358b/files/mp/public/6afc241cb31d2d0419b1358b/a2286e309590e65d86ca7236bf831d2f_pomi-news-top.png";
const newsStory =
  "https://base44.app/api/apps/6afc241cb31d2d0419b1358b/files/mp/public/6afc241cb31d2d0419b1358b/2c9e700d1a26ddddf380d500ca518cc3_pomi-news-story.png";

export default function NewsMock() {
  return (
    <div className="overflow-hidden rounded-[2px] border border-border">
      <img
        src={newsTop}
        alt="The Pomi In the News screen: the digest's introduction, then stories from ovarian and cervical cancer research, each labelled with its cause and linking out to its source."
        className="block w-full"
        loading="lazy"
      />
      <img
        src={newsStory}
        alt="A further story in the Pomi digest, on endometriosis research, linking out to its source."
        className="block w-full"
        loading="lazy"
      />
    </div>
  );
}