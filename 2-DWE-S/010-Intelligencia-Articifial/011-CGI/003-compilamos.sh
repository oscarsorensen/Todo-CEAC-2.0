gcc 002-cgi.c -o holamundo.cgi

Activamos CGI en Apache:
sudo a2enmod cgi
sudo a2enconf serve-cgi-bin
sudo systemctl restart apache2

// Carpeta de publicación
sudo cp holamundo.cgi /usr/lib/cgi-bin/
sudo chmod 755 /usr/lib/cgi-bin/holamundo.cgi

http://localhost/cgi-bin/holamundo.cgi