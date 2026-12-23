import ActivitySearch from "../components/activity_search";
import BlogPosts from "../components/blogposts";
import Card from "../components/card";
import Feature from "../components/feature";
import MainSlider from "../components/main_slider";
import NextDestination from "../components/nextDestination";
import TravelStories from "../components/travelStories";

const Root = () => {
  return (
    <div className="pb-14">
      <MainSlider />
      <ActivitySearch />
      <Card />
      <NextDestination />
      <Feature />
      <TravelStories />
      <BlogPosts />
    </div>
  );
};

export default Root;
