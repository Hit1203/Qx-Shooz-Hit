import React from "react";

function Footer() {
    return (
        // {/* <div> */}
        <footer className="bg-[#eaeae3]  px-10 py-8 mt-10">
            <div className="p-10 mx-auto flex flex-col min-[320px]:text-center lg:text-center md:grid md:grid-cols-3 md:text-center lg:grid-cols-5 mt-10 md:mt-40 gap-10 md:gap-5 lg:gap-5">
                {/* 01 */}
                <div className="justify-center items-center flex flex-col gap-7">
                    <h1 className="font-bold text-lg">INFORMATION</h1>
                    <ul className="justify-center flex flex-col items-center gap-3">
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">About Us</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Privacy Policy</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Returns Policy</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Shipping Policy</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Terms & Conditions</a>
                        </li>
                    </ul>
                </div>
                {/* 02 */}
                <div className="justify-center items-center flex flex-col gap-7">
                    <h1 className="font-bold text-lg">QUICK LINKS</h1>
                    <ul className="justify-center flex flex-col items-center gap-3">
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">My Account</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">My Cart</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Size Chart</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Wishlist</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Gift Card</a>
                        </li>
                    </ul>
                </div>
                {/* 03 */}
                <div className="justify-center items-center flex flex-col gap-7">
                    <a className="cursor-pointer " href="/">
                        <img
                            src="https://qx-shooz.myshopify.com/cdn/shop/files/logo.png?v=1731409697&width=250"
                            alt=""
                        />
                    </a>
                    <ul className="justify-center flex flex-col items-center gap-2 ">
                        <li className="text-lg">T: + (08) 9055 0269</li>
                        <li className="text-lg">E: example@example.com</li>
                        <li className="text-lg">50 Porana Place, West</li>
                        <li className="text-lg">Casuarinas,</li>
                        <li className="text-lg">Western Australia,</li>
                        <li className="text-lg">Australia.</li>
                    </ul>
                </div>
                {/* 04 */}
                <div className="justify-center items-center flex flex-col gap-7">
                    <h1 className="font-bold text-lg">CATEGORIES</h1>
                    <ul className="justify-center flex flex-col items-center gap-3">
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Athletic Footwear</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Boots for Every Occasion</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Luxury Leather Shoes</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Sandals & Slides</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Sneakerhead's Haven</a>
                        </li>
                    </ul>
                </div>
                {/* 05 */}
                <div className="justify-center items-center flex flex-col gap-7">
                    <h1 className="font-bold text-lg">SUPPORT</h1>
                    <ul className="justify-center flex flex-col items-center gap-3">
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Contact Us</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Newsletter</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Gift Cards</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">Sign In</a>
                        </li>
                        <li className="hover:text-[#e98030] hover:underline text-lg">
                            <a href="">My Account</a>
                        </li>
                    </ul>
                </div>
            </div>
            <hr className="text-zinc-300  mt-10" />
            <div className=" max-w-6xl mx-auto mt-5 flex flex-col md:flex-row md:justify-between items-center text-center gap-4 px-2">
                <p className="text-md md:text-md text-zinc-700">
                    Copyright © 2024 Shooz. All rights reserved
                </p>
                <div className="flex gap-2 min-[320px]:justify-center ">
                    <img
                        src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0icGF5bWVudC1pY29uIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHJvbGU9ImltZyIgYXJpYS1sYWJlbGxlZGJ5PSJwaS1hbWVyaWNhbl9leHByZXNzIiB2aWV3Qm94PSIwIDAgMzggMjQiIHdpZHRoPSIzOCIgaGVpZ2h0PSIyNCI+PHRpdGxlIGlkPSJwaS1hbWVyaWNhbl9leHByZXNzIj5BbWVyaWNhbiBFeHByZXNzPC90aXRsZT48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMzUgMEgzQzEuMyAwIDAgMS4zIDAgM3YxOGMwIDEuNyAxLjQgMyAzIDNoMzJjMS43IDAgMy0xLjMgMy0zVjNjMC0xLjctMS40LTMtMy0zWiIgb3BhY2l0eT0iLjA3Ij48L3BhdGg+PHBhdGggZmlsbD0iIzAwNkZDRiIgZD0iTTM1IDFjMS4xIDAgMiAuOSAyIDJ2MThjMCAxLjEtLjkgMi0yIDJIM2MtMS4xIDAtMi0uOS0yLTJWM2MwLTEuMS45LTIgMi0yaDMyWiI+PC9wYXRoPjxwYXRoIGZpbGw9IiNGRkYiIGQ9Ik0yMi4wMTIgMTkuOTM2di04LjQyMUwzNyAxMS41Mjh2Mi4zMjZsLTEuNzMyIDEuODUyTDM3IDE3LjU3M3YyLjM3NWgtMi43NjZsLTEuNDctMS42MjItMS40NiAxLjYyOC05LjI5Mi0uMDJaIj48L3BhdGg+PHBhdGggZmlsbD0iIzAwNkZDRiIgZD0iTTIzLjAxMyAxOS4wMTJ2LTYuNTdoNS41NzJ2MS41MTNoLTMuNzY4djEuMDI4aDMuNjc4djEuNDg4aC0zLjY3OHYxLjAxaDMuNzY4djEuNTMxaC01LjU3MloiPjwvcGF0aD48cGF0aCBmaWxsPSIjMDA2RkNGIiBkPSJtMjguNTU3IDE5LjAxMiAzLjA4My0zLjI4OS0zLjA4My0zLjI4MmgyLjM4NmwxLjg4NCAyLjA4MyAxLjg5LTIuMDgySDM3di4wNTFsLTMuMDE3IDMuMjNMMzcgMTguOTJ2LjA5M2gtMi4zMDdsLTEuOTE3LTIuMTAzLTEuODk4IDIuMTA0aC0yLjMyMVoiPjwvcGF0aD48cGF0aCBmaWxsPSIjRkZGIiBkPSJNMjIuNzEgNC4wNGgzLjYxNGwxLjI2OSAyLjg4MVY0LjA0aDQuNDZsLjc3IDIuMTU5Ljc3MS0yLjE1OUgzN3Y4LjQyMUgxOWwzLjcxLTguNDIxWiI+PC9wYXRoPjxwYXRoIGZpbGw9IiMwMDZGQ0YiIGQ9Im0yMy4zOTUgNC45NTUtMi45MTYgNi41NjZoMmwuNTUtMS4zMTVoMi45OGwuNTUgMS4zMTVoMi4wNWwtMi45MDQtNi41NjZoLTIuMzFabS4yNSAzLjc3Ny44NzUtMi4wOS44NzMgMi4wOWgtMS43NDhaIj48L3BhdGg+PHBhdGggZmlsbD0iIzAwNkZDRiIgZD0iTTI4LjU4MSAxMS41MlY0Ljk1M2wyLjgxMS4wMUwzMi44NCA5bDEuNDU2LTQuMDQ2SDM3djYuNTY1bC0xLjc0LjAxNnYtNC41MWwtMS42NDQgNC40OTRoLTEuNTlMMzAuMzUgNy4wMXY0LjUxaC0xLjc2OFoiPjwvcGF0aD48L3N2Zz4="
                        alt=""
                    />
                    <img
                        src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0icGF5bWVudC1pY29uIiB2aWV3Qm94PSIwIDAgMzggMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiB3aWR0aD0iMzgiIGhlaWdodD0iMjQiIGFyaWEtbGFiZWxsZWRieT0icGktZGluZXJzX2NsdWIiPjx0aXRsZSBpZD0icGktZGluZXJzX2NsdWIiPkRpbmVycyBDbHViPC90aXRsZT48cGF0aCBvcGFjaXR5PSIuMDciIGQ9Ik0zNSAwSDNDMS4zIDAgMCAxLjMgMCAzdjE4YzAgMS43IDEuNCAzIDMgM2gzMmMxLjcgMCAzLTEuMyAzLTNWM2MwLTEuNy0xLjQtMy0zLTN6Ij48L3BhdGg+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTM1IDFjMS4xIDAgMiAuOSAyIDJ2MThjMCAxLjEtLjkgMi0yIDJIM2MtMS4xIDAtMi0uOS0yLTJWM2MwLTEuMS45LTIgMi0yaDMyIj48L3BhdGg+PHBhdGggZD0iTTEyIDEydjMuN2MwIC4zLS4yLjMtLjUuMi0xLjktLjgtMy0zLjMtMi4zLTUuNC40LTEuMSAxLjItMiAyLjMtMi40LjQtLjIuNS0uMS41LjJWMTJ6bTIgMFY4LjNjMC0uMyAwLS4zLjMtLjIgMi4xLjggMy4yIDMuMyAyLjQgNS40LS40IDEuMS0xLjIgMi0yLjMgMi40LS40LjItLjQuMS0uNC0uMlYxMnptNy4yLTdIMTNjMy44IDAgNi44IDMuMSA2LjggN3MtMyA3LTYuOCA3aDguMmMzLjggMCA2LjgtMy4xIDYuOC03cy0zLTctNi44LTd6IiBmaWxsPSIjMzA4NkM4Ij48L3BhdGg+PC9zdmc+"
                        alt=""
                    />
                    <img
                        src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0icGF5bWVudC1pY29uIiB2aWV3Qm94PSIwIDAgMzggMjQiIHdpZHRoPSIzOCIgaGVpZ2h0PSIyNCIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9InBpLWRpc2NvdmVyIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjx0aXRsZSBpZD0icGktZGlzY292ZXIiPkRpc2NvdmVyPC90aXRsZT48cGF0aCBmaWxsPSIjMDAwIiBvcGFjaXR5PSIuMDciIGQ9Ik0zNSAwSDNDMS4zIDAgMCAxLjMgMCAzdjE4YzAgMS43IDEuNCAzIDMgM2gzMmMxLjcgMCAzLTEuMyAzLTNWM2MwLTEuNy0xLjQtMy0zLTN6Ij48L3BhdGg+PHBhdGggZD0iTTM1IDFjMS4xIDAgMiAuOSAyIDJ2MThjMCAxLjEtLjkgMi0yIDJIM2MtMS4xIDAtMi0uOS0yLTJWM2MwLTEuMS45LTIgMi0yaDMyeiIgZmlsbD0iI2ZmZiI+PC9wYXRoPjxwYXRoIGQ9Ik0zLjU3IDcuMTZIMnY1LjVoMS41N2MuODMgMCAxLjQzLS4yIDEuOTYtLjYzLjYzLS41MiAxLTEuMyAxLTIuMTEtLjAxLTEuNjMtMS4yMi0yLjc2LTIuOTYtMi43NnptMS4yNiA0LjE0Yy0uMzQuMy0uNzcuNDQtMS40Ny40NGgtLjI5VjguMWguMjljLjY5IDAgMS4xMS4xMiAxLjQ3LjQ0LjM3LjMzLjU5Ljg0LjU5IDEuMzcgMCAuNTMtLjIyIDEuMDYtLjU5IDEuMzl6bTIuMTktNC4xNGgxLjA3djUuNUg3LjAydi01LjV6bTMuNjkgMi4xMWMtLjY0LS4yNC0uODMtLjQtLjgzLS42OSAwLS4zNS4zNC0uNjEuOC0uNjEuMzIgMCAuNTkuMTMuODYuNDVsLjU2LS43M2MtLjQ2LS40LTEuMDEtLjYxLTEuNjItLjYxLS45NyAwLTEuNzIuNjgtMS43MiAxLjU4IDAgLjc2LjM1IDEuMTUgMS4zNSAxLjUxLjQyLjE1LjYzLjI1Ljc0LjMxLjIxLjE0LjMyLjM0LjMyLjU3IDAgLjQ1LS4zNS43OC0uODMuNzgtLjUxIDAtLjkyLS4yNi0xLjE3LS43M2wtLjY5LjY3Yy40OS43MyAxLjA5IDEuMDUgMS45IDEuMDUgMS4xMSAwIDEuOS0uNzQgMS45LTEuODEuMDItLjg5LS4zNS0xLjI5LTEuNTctMS43NHptMS45Mi42NWMwIDEuNjIgMS4yNyAyLjg3IDIuOSAyLjg3LjQ2IDAgLjg2LS4wOSAxLjM0LS4zMnYtMS4yNmMtLjQzLjQzLS44MS42LTEuMjkuNi0xLjA4IDAtMS44NS0uNzgtMS44NS0xLjkgMC0xLjA2Ljc5LTEuODkgMS44LTEuODkuNTEgMCAuOS4xOCAxLjM0LjYyVjcuMzhjLS40Ny0uMjQtLjg2LS4zNC0xLjMyLS4zNC0xLjYxIDAtMi45MiAxLjI4LTIuOTIgMi44OHptMTIuNzYuOTRsLTEuNDctMy43aC0xLjE3bDIuMzMgNS42NGguNThsMi4zNy01LjY0aC0xLjE2bC0xLjQ4IDMuN3ptMy4xMyAxLjhoMy4wNHYtLjkzaC0xLjk3di0xLjQ4aDEuOXYtLjkzaC0xLjlWOC4xaDEuOTd2LS45NGgtMy4wNHY1LjV6bTcuMjktMy44N2MwLTEuMDMtLjcxLTEuNjItMS45NS0xLjYyaC0xLjU5djUuNWgxLjA3di0yLjIxaC4xNGwxLjQ4IDIuMjFoMS4zMmwtMS43My0yLjMyYy44MS0uMTcgMS4yNi0uNzIgMS4yNi0xLjU2em0tMi4xNi45MWgtLjMxVjguMDNoLjMzYy42NyAwIDEuMDMuMjggMS4wMy44MiAwIC41NS0uMzYuODUtMS4wNS44NXoiIGZpbGw9IiMyMzFGMjAiPjwvcGF0aD48cGF0aCBkPSJNMjAuMTYgMTIuODZhMi45MzEgMi45MzEgMCAxMDAtNS44NjIgMi45MzEgMi45MzEgMCAwMDAgNS44NjJ6IiBmaWxsPSJ1cmwoI3BpLXBhaW50MF9saW5lYXIpIj48L3BhdGg+PHBhdGggb3BhY2l0eT0iLjY1IiBkPSJNMjAuMTYgMTIuODZhMi45MzEgMi45MzEgMCAxMDAtNS44NjIgMi45MzEgMi45MzEgMCAwMDAgNS44NjJ6IiBmaWxsPSJ1cmwoI3BpLXBhaW50MV9saW5lYXIpIj48L3BhdGg+PHBhdGggZD0iTTM2LjU3IDcuNTA2YzAtLjEtLjA3LS4xNS0uMTgtLjE1aC0uMTZ2LjQ4aC4xMnYtLjE5bC4xNC4xOWguMTRsLS4xNi0uMmMuMDYtLjAxLjEtLjA2LjEtLjEzem0tLjIuMDdoLS4wMnYtLjEzaC4wMmMuMDYgMCAuMDkuMDIuMDkuMDYgMCAuMDUtLjAzLjA3LS4wOS4wN3oiIGZpbGw9IiMyMzFGMjAiPjwvcGF0aD48cGF0aCBkPSJNMzYuNDEgNy4xNzZjLS4yMyAwLS40Mi4xOS0uNDIuNDIgMCAuMjMuMTkuNDIuNDIuNDIuMjMgMCAuNDItLjE5LjQyLS40MiAwLS4yMy0uMTktLjQyLS40Mi0uNDJ6bTAgLjc3Yy0uMTggMC0uMzQtLjE1LS4zNC0uMzUgMC0uMTkuMTUtLjM1LjM0LS4zNS4xOCAwIC4zMy4xNi4zMy4zNSAwIC4xOS0uMTUuMzUtLjMzLjM1eiIgZmlsbD0iIzIzMUYyMCI+PC9wYXRoPjxwYXRoIGQ9Ik0zNyAxMi45ODRTMjcuMDkgMTkuODczIDguOTc2IDIzaDI2LjAyM2EyIDIgMCAwMDItMS45ODRsLjAyNC0zLjAyTDM3IDEyLjk4NXoiIGZpbGw9IiNGNDgxMjAiPjwvcGF0aD48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InBpLXBhaW50MF9saW5lYXIiIHgxPSIyMS42NTciIHkxPSIxMi4yNzUiIHgyPSIxOS42MzIiIHkyPSI5LjEwNCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiNGODlGMjAiPjwvc3RvcD48c3RvcCBvZmZzZXQ9Ii4yNSIgc3RvcC1jb2xvcj0iI0Y3OUEyMCI+PC9zdG9wPjxzdG9wIG9mZnNldD0iLjUzMyIgc3RvcC1jb2xvcj0iI0Y2OEQyMCI+PC9zdG9wPjxzdG9wIG9mZnNldD0iLjYyIiBzdG9wLWNvbG9yPSIjRjU4NzIwIj48L3N0b3A+PHN0b3Agb2Zmc2V0PSIuNzIzIiBzdG9wLWNvbG9yPSIjRjQ4MTIwIj48L3N0b3A+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRjM3NTIxIj48L3N0b3A+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9InBpLXBhaW50MV9saW5lYXIiIHgxPSIyMS4zMzgiIHkxPSIxMi4yMzIiIHgyPSIxOC4zNzgiIHkyPSI2LjQ0NiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiNGNTg3MjAiPjwvc3RvcD48c3RvcCBvZmZzZXQ9Ii4zNTkiIHN0b3AtY29sb3I9IiNFMTZGMjciPjwvc3RvcD48c3RvcCBvZmZzZXQ9Ii43MDMiIHN0b3AtY29sb3I9IiNENDYwMkMiPjwvc3RvcD48c3RvcCBvZmZzZXQ9Ii45ODIiIHN0b3AtY29sb3I9IiNEMDVCMkUiPjwvc3RvcD48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48L3N2Zz4="
                        alt=""
                    />
                    <img
                        src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0icGF5bWVudC1pY29uIiB3aWR0aD0iMzgiIGhlaWdodD0iMjQiIHJvbGU9ImltZyIgYXJpYS1sYWJlbGxlZGJ5PSJwaS1qY2IiIHZpZXdCb3g9IjAgMCAzOCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGUgaWQ9InBpLWpjYiI+SkNCPC90aXRsZT48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGwtcnVsZT0ibm9uemVybyI+PHBhdGggZD0iTTM1IDBIM0MxLjMgMCAwIDEuMyAwIDN2MThjMCAxLjcgMS40IDMgMyAzaDMyYzEuNyAwIDMtMS4zIDMtM1YzYzAtMS43LTEuNC0zLTMtM3oiIGZpbGw9IiMwMDAiIG9wYWNpdHk9Ii4wNyI+PC9wYXRoPjxwYXRoIGQ9Ik0zNSAxYzEuMSAwIDIgLjkgMiAydjE4YzAgMS4xLS45IDItMiAySDNjLTEuMSAwLTItLjktMi0yVjNjMC0xLjEuOS0yIDItMmgzMiIgZmlsbD0iI0ZGRiI+PC9wYXRoPjwvZz48cGF0aCBkPSJNMTEuNSA1SDE1djExLjVhMi41IDIuNSAwIDAgMS0yLjUgMi41SDlWNy41QTIuNSAyLjUgMCAwIDEgMTEuNSA1eiIgZmlsbD0iIzAwNkVCQyI+PC9wYXRoPjxwYXRoIGQ9Ik0xOC41IDVIMjJ2MTEuNWEyLjUgMi41IDAgMCAxLTIuNSAyLjVIMTZWNy41QTIuNSAyLjUgMCAwIDEgMTguNSA1eiIgZmlsbD0iI0YwMDAzNiI+PC9wYXRoPjxwYXRoIGQ9Ik0yNS41IDVIMjl2MTEuNWEyLjUgMi41IDAgMCAxLTIuNSAyLjVIMjNWNy41QTIuNSAyLjUgMCAwIDEgMjUuNSA1eiIgZmlsbD0iIzJBQjQxOSI+PC9wYXRoPjxwYXRoIGQ9Ik0xMC43NTUgMTQuNWMtMS4wNiAwLTIuMTIyLS4zMDQtMi42NTYtLjk4N2wuNzgtLjY3NmMuMDY4IDEuMTMzIDMuNTQ1IDEuMjQgMy41NDUtLjE5VjkuNWgxLjgwMnYzLjE0N2MwIC43MjgtLjU3NCAxLjMyMi0xLjU3MyAxLjYzMi0uNDY2LjE0NC0xLjM2NS4yMjEtMS44OTguMjIxem04LjExNiAwYy0uNjc0IDAtMS4zODgtLjEwNy0xLjk2NS0uMzY2LS45NDgtLjQyNS0xLjMxMi0xLjIwNi0xLjMtMi4xOTkuMDEyLTEuMDE0LjQzNi0xLjc4MiAxLjQ2OC0yLjE2NSAxLjMxOS0uNDkgMy4zNDMtLjI2MSAzLjkyNi4yN3YuOTcyYy0uNTcyLS41MjEtMS45NTgtLjg5OC0yLjkxOS0uNDYtLjQ5NC4yMjYtLjczNy45MTctLjc0NCAxLjQ0OC0uMDA2LjU2LjI0NSAxLjI1Mi43NDQgMS40OTcuOTUzLjQ2NyAyLjM5LjA0IDIuOTE5LS40NDF2MS4wMWMtLjM1OC4yNTUtMS4yNTMuNDM0LTIuMTI5LjQzNHptOC42NzktMi41ODdjLjM3LS4yMzUuNTgyLS41NjcuNTgyLTEuMDA1IDAtLjQzOC0uMTE2LS42ODctLjM0OC0uOTM5LS4yMDYtLjIwNy0uNTgtLjQ2OS0xLjIzOC0uNDY5SDIzdjVoMy41NDZjLjY5NiAwIDEuMDk3LS4yMyAxLjMxNS0uNDE1LjI4My0uMjUuNDI2LS41My40MjYtLjk2IDAtLjQzMS0uMTU1LS45MDgtLjczNy0xLjIxMnptLTEuOTA2LS4yODFoLTEuNDI4di0xLjQ0NGgxLjQ5NWMuOTU2IDAgLjk0NCAxLjQ0NC0uMDY3IDEuNDQ0em0uMjg4IDIuMTU3aC0xLjcxNnYtMS41MTNoMS43MTZjLjk4NiAwIDEuMDgzIDEuNTEzIDAgMS41MTN6IiBmaWxsPSIjRkZGIiBmaWxsLXJ1bGU9Im5vbnplcm8iPjwvcGF0aD48L2c+PC9zdmc+"
                        alt=""
                    />
                    <img
                        src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0icGF5bWVudC1pY29uIiB2aWV3Qm94PSIwIDAgMzggMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiB3aWR0aD0iMzgiIGhlaWdodD0iMjQiIGFyaWEtbGFiZWxsZWRieT0icGktbWFzdGVyIj48dGl0bGUgaWQ9InBpLW1hc3RlciI+TWFzdGVyY2FyZDwvdGl0bGU+PHBhdGggb3BhY2l0eT0iLjA3IiBkPSJNMzUgMEgzQzEuMyAwIDAgMS4zIDAgM3YxOGMwIDEuNyAxLjQgMyAzIDNoMzJjMS43IDAgMy0xLjMgMy0zVjNjMC0xLjctMS40LTMtMy0zeiI+PC9wYXRoPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0zNSAxYzEuMSAwIDIgLjkgMiAydjE4YzAgMS4xLS45IDItMiAySDNjLTEuMSAwLTItLjktMi0yVjNjMC0xLjEuOS0yIDItMmgzMiI+PC9wYXRoPjxjaXJjbGUgZmlsbD0iI0VCMDAxQiIgY3g9IjE1IiBjeT0iMTIiIHI9IjciPjwvY2lyY2xlPjxjaXJjbGUgZmlsbD0iI0Y3OUUxQiIgY3g9IjIzIiBjeT0iMTIiIHI9IjciPjwvY2lyY2xlPjxwYXRoIGZpbGw9IiNGRjVGMDAiIGQ9Ik0yMiAxMmMwLTIuNC0xLjItNC41LTMtNS43LTEuOCAxLjMtMyAzLjQtMyA1LjdzMS4yIDQuNSAzIDUuN2MxLjgtMS4yIDMtMy4zIDMtNS43eiI+PC9wYXRoPjwvc3ZnPg=="
                        alt=""
                    />
                    <img
                        src="data:image/svg+xml;base64,PHN2ZyBjbGFzcz0icGF5bWVudC1pY29uIiB2aWV3Qm94PSIwIDAgMzggMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiB3aWR0aD0iMzgiIGhlaWdodD0iMjQiIGFyaWEtbGFiZWxsZWRieT0icGktdmlzYSI+PHRpdGxlIGlkPSJwaS12aXNhIj5WaXNhPC90aXRsZT48cGF0aCBvcGFjaXR5PSIuMDciIGQ9Ik0zNSAwSDNDMS4zIDAgMCAxLjMgMCAzdjE4YzAgMS43IDEuNCAzIDMgM2gzMmMxLjcgMCAzLTEuMyAzLTNWM2MwLTEuNy0xLjQtMy0zLTN6Ij48L3BhdGg+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTM1IDFjMS4xIDAgMiAuOSAyIDJ2MThjMCAxLjEtLjkgMi0yIDJIM2MtMS4xIDAtMi0uOS0yLTJWM2MwLTEuMS45LTIgMi0yaDMyIj48L3BhdGg+PHBhdGggZD0iTTI4LjMgMTAuMUgyOGMtLjQgMS0uNyAxLjUtMSAzaDEuOWMtLjMtMS41LS4zLTIuMi0uNi0zem0yLjkgNS45aC0xLjdjLS4xIDAtLjEgMC0uMi0uMWwtLjItLjktLjEtLjJoLTIuNGMtLjEgMC0uMiAwLS4yLjJsLS4zLjljMCAuMS0uMS4xLS4xLjFoLTIuMWwuMi0uNUwyNyA4LjdjMC0uNS4zLS43LjgtLjdoMS41Yy4xIDAgLjIgMCAuMi4ybDEuNCA2LjVjLjEuNC4yLjcuMiAxLjEuMS4xLjEuMS4xLjJ6bS0xMy40LS4zbC40LTEuOGMuMSAwIC4yLjEuMi4xLjcuMyAxLjQuNSAyLjEuNC4yIDAgLjUtLjEuNy0uMi41LS4yLjUtLjcuMS0xLjEtLjItLjItLjUtLjMtLjgtLjUtLjQtLjItLjgtLjQtMS4xLS43LTEuMi0xLS44LTIuNC0uMS0zLjEuNi0uNC45LS44IDEuNy0uOCAxLjIgMCAyLjUgMCAzLjEuMmguMWMtLjEuNi0uMiAxLjEtLjQgMS43LS41LS4yLTEtLjQtMS41LS40LS4zIDAtLjYgMC0uOS4xLS4yIDAtLjMuMS0uNC4yLS4yLjItLjIuNSAwIC43bC41LjRjLjQuMi44LjQgMS4xLjYuNS4zIDEgLjggMS4xIDEuNC4yLjktLjEgMS43LS45IDIuMy0uNS40LS43LjYtMS40LjYtMS40IDAtMi41LjEtMy40LS4yLS4xLjItLjEuMi0uMi4xem0tMy41LjNjLjEtLjcuMS0uNy4yLTEgLjUtMi4yIDEtNC41IDEuNC02LjcuMS0uMi4xLS4zLjMtLjNIMThjLS4yIDEuMi0uNCAyLjEtLjcgMy4yLS4zIDEuNS0uNiAzLTEgNC41IDAgLjItLjEuMi0uMy4yTTUgOC4yYzAtLjEuMi0uMi4zLS4yaDMuNGMuNSAwIC45LjMgMSAuOGwuOSA0LjRjMCAuMSAwIC4xLjEuMiAwLS4xLjEtLjEuMS0uMWwyLjEtNS4xYy0uMS0uMSAwLS4yLjEtLjJoMi4xYzAgLjEgMCAuMS0uMS4ybC0zLjEgNy4zYy0uMS4yLS4xLjMtLjIuNC0uMS4xLS4zIDAtLjUgMEg5LjdjLS4xIDAtLjIgMC0uMi0uMkw3LjkgOS41Yy0uMi0uMi0uNS0uNS0uOS0uNi0uNi0uMy0xLjctLjUtMS45LS41TDUgOC4yeiIgZmlsbD0iIzE0MjY4OCI+PC9wYXRoPjwvc3ZnPg=="
                        alt=""
                    />
                </div>
            </div>
        </footer>
        // {/* </div> */}
    );
}

export default Footer;
