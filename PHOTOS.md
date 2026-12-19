# Фотографии каталога

## Пятый этап

На первом экране используется зона отдыха из профиля DIKIDI. В блоке о салоне — [маникюрный зал](https://f2.dikidi.net/c23/v22513/55jsb6c1bk.jpg), в галерее — [кабинет педикюра](https://f2.dikidi.net/c23/v22513/5iaptpo9a0.jpg).

В src/siteConfig.ts меняются ссылка на запись, фотографии первого экрана и зала, заголовок и вводные тексты. Кнопки записи открывают общий профиль DIKIDI без автоматического выбора услуги и специалиста.

Для нового направления добавьте запись в src/services.ts и фотографию public/services/<id>.webp. Для специалиста добавьте запись в src/masters.ts и портреты public/salon/<id>-360.webp и public/salon/<id>-720.webp. Используйте уникальные идентификаторы. При изменении числа направлений проверьте тексты и статистику в src/siteConfig.ts, src/ServicesSection.tsx и src/AboutSection.tsx.

## Четвёртый этап

В [галерее](src/gallery.ts) снимки из каталога дополнены фотографиями из профиля салона в DIKIDI — [рабочее место](https://f2.dikidi.net/c23/v22513/16f8apb585.jpg), [укладка](https://f2.dikidi.net/c52/v51049/464gjhhnoc.jpg), [цветы](https://f2.dikidi.net/c23/v22513/7an0tnp030.jpg). [Текстура дерева](https://images.pexels.com/photos/129731/pexels-photo-129731.jpeg) в блоке записи — декоративный фон с Pexels, не фотография помещения.

Фотографии меняются в src/gallery.ts, файлы лежат в public. Для временных снимков задайте demo: true. В src/reviews.ts размещены короткие фрагменты из [виджета Яндекс Карт](https://yandex.ru/maps-reviews-widget/45970058290?comments). В src/contacts.ts указаны адрес, телефон, график и координаты. В src/siteConfig.ts собраны ссылки и пункты меню.

Галерея [BEAUTY ТОЧКА](https://beauty-tochka-vn.ru/) и [профиль салона в DIKIDI](https://dikidi.net/1136447). Снимки используются для иллюстрации направлений в локальной демоверсии. Перед публичным запуском согласуйте с салоном права на публикацию и соответствие фотографий услугам. В частности, фото депиляции взято из карточки услуги, а портреты не подтверждают выполнение конкретной процедуры.

- [manicure.webp](https://i.taplink.st/p/b/1/6/7/70802145.webp?0)
- [pedicure.webp](https://i.taplink.st/p/0/d/0/a/65782773.jpg?1)
- [podology.webp](https://i.taplink.st/p/a/2/3/3/70802164.webp?0)
- [laser.webp](https://i.taplink.st/p/b/b/e/2/65783131.jpg?1)
- [depilation.webp](https://f1.dikidi.net/c11/v10541/3f0d3es1ad.jpg)
- [lashes.webp](https://i.taplink.st/p/8/6/9/d/66171268.webp?1)
- [brows.webp](https://i.taplink.st/p/6/9/6/4/65782766.jpg?1)
- [permanent.webp](https://f2.dikidi.net/c52/v51210/3sdv2qqcan.jpg)
- [skincare.webp](https://i.taplink.st/p/8/a/6/f/70802136.webp?0)
- [massage.webp](https://i.taplink.st/p/4/2/6/3/66030254.webp?0)
- [hair.webp](https://i.taplink.st/p/7/8/8/d/70802131.webp?0)

## Интерьер и команда

Портреты, имена и специализации взяты из [профиля BEAUTY ТОЧКА на DIKIDI](https://dikidi.net/1136447). Описания подготовлены для демоверсии на основе указанных направлений. Уточните актуальность состава и согласуйте использование портретов перед публикацией.

- [lounge](https://f2.dikidi.net/c23/v22513/31smpush3u.jpg)
- [mirror](https://f2.dikidi.net/c23/v22513/7nfomi7tqe.jpg)
- [abramova](https://f2.dikidi.net/c51/v50992/1ue17vmgla.jpg)
- [vyatkina](https://f2.dikidi.net/c51/v50395/3f1gberrnb.jpg)
- [hraputina](https://f2.dikidi.net/c27/v26137/5c8nebaemc.jpg)
- [govoruhina](https://f2.dikidi.net/c51/v50138/7f0hah0gsj.jpg)
- [mayer](https://f2.dikidi.net/c27/v26206/r3dnhaeeg2.jpg)
- [dimitryuk](https://f2.dikidi.net/c27/v26402/22l9ja1nrb.jpg)
- [loginova](https://f2.dikidi.net/c24/v23120/151tus48c1.jpg)
- [sereda](https://f2.dikidi.net/c51/v50584/4bb54spg6u.jpg)
