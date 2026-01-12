import './SecondNav.css'
import sakamoto from'./saka.jpg'
import manga from'./manga.PNG'
export default function SecondNav({ activeNav }) {
  const nav0 = () => {
    return (
      <div className='secondnav_container'>
        <div>A homepage is the main webpage of a website that serves as an entry point for visitors. It typically includes a navigation menu, links to important pages, and a brief overview of what the website offers.</div>
        <div>A homepage is the first page that you see when you visit a website. It often contains the website's logo, a search bar, and links to different sections of the site. The purpose of a homepage is to provide users with an overview of the site's content and make it easy to navigate to different pages.</div>
      </div>
    );
  };

  const nav1 = () => {
    return (
      <div className='secondnav_container'>
        <img src={manga} alt='manga' />
        <div>Manga are comics or graphic novels originating from Japan. Most manga conform to a style developed in Japan in the late 19th century, and the form has a long history in earlier Japanese art. The term manga is used in Japan to refer to both comics and cartooning</div>
      </div>
    );
  };

  const nav2 = () => {
    return (
      <div className='secondnav_container'>
       <img src={sakamoto} alt='sakamoto' />
        <div>Taro Sakamoto was the ultimate assassin, feared by villains and admired by hitmen. But one day...he fell in love! Retirement, marriage, fatherhood and then... Sakamoto gained weight!The chubby guy who runs the neighborhood store is actually a former legendary hitman! Can he protect his family from danger? Get ready to experience a new kind of action comedy series!</div>
      </div>
    );
  };

  const nav3 = () => {
    return (
      <div className='secondnav_container'>
        <div>Nav Item Description 1</div>
        <div>Nav Item Description 2</div>
      </div>
    );
  };

  const navState = (navIndex) => {
    switch(navIndex) {
      case 0:
        return nav0();
      case 1:
        return nav1();
      case 2:
        return nav2();
      case 3:
        return nav3();
      default:
        return nav0();
    }
  };

  return (
    <div className='secondnav'>
      {navState(activeNav)}
    </div>
  );
};