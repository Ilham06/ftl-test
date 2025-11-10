interface BookingInterface {
    divisi: string;
    ruangan: string;
    tanggal: string;
    mulai: string;
    selesai: string;
    peserta: string;
  }
  
  interface BookingStateInterface {
    bookings: BookingInterface[];
  }