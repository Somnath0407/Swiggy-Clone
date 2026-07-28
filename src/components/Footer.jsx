export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-20 pt-14">
      <div className="w-[90%] mx-auto grid grid-cols-5 gap-10 text-gray-700">

        {/* LOGO */}
        <div>
          <img src="https://media-assets.swiggy.com/portal/testing/seo-home/Group.svg" />
          <p className="mt-3 text-sm">© 2025 Swiggy Limited</p>
        </div>

        {/* COMPANY */}
        <div>
          <h3 className="font-bold mb-3">Company</h3>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Swiggy Corporate</li>
            <li>Careers</li>
            <li>Team</li>
            <li>Swiggy One</li>
            <li>Swiggy Instamart</li>
            <li>Swiggy Dineout</li>
            <li>Minis</li>
            <li>Pyng</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-bold mb-3">Contact us</h3>
          <ul className="space-y-2 text-sm">
            <li>Help &amp; Support</li>
            <li>Partner With Us</li>
            <li>Ride With Us</li>
          </ul>

          <h3 className="font-bold mt-6 mb-3">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li>Terms &amp; Conditions</li>
            <li>Cookie Policy</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* AVAILABLE IN */}
        <div>
          <h3 className="font-bold mb-3">Available in:</h3>
          <ul className="space-y-2 text-sm">
            <li>Bangalore</li>
            <li>Gurgaon</li>
            <li>Hyderabad</li>
            <li>Delhi</li>
            <li>Mumbai</li>
            <li>Pune</li>
          </ul>
          <select className="mt-4 border rounded px-3 py-2 text-sm">
            <option>685 cities</option>
          </select>
        </div>

        {/* LIFE AT SWIGGY */}
        <div>
          <h3 className="font-bold mb-3">Life at Swiggy</h3>
          <ul className="space-y-2 text-sm">
            <li>Explore With Swiggy</li>
            <li>Swiggy News</li>
            <li>Snackables</li>
          </ul>

          <h3 className="font-semibold mt-6 mb-3">Social Links</h3>
          <div className="flex gap-4 text-xl">
            <a target="_blank" href="https://www.linkedin.com/company/swiggy-in/">
              <img src="https://media-assets.swiggy.com/portal/testing/seo-home/Linkedin.svg" />
            </a>
            <a target="_blank" href="https://www.instagram.com/swiggyindia/?hl=en">
              <img src="https://media-assets.swiggy.com/portal/testing/seo-home/icon-instagram.svg" />
            </a>
            <a target="_blank" href="https://www.facebook.com/swiggy.in/">
              <img src="https://media-assets.swiggy.com/portal/testing/seo-home/icon-facebook.svg" />
            </a>
            <a target="_blank" href="https://in.pinterest.com/swiggyindia/">
              <img src="https://media-assets.swiggy.com/portal/testing/seo-home/icon-pinterest.svg" />
            </a>
            <a target="_blank" href="https://x.com/Swiggy">
              <img src="https://media-assets.swiggy.com/portal/testing/seo-home/Twitter.svg" />
            </a>
          </div>
        </div>
      </div>

      {/* APP DOWNLOAD */}
      <div className="border-t mt-10 py-6 flex justify-center items-center gap-6">
        <p className="font-bold text-2xl">
          For better experience, download the Swiggy app now
        </p>
        <a target="_blank" href="https://apps.apple.com/in/app/swiggy-food-instamart-dineout/id989540920">
          <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-AppStore_lg30tv" />
        </a>
        <a target="_blank" href="https://play.google.com/store/apps/details?id=in.swiggy.android">
          <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-GooglePlay_1_zixjxl" />
        </a>
      </div>
    </footer>
  );
}
