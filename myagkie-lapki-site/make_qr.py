# Создание QR-кода для сайта. Установите библиотеку:  pip install qrcode[pil]
# Запуск:  python make_qr.py https://ваш-сайт.ru
import sys, qrcode
url = sys.argv[1] if len(sys.argv) > 1 else input("Ссылка на сайт: ")
qrcode.make(url).save("qr.png")
print("Готово: qr.png")
