#include <stdio.h>  // Incluimos librería estándar I/O

int main(){
    // Enviamos la cabecera HTTP
    printf("Content-Type: text/html; charset=utf-8\r\n\r\n");

    // Enviamos el contenido al navegador
    printf("<h1>Hola mundo desde C</h1>");

    return 0;
}