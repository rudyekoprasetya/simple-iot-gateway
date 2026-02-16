## Aplikasi Rest Server Express dan MYSQL
1. Buatlah database di mysql dengan nama **iot-gw**
2. import file **iot-gw.sql** ke dalam database yang sudah dibuat
3. buat file **.env** sesuaikan koneksi ke database 

```javascript
DB_HOST='localhost'
DB_NAME='iot-gw'
DB_USER='root'
DB_PASS=''
PORT=3000
```
4. install dependecies yang dibutuhkan 

```javascript
npm install
```

5. jalankan server

```javascript
npm run start
```