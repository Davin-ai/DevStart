import React, { useContext } from 'react'
import {Link, useNavigate} from 'react-router-dom'
import AuthContext from '../../../context/authContext'
import swal from 'sweetalert'


export default function Sidebar() {

  const authContext = useContext(AuthContext);
  const navigate = useNavigate()

  function logoutUser (event) {
    event.preventDefault()

     swal({
      title: 'ایا از خروج مطمئنید؟',
      icon: 'warning',
      buttons: ["نه", "اره"]
    }).then(result => {
      if (result) {
            swal({
              title: 'با موفقیت خارج شدید',
              icon: 'success',
              buttons: "ok"
            }).then(() => {
              authContext.logout();
              navigate('/')
            })
          }
        })

  }

  return (
     <div class="col-3">
      <div class="sidebar">
        <span class="sidebar__name">محمدامین سعیدی راد</span>
        <ul class="sidebar__list">
          <li class="sidebar__item">
            <Link class="sidebar__link" to={"/my-account"}>
              پیشخوان
            </Link>
          </li>
          <li class="sidebar__item">
            <Link class="sidebar__link" to={"/my-account/orders"}>
             سفارش ها
            </Link>
          </li>
          <li class="sidebar__item">
            <a class="sidebar__link" href="#">
              کیف پول من
            </a>
          </li>
          <li class="sidebar__item">
            <Link class="sidebar__link" to={'/my-account/edit-panel'}>
              جزئیات حساب کاربری
            </Link>
          </li>
          <li class="sidebar__item">
            <Link class="sidebar__link" to={'/my-account/bought'}>
              دوره های خریداری شده
            </Link>
          </li>
          <li class="sidebar__item">
            <Link class="sidebar__link" to={'/my-account/tickets'}>
              تیکت های پشتیبانی
            </Link>
          </li>
          <li class="sidebar__item">
            <a class="sidebar__link" href="#" onClick={logoutUser}>
              خروج از سیستم
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}
