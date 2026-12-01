import os
from PIL import Image

def safe_crop(img, box, out_path):
    w, h = img.size
    # box is (left, top, right, bottom)
    l, t, r, b = box
    l = max(0, min(w, int(l)))
    t = max(0, min(h, int(t)))
    r = max(0, min(w, int(r)))
    b = max(0, min(h, int(b)))
    if r > l and b > t:
        cropped = img.crop((l, t, r, b))
        cropped.save(out_path, quality=92)
        print(f"Saved: {out_path} ({cropped.size[0]}x{cropped.size[1]})")

def crop_branches():
    p3 = Image.open("bizleap_pages/page-03.jpg")
    # 3 vertical slices (nagpur, pune, mumbai)
    w, h = p3.size
    col_w = w // 3
    # Nagpur image
    safe_crop(p3, (0, 0, col_w, h), "public/assets/branches/nagpur.jpg")
    # Pune image
    safe_crop(p3, (col_w, 0, col_w * 2, h), "public/assets/branches/pune.jpg")
    # Mumbai image
    safe_crop(p3, (col_w * 2, 0, w, h), "public/assets/branches/mumbai.jpg")

def crop_about_team():
    p2 = Image.open("bizleap_pages/page-02.jpg")
    safe_crop(p2, (150, 750, 1150, 1688), "public/assets/team/akshat_about.png")
    safe_crop(p2, (2000, 650, 3000, 1688), "public/assets/team/kaushal_about.png")

def crop_services_page():
    # If needed, card icons or elements from page-05
    pass

def crop_brands():
    brand_pages = [
        ("food_beverages", 6, [
            "lords_of_drinks", "tuli_the_grand", "barcode", "masala_morsels",
            "cafe_yo_fo_bo", "crispy_crowns", "anantara", "masato"
        ]),
        ("education_tech", 7, [
            "ssit", "amity", "academypath", "a2z_solutions",
            "hi_tech_pathshala", "universal_education", "takshila", "ks_global"
        ]),
        ("fitness_health", 8, [
            "docs_fitness", "skate_world", "marvel_fitness", "ntx",
            "mentro_dental", "ayrak_pharma", "fitness_kickstart", "aashawas_homoeo"
        ]),
        ("fashion_cosmetics", 9, [
            "tanvi_bhandari", "snuggle_store", "ellipses", "oswal_jwellers",
            "ishirra", "mahalaxmi_jwellers", "kp_makeover", "souluxe_nails"
        ]),
        ("corporate_industries", 10, [
            "meher", "new_india_export", "at_buildcon", "greenacres",
            "jain_brokers", "tiger_brand", "kuber_enterprise", "ece_india"
        ]),
    ]

    # Logo grid: 2 rows, 4 cols
    # Coordinates in 3000x1688
    cols = [
        (250, 850),
        (900, 1500),
        (1550, 2150),
        (2200, 2800)
    ]
    rows = [
        (480, 880),
        (980, 1380)
    ]

    for cat_name, page_num, names in brand_pages:
        img = Image.open(f"bizleap_pages/page-{page_num:02d}.jpg")
        idx = 0
        for r_idx, (rt, rb) in enumerate(rows):
            for c_idx, (cl, cr) in enumerate(cols):
                if idx < len(names):
                    bname = names[idx]
                    out_path = f"public/assets/brands/{cat_name}_{bname}.png"
                    safe_crop(img, (cl, rt, cr, rb), out_path)
                    idx += 1

def crop_social_deepdive():
    p11 = Image.open("bizleap_pages/page-11.jpg")
    safe_crop(p11, (1600, 290, 2140, 1400), "public/assets/social/phone_lord_drinks.png")
    safe_crop(p11, (2160, 290, 2700, 1400), "public/assets/social/phone_tunwal.png")

def crop_case_studies():
    # Page 12 - Magnifying glass icon
    p12 = Image.open("bizleap_pages/page-12.jpg")
    safe_crop(p12, (1810, 710, 2190, 1120), "public/assets/case_studies/magnifier_icon.png")

    # Page 13 - Tuli food cutouts
    p13 = Image.open("bizleap_pages/page-13.jpg")
    safe_crop(p13, (1850, 0, 2880, 520), "public/assets/case_studies/tuli_food_top.png")
    safe_crop(p13, (240, 1200, 1260, 1688), "public/assets/case_studies/tuli_food_bottom.png")
    safe_crop(p13, (240, 450, 890, 1150), "public/assets/case_studies/tuli_logo_circle.png")

    # Page 14 - Hotel Anantara
    p14 = Image.open("bizleap_pages/page-14.jpg")
    safe_crop(p14, (0, 0, 3000, 1688), "public/assets/case_studies/anantara_bg.jpg")
    safe_crop(p14, (240, 450, 890, 1150), "public/assets/case_studies/anantara_logo_circle.png")

    # Page 15 - Rasoi Express
    p15 = Image.open("bizleap_pages/page-15.jpg")
    safe_crop(p15, (2390, 180, 2920, 1270), "public/assets/case_studies/rasoi_main_phone.png")
    safe_crop(p15, (950, 1200, 2000, 1670), "public/assets/case_studies/rasoi_bottom_phones.png")
    safe_crop(p15, (240, 450, 890, 1150), "public/assets/case_studies/rasoi_logo_circle.png")

    # Page 16 - Convin.ai
    p16 = Image.open("bizleap_pages/page-16.jpg")
    safe_crop(p16, (240, 450, 890, 1150), "public/assets/case_studies/convin_logo_circle.png")

    # Page 17 - Solar Ark
    p17 = Image.open("bizleap_pages/page-17.jpg")
    safe_crop(p17, (1380, 910, 2850, 1680), "public/assets/case_studies/solar_panels.png")
    safe_crop(p17, (240, 450, 890, 1150), "public/assets/case_studies/solar_logo_circle.png")

    # Page 18 - Lord of the drinks
    p18 = Image.open("bizleap_pages/page-18.jpg")
    safe_crop(p18, (0, 0, 3000, 1688), "public/assets/case_studies/lod_bg.jpg")
    safe_crop(p18, (240, 450, 890, 1150), "public/assets/case_studies/lod_logo_circle.png")

    # Page 19 - New India Export
    p19 = Image.open("bizleap_pages/page-19.jpg")
    safe_crop(p19, (240, 450, 890, 1150), "public/assets/case_studies/nie_logo_circle.png")

    # Page 20 - Meher Infrastructure
    p20 = Image.open("bizleap_pages/page-20.jpg")
    safe_crop(p20, (240, 450, 890, 1150), "public/assets/case_studies/meher_logo_circle.png")

def crop_team_page():
    p21 = Image.open("bizleap_pages/page-21.jpg")
    # 12 people: 2 rows of 6
    names = [
        "akshat_soni", "kaushal_banginwar", "sarang_thakre", "samir_thumbe", "antara_vibhandik", "ashi_jain",
        "neil_vyas", "kalyani_banginwar", "kartik_pillai", "ebin_edison", "prakriti_jain", "lakshay_sharma"
    ]
    cols = [
        (190, 530),
        (650, 990),
        (1110, 1450),
        (1570, 1910),
        (2030, 2370),
        (2490, 2830)
    ]
    r1_y = (390, 780)
    r2_y = (980, 1370)

    for i in range(6):
        safe_crop(p21, (cols[i][0], r1_y[0], cols[i][1], r1_y[1]), f"public/assets/team/{names[i]}.png")
    for i in range(6):
        safe_crop(p21, (cols[i][0], r2_y[0], cols[i][1], r2_y[1]), f"public/assets/team/{names[i+6]}.png")

def crop_insights():
    p22 = Image.open("bizleap_pages/page-22.jpg")
    # Donut card left
    safe_crop(p22, (1360, 220, 2300, 1260), "public/assets/social/insights_accounts_card.png")
    safe_crop(p22, (1360, 1000, 2300, 1260), "public/assets/social/insights_dashboard_bar.png")
    # Views phone right
    safe_crop(p22, (2300, 220, 2850, 1260), "public/assets/social/insights_views_phone.png")

def crop_collabs_and_celebrities():
    p23 = Image.open("bizleap_pages/page-23.jpg")
    safe_crop(p23, (360, 415, 855, 895), "public/assets/collabs/collab1_helly_shah.jpg")
    safe_crop(p23, (865, 415, 1355, 895), "public/assets/collabs/collab2_nita_shilimkar.jpg")
    safe_crop(p23, (360, 905, 855, 1400), "public/assets/collabs/collab3_yellow_dress.jpg")
    safe_crop(p23, (865, 905, 1355, 1400), "public/assets/collabs/collab4_pink_dress.jpg")
    safe_crop(p23, (340, 395, 1375, 1420), "public/assets/collabs/collab_grid_full.jpg")

    p24 = Image.open("bizleap_pages/page-24.jpg")
    safe_crop(p24, (1440, 620, 1950, 1075), "public/assets/celebrities/celeb1_shweta.jpg")
    safe_crop(p24, (1965, 620, 2480, 1075), "public/assets/celebrities/celeb2_divyanka.jpg")
    safe_crop(p24, (1440, 1085, 1950, 1545), "public/assets/celebrities/celeb3_rashami.jpg")
    safe_crop(p24, (1965, 1085, 2480, 1545), "public/assets/celebrities/celeb4_nakuul.jpg")
    safe_crop(p24, (1420, 600, 2500, 1560), "public/assets/celebrities/celeb_grid_full.jpg")

def crop_billboard():
    p25 = Image.open("bizleap_pages/page-25.jpg")
    safe_crop(p25, (1390, 240, 2690, 1450), "public/assets/photoshoots/coca_cola_billboard.png")

def crop_photoshoots():
    # Page 26 - Jewelry
    p26 = Image.open("bizleap_pages/page-26.jpg")
    safe_crop(p26, (390, 360, 900, 725), "public/assets/photoshoots/jewelry_1.jpg")
    safe_crop(p26, (1000, 310, 1800, 870), "public/assets/photoshoots/jewelry_2.jpg")
    safe_crop(p26, (1900, 335, 2700, 1510), "public/assets/photoshoots/jewelry_3.jpg")
    safe_crop(p26, (340, 800, 870, 1575), "public/assets/photoshoots/jewelry_4.jpg")
    safe_crop(p26, (940, 950, 1360, 1575), "public/assets/photoshoots/jewelry_5.jpg")
    safe_crop(p26, (1420, 930, 1830, 1575), "public/assets/photoshoots/jewelry_6.jpg")
    safe_crop(p26, (320, 300, 2720, 1590), "public/assets/photoshoots/jewelry_collage_full.jpg")

    # Page 27 - Food / Restaurant
    p27 = Image.open("bizleap_pages/page-27.jpg")
    safe_crop(p27, (260, 165, 875, 770), "public/assets/photoshoots/food_lamp.jpg")
    safe_crop(p27, (875, 165, 1630, 900), "public/assets/photoshoots/food_dessert.jpg")
    safe_crop(p27, (1630, 165, 2210, 785), "public/assets/photoshoots/food_salad.jpg")
    safe_crop(p27, (2210, 165, 2670, 785), "public/assets/photoshoots/food_platter.jpg")
    safe_crop(p27, (260, 770, 875, 1520), "public/assets/photoshoots/food_eating.jpg")
    safe_crop(p27, (875, 900, 1630, 1520), "public/assets/photoshoots/food_curry_rice.jpg")
    safe_crop(p27, (1630, 785, 2670, 1520), "public/assets/photoshoots/restaurant_seating.jpg")
    safe_crop(p27, (240, 150, 2690, 1530), "public/assets/photoshoots/food_collage_full.jpg")

    # Page 28 - Fitness / Gym
    p28 = Image.open("bizleap_pages/page-28.jpg")
    safe_crop(p28, (270, 160, 1030, 785), "public/assets/photoshoots/gym_1.jpg")
    safe_crop(p28, (1030, 295, 1475, 785), "public/assets/photoshoots/gym_2.jpg")
    safe_crop(p28, (1475, 160, 2150, 1505), "public/assets/photoshoots/gym_3.jpg")
    safe_crop(p28, (2150, 160, 2665, 785), "public/assets/photoshoots/gym_4.jpg")
    safe_crop(p28, (270, 785, 1030, 1505), "public/assets/photoshoots/gym_5.jpg")
    safe_crop(p28, (2150, 785, 2665, 1505), "public/assets/photoshoots/gym_6.jpg")
    safe_crop(p28, (250, 150, 2680, 1520), "public/assets/photoshoots/gym_collage_full.jpg")

def crop_websites():
    # Page 29
    p29 = Image.open("bizleap_pages/page-29.jpg")
    cols = [(250, 1050), (1110, 1910), (1970, 2770)]
    rows = [(380, 840), (955, 1415)]
    names_29 = [
        "anantara_hotel", "best_resort_konkan", "kuber_groups",
        "the_tiger_brand", "central_india_trade_links", "jain_brokers"
    ]
    idx = 0
    for r in rows:
        for c in cols:
            safe_crop(p29, (c[0], r[0], c[1], r[1]), f"public/assets/websites/{names_29[idx]}.jpg")
            idx += 1

    # Page 30
    p30 = Image.open("bizleap_pages/page-30.jpg")
    names_30 = [
        "jain_group", "ssit_college", "solar_ark_site",
        "ncipl_chemical", "comfort_couture_hotel", "universal_education_site"
    ]
    idx = 0
    for r in rows:
        for c in cols:
            safe_crop(p30, (c[0], r[0], c[1], r[1]), f"public/assets/websites/{names_30[idx]}.jpg")
            idx += 1

def crop_performance_and_designs():
    # Page 31 - Performance marketing illustration
    p31 = Image.open("bizleap_pages/page-31.jpg")
    safe_crop(p31, (1680, 360, 2680, 1300), "public/assets/illustrations/performance_marketing_illustration.png")

    # Page 32 - Designs divider illustration
    p32 = Image.open("bizleap_pages/page-32.jpg")
    safe_crop(p32, (1600, 380, 2480, 1260), "public/assets/illustrations/designs_team_illustration.png")

    # Page 33 & 34 - Masato
    p33 = Image.open("bizleap_pages/page-33.jpg")
    safe_crop(p33, (285, 180, 2740, 1510), "public/assets/designs/masato_full_board.jpg")
    # Swatches on left
    safe_crop(p33, (285, 180, 680, 960), "public/assets/designs/masato_palette.png")
    # Daruma dolls
    safe_crop(p33, (690, 360, 1120, 920), "public/assets/designs/masato_daruma.jpg")
    # Torii gate
    safe_crop(p33, (690, 920, 1120, 1500), "public/assets/designs/masato_torii.jpg")
    # Japanese curtains and logo
    safe_crop(p33, (1120, 180, 1820, 1080), "public/assets/designs/masato_noren_logo.png")
    # Social posts 3x3 grid
    safe_crop(p33, (1820, 180, 2740, 1080), "public/assets/designs/masato_social_grid.jpg")
    # Script logo construction
    safe_crop(p33, (1120, 1090, 1630, 1500), "public/assets/designs/masato_logo_construction.png")
    # Ramen bowl photo
    safe_crop(p33, (1960, 1090, 2740, 1500), "public/assets/designs/masato_ramen_table.jpg")

    # Page 35 - Padharo Sa Menu & Brand
    p35 = Image.open("bizleap_pages/page-35.jpg")
    safe_crop(p35, (0, 0, 3000, 1688), "public/assets/designs/padharo_sa_showcase.jpg")

    # Page 36 - Padharo Sa Identity & Palette
    p36 = Image.open("bizleap_pages/page-36.jpg")
    safe_crop(p36, (500, 200, 2500, 1500), "public/assets/designs/padharo_sa_identity.jpg")

    # Page 37 - N.Y Postcards
    p37 = Image.open("bizleap_pages/page-37.jpg")
    safe_crop(p37, (300, 195, 2700, 1500), "public/assets/designs/ny_postcards_showcase.jpg")

    # Page 38 - Coca Cola Crafted Seltzers
    p38 = Image.open("bizleap_pages/page-38.jpg")
    safe_crop(p38, (300, 180, 2700, 1510), "public/assets/designs/coca_cola_seltzers.jpg")

    # Pages 39 & 40 - Closing waving figure
    p39 = Image.open("bizleap_pages/page-39.jpg")
    safe_crop(p39, (2000, 560, 2260, 910), "public/assets/illustrations/waving_figure_yellow.png")
    p40 = Image.open("bizleap_pages/page-40.jpg")
    safe_crop(p40, (2080, 530, 2400, 920), "public/assets/illustrations/waving_figure_white.png")
    # Grid texture from page-40
    safe_crop(p40, (0, 0, 1000, 1000), "public/assets/designs/grid_pattern.png")

if __name__ == "__main__":
    print("Cropping branches...")
    crop_branches()
    print("Cropping about team...")
    crop_about_team()
    print("Cropping brand logos...")
    crop_brands()
    print("Cropping social deepdive...")
    crop_social_deepdive()
    print("Cropping case studies...")
    crop_case_studies()
    print("Cropping team page...")
    crop_team_page()
    print("Cropping insights...")
    crop_insights()
    print("Cropping collabs & celebrities...")
    crop_collabs_and_celebrities()
    print("Cropping billboard...")
    crop_billboard()
    print("Cropping photoshoots...")
    crop_photoshoots()
    print("Cropping websites...")
    crop_websites()
    print("Cropping performance & designs...")
    crop_performance_and_designs()
    print("All assets cropped successfully!")
