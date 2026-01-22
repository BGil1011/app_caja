<?php

if($_SESSION['rol'] !== 'admin'){
    header('HTTP/1.1 401');
    return;
}